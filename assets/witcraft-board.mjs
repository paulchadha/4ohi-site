export const FEED = 'https://plankton-app-qgwhz.ondigitalocean.app/api/daily/public-top25';
const formatDay = new Intl.DateTimeFormat('en-US',{dateStyle:'long',timeZone:'UTC'});
const fmt = new Intl.NumberFormat('en-US');
const boardDay = new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'});
export function parseBoard(data){
  if (!data || typeof data.day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data.day) || !Number.isSafeInteger(data.serverNow) || data.serverNow < 0 || !Array.isArray(data.entries) || data.entries.length>25) throw Error('Invalid daily board');
  const parts=Object.fromEntries(boardDay.formatToParts(data.serverNow).map(({type,value})=>[type,value]));
  if(data.day !== [parts.year,parts.month,parts.day].join('-')) throw Error('Unexpected daily board date');
  return {day:data.day,entries:data.entries.map(({rank,name,score,words},i)=>{
    if(rank!==i+1||typeof name!=='string'||!name.trim()||name.length>24||/[\u0000-\u001f\u007f]/.test(name)||![score,words].every(x=>Number.isSafeInteger(x)&&x>=0))throw Error('Invalid ranking');
    return {rank,name:name.includes('@')?'Player':name,score,words};
  })};
}
export async function fetchBoard(fetcher=fetch, mode='original'){
  if (mode!=='original' && mode!=='speed') throw Error('Invalid game mode');
  const response=await fetcher(mode==='speed'?FEED+'?mode=speed':FEED,{method:'GET',credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8000)});
  if(!response.ok)throw Error('Standings unavailable');
  const data=await response.json();
  if (mode==='speed' ? data?.mode!=='speed' : data?.mode!=null && data.mode!=='original') throw Error('Unexpected game mode');
  return parseBoard(data);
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
  async function load(){
    if(busy)return;
    busy=true;root.setAttribute('aria-busy','true');refresh.disabled=true;
    try {
      const {day,entries}=await fetchBoard(fetch,mode);
      const rows=entries.map(({rank,name,score,words})=>{
        const row=doc.createElement('tr'), rankCell=node('th',rank);
        rankCell.scope='row';
        const nameCell=doc.createElement('td');nameCell.append(node('bdi',name));
        row.append(rankCell,nameCell,node('td',fmt.format(score)),node('td',fmt.format(words)));return row;
      });
      const leaders=entries.slice(0,3).map(({rank,name,score})=>{
        const leader=doc.createElement('li');leader.className='witcraft-podium-entry';leader.dataset.place=String(rank);
        leader.append(node('span','#'+rank,'witcraft-podium-rank'),node('bdi',name,'witcraft-podium-name'),node('strong',fmt.format(score),'witcraft-podium-score'));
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
