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
export async function fetchBoard(fetcher=fetch){
  const response=await fetcher(FEED,{method:'GET',credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8000)});
  if(!response.ok)throw Error('Standings unavailable');
  return parseBoard(await response.json());
}
function mount(root){
  const status=root.querySelector('[data-board-status]'),table=root.querySelector('table'),body=table.tBodies[0],refresh=root.querySelector('button');
  let busy=false;
  async function load(){
    if(busy)return;
    busy=true;root.setAttribute('aria-busy','true');refresh.disabled=true;
    try {
      const {day,entries}=await fetchBoard();
      const nodes=entries.map(({rank,name,score,words})=>{
        const row=document.createElement('tr');
        [rank,name,fmt.format(score),fmt.format(words)].forEach((value,i)=>{
          const cell=document.createElement(i===0?'th':'td');
          if(i===0)cell.scope='row';
          cell.textContent=value;row.append(cell);
        });
        return row;
      });
      body.replaceChildren(...nodes);table.hidden=!nodes.length;
      status.textContent=formatDay.format(new Date(day+'T00:00:00Z'))+(nodes.length?' · Central Time':' · No completed runs yet today.');
    } catch {
      body.replaceChildren();table.hidden=true;status.textContent='Today’s scores are temporarily unavailable. Try refreshing.';
    } finally {busy=false;refresh.disabled=false;root.removeAttribute('aria-busy');}
  }
  refresh.addEventListener('click',load);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)void load();});
  setInterval(()=>{if(!document.hidden)void load();},60000);
  void load();
}
if(typeof document!=='undefined'){const node=document.querySelector('[data-witcraft-board]');if(node)mount(node);}
