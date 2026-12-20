import {createPublicLeaderboardReader} from './palace-leaderboard/client.mjs';
import {createChessReader} from './chess-leaderboard/client.mjs';
import {createGameBoardReader} from './game-leaderboards/client.mjs';
import {fetchBoard as fetchWitcraft} from './witcraft-board.mjs';

const number=new Intl.NumberFormat('en-US');
const dayFormat=new Intl.DateTimeFormat('en-US',{dateStyle:'long',timeZone:'UTC'});
const safeName=value=>value.includes('@')?'Player':value;

export function mountRankRoom(root,{fetcher=fetch,win=root.ownerDocument.defaultView}={}){
 const doc=root.ownerDocument, q=key=>root.querySelector('[data-rank-'+key+']');
 const games=[...root.querySelectorAll('[data-rank-game]')];
 const pools=[...root.querySelectorAll('[data-pool]')];
 const refresh=q('refresh'),table=q('table'),tbody=table.tBodies[0],podium=q('podium');
 let selected,pool='rapid',reader,generation=0,lastRows=null;
 const node=(tag,text,cls)=>{const n=doc.createElement(tag);n.textContent=text;if(cls)n.className=cls;return n;};
 function render({state,rows,metric='Score',detail=''}){
  const visible=!!rows?.length;
  q('content').setAttribute('aria-busy',String(state==='loading'));
  q('badge').hidden=state!=='ready'&&state!=='empty';
  q('badge').textContent=state==='empty'?'Board open':'Standings loaded';
  q('status').textContent=state==='stale'?'Refresh failed. Showing the last standings.':detail;
  q('metric').textContent=metric;
  table.hidden=podium.hidden=!visible;q('empty').hidden=visible;
  if(!visible&&lastRows){tbody.replaceChildren();podium.replaceChildren();lastRows=null;}
  if(visible){
   const key=JSON.stringify(rows);
   if(key!==lastRows){
    lastRows=key;
    tbody.replaceChildren(...rows.map(row=>{
     const tr=doc.createElement('tr'),th=node('th','#'+row.rank);th.scope='row';
     const name=node('bdi',safeName(row.name)),td=doc.createElement('td');td.append(name);
     tr.append(th,td,node('td',number.format(row.score)));return tr;
    }));
    podium.replaceChildren(...rows.slice(0,3).map(row=>{
     const li=node('li','','rr-leader'),copy=node('span','','rr-leader-text');
     if(row.rank===1)li.dataset.first='';
     copy.append(node('bdi',safeName(row.name),'rr-leader-name'),node('span',number.format(row.score),'rr-leader-score'));
     li.append(node('span','#'+row.rank,'rr-leader-rank'),copy);return li;
    }));
   }
  }else{
   const copy={
    loading:['Fetching standings','Checking the public scores for this game.'],
    empty:selected?.dataset.rankGame==='witcraft'?['No scores yet today','Finish today’s Daily Five to get on the board.']:['The board is wide open','No eligible results have been posted yet.'],
    unavailable:['Not ranked yet','This game doesn’t have public ranked standings yet.'],
    error:['Standings unavailable','Try refreshing, or open the game’s full board.']
   }[state]||['Standings unavailable','Try refreshing, or open the game’s full board.'];
   q('empty-title').textContent=copy[0];q('empty-copy').textContent=copy[1];
  }
 }
 function open(game,{setUrl=false}={}){
  if(!game||game===selected)return;
  reader?.dispose?.();const current=++generation;selected=game;
  const {rankGame:id,title,mode,suiteId}=game.dataset;
  for(const link of games)link.toggleAttribute('aria-current',false);
  game.setAttribute('aria-current','true');
  root.querySelector('#rr-board-name').textContent=title;
  q('art').src=game.querySelector('img').getAttribute('src');
  q('mode').textContent=mode;
  q('full').href=game.href;
  q('chess').hidden=id!=='chess';
  render({state:'loading'});
  const apply=patch=>{if(current===generation)render(patch);};
  if(setUrl){const url=new URL(win.location.href);url.searchParams.set('game',id);try{win.history.pushState(null,'',url);}catch{}}
  if(id==='palace'){
   reader=createPublicLeaderboardReader({fetcher,onChange:({status,data})=>apply({state:status,rows:data?.rows.map(r=>({rank:r.rank,name:r.name,score:r.rating})),metric:'Ranked rating',detail:data?data.eligibleCount+' eligible '+(data.eligibleCount===1?'player':'players'):''})});
  }else if(id==='witcraft'){
   let pending=null,saved=null;
   reader={load(){if(pending)return pending;pending=fetchWitcraft(fetcher).then(value=>{
    saved={state:value.entries.length?'ready':'empty',rows:value.entries.map(r=>({rank:r.rank,name:r.name,score:r.score})),detail:dayFormat.format(new Date(value.day+'T00:00:00Z'))+' · Central Time',metric:'Points'};
    apply(saved);
   }).catch(()=>apply(saved?.rows.length?{...saved,state:'stale'}:{state:'error'})).finally(()=>{pending=null;});return pending;}};
  }else if(id==='chess'){
   const chess=createChessReader({fetcher,onChange:({status,data})=>apply({state:status,rows:data?.rows.map(r=>({rank:r.rank,name:r.handle,score:r.rating})),metric:'Rating',detail:data?data.total+' rated '+(data.total===1?'player':'players'):''})});
   reader={load:()=>chess.load(pool),dispose:()=>chess.dispose()};
  }else{
   reader=createGameBoardReader({gameId:suiteId,fetcher,onChange:({status,data})=>apply({state:status,rows:data?.rows.map(r=>({rank:r.rank,name:r.name,score:r.value})),metric:data?.metric.label||'Score'})});
  }
  void reader.load();
 }
 function locate(){const id=new URL(win.location.href).searchParams.get('game');return games.find(g=>g.dataset.rankGame===id)||games[0];}
 function click(e){if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.altKey||e.shiftKey||e.metaKey)return;e.preventDefault();open(e.currentTarget,{setUrl:true});}
 for(const link of games)link.addEventListener('click',click);
 for(const button of pools)button.addEventListener('click',()=>{if(button.dataset.pool===pool)return;pool=button.dataset.pool;for(const item of pools)item.setAttribute('aria-pressed',String(item===button));void reader?.load();});
 const load=()=>{if(!doc.hidden)void reader?.load();};
 const back=()=>open(locate());
 refresh.hidden=false;refresh.addEventListener('click',load);
 win.addEventListener('popstate',back);doc.addEventListener('visibilitychange',load);
 const timer=win.setInterval(load,60_000);
 win.addEventListener('pagehide',event=>{if(!event.persisted){generation++;reader?.dispose?.();win.clearInterval(timer);}});
 back();
}
if(typeof document!=='undefined'){const root=document.querySelector('[data-rank-room]');if(root)mountRankRoom(root);}
