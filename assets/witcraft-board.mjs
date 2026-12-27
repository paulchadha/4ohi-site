export const FEED = 'https://plankton-app-qgwhz.ondigitalocean.app/api/daily/public-top25';
const formatDay = new Intl.DateTimeFormat('en-US',{dateStyle:'long',timeZone:'UTC'});
const fmt = new Intl.NumberFormat('en-US');
export function parseFinalBoard(input,mode='original'){
  if(!input || input.size!==15 || !Array.isArray(input.cells) || input.cells.length>(mode==='speed'?36:60))return null;
  const keys=new Set(),cells=[];
  for(const c of input.cells){
    if(!c || !Number.isInteger(c.row) || c.row<0 || c.row>14 || !Number.isInteger(c.column) || c.column<0 || c.column>14 || !/^[A-Z]$/.test(c.letter) || !Number.isInteger(c.value) || c.value<0 || c.value>10 || typeof c.blank!=='boolean')return null;
    const key=c.row+','+c.column;if(keys.has(key))return null;keys.add(key);
    const {row,column,letter,value,blank}=c;cells.push({row,column,letter,value,blank});
  }
  return {size:15,cells};
}
const boardDay = new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'});
export function parseBoard(data,mode='original'){
  if (!data || typeof data.day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data.day) || !Number.isSafeInteger(data.serverNow) || data.serverNow < 0 || !Array.isArray(data.entries) || data.entries.length>25) throw Error('Invalid daily board');
  const parts=Object.fromEntries(boardDay.formatToParts(data.serverNow-60000).map(({type,value})=>[type,value]));
  if(data.day !== [parts.year,parts.month,parts.day].join('-')) throw Error('Unexpected daily board date');
  return {day:data.day,entries:data.entries.map(({rank,name,score,words,finalBoard},i)=>{
    if(rank!==i+1||typeof name!=='string'||!name.trim()||name.length>24||/[\u0000-\u001f\u007f]/.test(name)||![score,words].every(x=>Number.isSafeInteger(x)&&x>=0))throw Error('Invalid ranking');
    return {rank,name:name.includes('@')?'Player':name,score,words,...(finalBoard===undefined?{}:{finalBoard:parseFinalBoard(finalBoard,mode)})};
  })};
}
export async function fetchBoard(fetcher=fetch, mode='original'){
  if (mode!=='original' && mode!=='speed') throw Error('Invalid game mode');
  const response=await fetcher(mode==='speed'?FEED+'?mode=speed&boards=1':FEED+'?boards=1',{method:'GET',credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8000)});
  if(!response.ok)throw Error('Standings unavailable');
  const data=await response.json();
  if (mode==='speed' ? data?.mode!=='speed' : data?.mode!=null && data.mode!=='original') throw Error('Unexpected game mode');
  return parseBoard(data,mode);
}
function mount(root){
  const doc=root.ownerDocument, win=doc.defaultView;
  const mode=new URL(win.location.href).searchParams.get('mode')==='speed'?'speed':'original';
  const status=root.querySelector('[data-board-status]'),table=root.querySelector('[data-board-table]'),body=table.tBodies[0];
  const refresh=root.querySelector('[data-board-refresh]'),podium=root.querySelector('[data-board-podium]');
  const speed=mode==='speed';
  root.dataset.boardVariant=mode;
  if(speed){
    root.querySelector('[data-board-heading]').textContent='Speed Play';
    root.querySelector('[data-board-copy]').textContent='Play as often as you like. Only your best score today counts.';
    doc.title='Witcraft Speed Play Daily Top 25 | Four of Hearts Interactive';
    table.caption.textContent="Today's 25 highest Witcraft Speed Play scores";
  }
  for(const link of root.querySelectorAll('[data-board-mode]')){
    const target=new URL(win.location.href);
    if(link.dataset.boardMode==='speed')target.searchParams.set('mode','speed');else target.searchParams.delete('mode');
    target.hash='';
    link.href=target.href;
    if(link.dataset.boardMode===mode)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
  }
  let busy=false;
  const node=(tag,value,cls)=>{const n=doc.createElement(tag);n.textContent=value;if(cls)n.className=cls;return n;};
  const dialog=doc.createElement('dialog');dialog.className='witcraft-final-dialog';dialog.setAttribute('aria-label','Final ranked board');root.append(dialog);
  const openFinal=(entry,day)=>{
    dialog.replaceChildren();
    const title=node('h2',entry.name+"'s final board"),close=node('button','Close','witcraft-final-close');close.type='button';close.addEventListener('click',()=>dialog.close());
    const header=doc.createElement('header');header.append(title,close);dialog.append(header,node('p',(speed?'Speed Play':'Witcraft Original')+' · '+day),node('strong',fmt.format(entry.score)+' points','witcraft-final-score'));
    if(!entry.finalBoard){dialog.append(node('p','Final board unavailable for this score.'));dialog.showModal();return;}
    const frame=doc.createElement('div');frame.className='witcraft-final-grid';frame.setAttribute('role','img');frame.setAttribute('aria-label','Final board of placed letter tiles');const cells=new Map(entry.finalBoard.cells.map(c=>[c.row+','+c.column,c]));
    const fit=node('button','Full board','witcraft-final-fit'); fit.type='button';let full=false;
    const premiums=new Map();const vertices=[[2,1],[12,4],[5,7]];
    for(let i=1;i<vertices.length;i++){const [ar,ac]=vertices[i-1],[br,bc]=vertices[i],steps=Math.max(Math.abs(br-ar),Math.abs(bc-ac));for(let j=0;j<=steps;j++){const r=Math.round(ar+(br-ar)*j/steps),c=Math.round(ac+(bc-ac)*j/steps),v=Math.hypot(r-7,c-7)>=5?3:2;premiums.set(r+','+c,v);premiums.set(r+','+(14-c),v);}}
    function render(){
      let top=0,left=0,bottom=14,right=14;const occupied=entry.finalBoard.cells;
      if(!full&&occupied.length){top=Math.max(0,Math.min(...occupied.map(c=>c.row))-1);bottom=Math.min(14,Math.max(...occupied.map(c=>c.row))+1);left=Math.max(0,Math.min(...occupied.map(c=>c.column))-1);right=Math.min(14,Math.max(...occupied.map(c=>c.column))+1);}
      const columns=right-left+1,rows=bottom-top+1;frame.style.gridTemplateColumns='repeat('+columns+',minmax(0,1fr))';frame.style.aspectRatio=columns+'/'+rows;
      frame.style.maxWidth='min(100%, '+Math.min(560,Math.max(300,560*columns/rows))+'px)';frame.replaceChildren();
      for(let r=top;r<=bottom;r++)for(let c=left;c<=right;c++){const cell=cells.get(r+','+c),premium=premiums.get(r+','+c);const tile=node('span',cell?cell.letter:premium?premium+'x':r===7&&c===7?'W':'','witcraft-final-cell'+(cell?' occupied':premium?' premium-'+premium:''));if(cell){tile.append(node('small',cell.value));tile.setAttribute('title',cell.letter+', '+cell.value+' points');}frame.append(tile);}
      fit.textContent=full?'Fit words':'Full board';
    }
    fit.addEventListener('click',()=>{full=!full;render()});render();if(entry.finalBoard.cells.length)dialog.append(fit);dialog.append(frame,node('p','The board that earned this ranked score.'));dialog.showModal();
  };
  const playerButton=(entry,day,cls)=>{const button=node('button',entry.name,cls);button.type='button';button.setAttribute('aria-label','View '+entry.name+"'s final board, "+entry.score+' points');button.addEventListener('click',()=>openFinal(entry,day));return button;};
  async function load(){
    if(busy)return;
    busy=true;root.setAttribute('aria-busy','true');refresh.disabled=true;
    try {
      const {day,entries}=await fetchBoard(fetch,mode);
      const rows=entries.map(entry=>{const {rank,name,score,words}=entry;
        const row=doc.createElement('tr'), rankCell=node('th',rank);
        rankCell.scope='row';
        const nameCell=doc.createElement('td');nameCell.append(playerButton(entry,day,'witcraft-player-board-link'));
        row.append(rankCell,nameCell,node('td',fmt.format(score)),node('td',fmt.format(words)));return row;
      });
      const leaders=entries.slice(0,3).map(entry=>{const {rank,name,score}=entry;
        const leader=doc.createElement('li');leader.className='witcraft-podium-entry';leader.dataset.place=String(rank);
        leader.append(node('span','#'+rank,'witcraft-podium-rank'),playerButton(entry,day,'witcraft-podium-name witcraft-player-board-link'),node('strong',fmt.format(score),'witcraft-podium-score'));
        return leader;
      });
      body.replaceChildren(...rows);table.hidden=!rows.length;
      podium.replaceChildren(...leaders);podium.hidden=!leaders.length;
      status.textContent=rows.length?formatDay.format(new Date(day+'T00:00:00Z'))+' · Central Time':
        (speed?'No Speed Play scores yet today. Finish a run to get on the board.':'No completed runs yet today.');
    } catch {
      body.replaceChildren();table.hidden=true;podium.replaceChildren();podium.hidden=true;
      status.textContent="Today's scores are temporarily unavailable. Try refreshing.";
    } finally {busy=false;refresh.disabled=false;root.removeAttribute('aria-busy');}
  }
  refresh.addEventListener('click',load);
  const visible=()=>{if(!doc.hidden)void load();};
  doc.addEventListener('visibilitychange',visible);
  const timer=win.setInterval(visible,60000);
  win.addEventListener('pagehide',event=>{if(!event.persisted){win.clearInterval(timer);doc.removeEventListener('visibilitychange',visible);}});
  void load();
}
if(typeof document!=='undefined'){const node=document.querySelector('[data-witcraft-board]');if(node)mount(node);}
