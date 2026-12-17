// Compact card presentation for HomeV4 only; copy arrives through next-intl.
const el=(tag,cls,text)=>{const n=document.createElement(tag);n.className=cls;if(text)n.textContent=text;return n;};
const tokens=['--color-skydive-red','--platform-agent-hermes-site','--platform-agent-pi-logo','--platform-agent-claude-code','--platform-agent-codex','--platform-agent-deepseek'];
function glyph(name){
  const n=el('span','ma-card-glyph');n.setAttribute('aria-hidden','true');
  n.style.setProperty('--card-glyph',`url("/skydive-reference/assets/card-${name}.svg")`);return n;
}
function items(values,icons,cls){
  const list=el('div',cls);
  values.forEach((value,i)=>{const row=el('span','ma-card-item');row.append(glyph(icons[i%icons.length]),el('span','',value));list.append(row);});
  return list;
}
function group(label,content){const n=el('div','ma-card-group');n.append(el('div','ma-card-label',label),content);return n;}
export function runtimeCard(card,name,src,index,copy){
  card.style.setProperty('--card-accent',`color-mix(in srgb,var(${tokens[index]}) 70%,var(--color-v2-title))`);
  const data=copy.runtimes[index],head=el('div','ma-card-head'),img=el('img','ma-card-logo');img.src=src;img.alt='';
  const identity=el('div','');identity.append(el('div','ma-card-label',copy.runtimeLabel),el('h3','ma-card-name',name));head.append(img,identity);
  const intro=el('div','ma-card-intro');intro.append(el('p','ma-card-title',data.title),el('p','ma-card-summary',data.description));
  card.replaceChildren(head,intro,group(copy.strengthsLabel,items(data.strengths,['link','workflow'],'ma-card-chips')),group(copy.bestForLabel,items(data.bestFor,['user','settings'],'ma-card-results')));
}
export function decorateRoleCard(card,copy){
  // First four children retain the source controller's avatar/title/runtime/summary contract.
  card.children[1].dataset.eyebrow=copy.teammateLabel;
  const details=el('div','ma-role-details');card.append(details);
  updateRoleCard(card,0,copy);
}
export function updateRoleCard(card,index,copy){
  if(card.dataset.profile===String(index))return;
  card.dataset.profile=String(index);
  const data=copy.roles[index],details=card.querySelector('.ma-role-details');
  details.replaceChildren(group(copy.tasksLabel,items(data.tasks,['chart','trend'],'ma-card-chips')),group(copy.deliversLabel,items([data.delivers],['document'],'ma-card-results')));
}
