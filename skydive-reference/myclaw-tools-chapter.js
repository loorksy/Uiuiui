import {adaptToolExample} from './tools-preview-content.js?v=home-v4-20261012';
export function mountToolsChapter(root,source,reduced){
const copy=JSON.parse(new URLSearchParams(location.hash.slice(1)).get('toolsChapter')||'null');
if(!copy||!source)return ()=>{};
const sheet=document.createElement('link');sheet.rel='stylesheet';sheet.href='/skydive-reference/myclaw-tools-chapter.css?v=home-v4-20261012';document.head.append(sheet);
const stage=source.firstElementChild,scene=stage.children[1];const originals=[...scene.lastElementChild.children];
const main=document.createElement('section');main.id='tools';main.className='mw-tools';const content=document.createElement('div');content.className='mw-tools-content';main.append(content);const heading=stage.firstElementChild.firstElementChild.cloneNode(true);heading.classList.add('mw-tools-heading');heading.removeAttribute('style');heading.removeAttribute('aria-hidden');heading.querySelector('h2').textContent=copy.title;heading.querySelector('p').textContent=copy.description;heading.querySelector('a')?.parentElement.remove();content.append(heading);
const display=document.createElement('div');display.className='mw-tools-stage';const dock=document.createElement('div');dock.setAttribute('role','group');dock.className='mw-tools-dock';dock.setAttribute('aria-label',copy.chooseLabel);let active=0,elapsed=0,last=performance.now();
const slides=[],buttons=[];
[4,3,5,6,0,1,2].forEach((sourceIndex,i)=>{
 const card=originals[sourceIndex];
 adaptToolExample(card,sourceIndex,copy.examples);
 const tab=card.firstElementChild.firstElementChild.firstElementChild;const name=tab.textContent.trim();const button=document.createElement('button');button.type='button';button.className='mw-tools-button';button.setAttribute('aria-label',name);const logo=tab.firstElementChild.cloneNode(true);logo.className='mw-tools-logo';const label=document.createElement('span');label.className='mw-tools-name';label.textContent=name;button.append(logo,label);bindSelection(button,i);dock.append(button);buttons.push(button);
 const slide=document.createElement('div');slide.className='mw-tools-slide';card.className='mw-tools-window';card.removeAttribute('style');card.removeAttribute('aria-hidden');slide.append(card);display.append(slide);slides.push(slide);
});
const more=document.createElement('button');more.type='button';more.className='mw-tools-button mw-tools-more';more.setAttribute('aria-label',copy.moreAriaLabel);
const moreName=document.createElement('span');moreName.className='mw-tools-more-word';moreName.textContent=copy.moreLabel;more.append(moreName);dock.append(more);
const moreIndex=slides.length;bindSelection(more,moreIndex);buttons.push(more);
const moreSlide=document.createElement('div');moreSlide.className='mw-tools-slide mw-tools-more-slide';
const wall=document.createElement('div');wall.className='mw-tools-wall';
const extraTools=[['Linear','/skydive-reference/assets/linear-mark.svg'],['Canva','https://bucket.myclaw.ai/app-logos/myclaw-apps/canva.png'],['Google Calendar','https://bucket.myclaw.ai/app-logos/openai-plugins/google-calendar.png'],['Sentry','/skydive-reference/assets/sentry-mark.svg'],['Consensus','https://bucket.myclaw.ai/app-logos/openai-plugins/consensus.svg']];
const wallTools=buttons.slice(0,moreIndex).map(button=>({name:button.getAttribute('aria-label'),logo:button.firstElementChild.cloneNode(true)}));
extraTools.forEach(([name,src])=>{
 const logo=document.createElement('img');logo.src=src;logo.alt='';logo.width=26;logo.height=26;
 if(name==='Linear'||name==='Sentry')logo.className='mw-tools-monochrome';wallTools.push({name,logo});
});
wallTools.forEach(({name,logo},i)=>{
 const cell=document.createElement('div');cell.className='mw-tools-wall-cell';
 if(logo.classList.contains('mw-tools-logo'))logo.removeAttribute('class');logo.setAttribute('aria-hidden','true');cell.append(logo);
 const inner=i<4,index=inner?i:i-4,count=inner?4:8;
 const angle=(index/count)*Math.PI*2-Math.PI/2+(inner?Math.PI/4:0),radius=inner?20:43;
 cell.style.left=`${50+Math.cos(angle)*radius}%`;cell.style.top=`${50+Math.sin(angle)*radius}%`;
 cell.tabIndex=0;cell.setAttribute('aria-label',name);
 const tooltip=document.createElement('span');tooltip.className='mw-tools-tooltip';tooltip.textContent=name;tooltip.setAttribute('role','tooltip');cell.append(tooltip);wall.append(cell);
});
const moreTitle=document.createElement('p');moreTitle.className='mw-tools-more-title';moreTitle.textContent=copy.moreTitle;
moreSlide.append(wall,moreTitle);display.append(moreSlide);slides.push(moreSlide);content.append(display,dock);
// Hover selects immediately; focus and activation keep keyboard/touch access.
function bindSelection(button,index){
 button.addEventListener('pointerenter',event=>{if(event.pointerType!=='touch')show(index);});
 button.addEventListener('focus',()=>show(index));
 button.addEventListener('click',()=>show(index));
}
function show(i){main.style.setProperty('--tool-direction',i<active?-1:1);active=i;elapsed=0;slides.forEach((s,j)=>{s.classList.toggle('on',i===j);s.setAttribute('aria-hidden',String(i!==j));s.inert=i!==j;});buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));}
show(0);source.replaceWith(main);
return ()=>{
 const stageHeight=content.offsetHeight;
 const pinOffset=Math.max(0,stageHeight-innerHeight);
 content.style.top=reduced.matches?'0px':`${-pinOffset}px`;
 main.style.minHeight='0px';
 main.style.height=reduced.matches?'auto':`${stageHeight+innerHeight*.35}px`;
 const t=performance.now(),rect=main.getBoundingClientRect(),dt=Math.min(80,t-last);
 const visible=rect.top<innerHeight*.7&&rect.bottom>innerHeight*.3;
 last=t;
 const inspecting=dock.matches(':hover')||display.matches(':hover')||main.querySelector(':focus-visible');
 const canAdvance=visible&&!document.hidden&&!reduced.matches&&!inspecting;
 if(!canAdvance){elapsed=0;return;}
 elapsed+=dt;
 if(elapsed>=2000)show((active+1)%slides.length);

};
}
