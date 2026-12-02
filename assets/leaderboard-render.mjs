export function setText(node,value){if(node&&node.textContent!==String(value))node.textContent=String(value);}
export function setAttribute(node,key,value){if(node&&node.getAttribute(key)!==String(value))node.setAttribute(key,String(value));}
export function setState(node,value){if(node.dataset.state!==value)node.dataset.state=value;}
// Move/update only rows whose position or visible fields really changed. Retain the
// scroll container and unchanged rows/cells even if server metadata changes.
const rowKeys=new WeakMap();
export function renderRankRows(body,items,keyOf,valuesOf,{badgeOf=null}={}){
 const current=new Map(Array.from(body.rows,tr=>[rowKeys.get(tr),tr]));
 const wanted=new Set(items.map(keyOf));
 for(const [key,tr] of current)if(!wanted.has(key))tr.remove();
 for(const [index,row] of items.entries()){
  const key=keyOf(row),values=valuesOf(row);let tr=current.get(key);
  if(!tr){
   tr=body.ownerDocument.createElement('tr');rowKeys.set(tr,key);
   for(let i=0;i<values.length;i++)tr.append(body.ownerDocument.createElement('td'));
  }
  const anchor=body.rows[index];if(anchor!==tr)body.insertBefore(tr,anchor||null);
  for(const [col,value] of values.entries()){
   const cell=tr.cells[col];
   if(col!==1){setText(cell,value);continue;}
   let name=cell.firstChild;
   if(!name){name=body.ownerDocument.createTextNode('');cell.append(name);}
   if(name.data!==String(value))name.data=String(value);
   setAttribute(cell,'title',value);
   const label=badgeOf?.(row);let badge=cell.querySelector('small');
   if(label){if(!badge){badge=body.ownerDocument.createElement('small');cell.append(badge);}setText(badge,label);}
   else if(badge)badge.remove();
  }
 }
}
