import {createReadingClock} from './myclaw-orbit-motion.js?v=20261014';
import {runtimeCard,decorateRoleCard,updateRoleCard} from './myclaw-agent-cards.js?v=home-v4-cards-20261014';
import {agentAvatar} from './myclaw-avatar-library.js?v=home-v4-20261012';
import {orbitController} from './orbit.js?v=home-v4-20261012';
const brands=[['OpenClaw','/openclaw-mascot.svg'],['Hermes Agent','/providers/hermes-agent.webp'],['Pi','/skydive-reference/assets/pi-official-color.svg'],['Claude Code','/providers/claude-code.svg'],['Codex','/providers/codex-color.svg'],['DeepSeek Harness','/providers/deepseek-harness.svg']];
// Assign all six runtimes across the eight example teammates.
// Research, writing, analysis, development, review, then three additional teammates.
const roleRuntimeNames=[
  "Hermes Agent","Claude Code","DeepSeek Harness","Pi",
  "Codex","OpenClaw","Hermes Agent","DeepSeek Harness",
];
const el=(tag,cls,text)=>{const n=document.createElement(tag);n.className=cls;if(text)n.textContent=text;return n;};
const icon=(src,name)=>{const img=el('img','ma-runtime-icon');img.src=src;img.alt=name;return img;};

// Use the captured reference component and its controller. Only its content changes.
export function mountAgentChapter(root,hero,reduced){
  const params=new URLSearchParams(location.search);
  if(params.get('brand')!=='myclaw')return ()=>{};
  const copy=JSON.parse(new URLSearchParams(location.hash.slice(1)).get('agentChapter')||params.get('agentChapter')||'null');
  if(copy)copy.cards=JSON.parse(new URLSearchParams(location.hash.slice(1)).get('agentCards')||'null');
  const source=[...root.querySelectorAll('section')].find(s=>s.querySelector('.orbit-dot'));
  if(!copy||!source)return ()=>{};
  const sheet=el('link','');sheet.rel='stylesheet';sheet.href='/skydive-reference/myclaw-agent-chapter.css?v=home-v4-cards-20261014';document.head.append(sheet);
  const runtime=mountAgentAct(root,hero,reduced,source,copy,false);
  const team=mountAgentAct(root,hero,reduced,source,copy,true);
  return ()=>{runtime();team();};
}

function mountAgentAct(root,hero,reduced,source,copy,team){
  const section=source.cloneNode(true);section.id=team?'any-agent-team':'any-agent';
  section.classList.add('ma-agent-chapter');
  if(copy.cards)section.classList.add('ma-fixed-cards');
  const controlId=(kind,index)=>`${section.id}-${kind}-${index}`;
  const stage=section.firstElementChild,scene=stage.children[1];
  stage.firstElementChild.classList.add('ma-chapter-heading');
  stage.firstElementChild.dataset.chapterLabel=copy.label||'';
  [...stage.firstElementChild.children].forEach((block,i)=>{
    block.querySelector('h2').textContent=copy.acts[i].title;
    block.querySelector('p').textContent=copy.acts[i].description;
    block.querySelector('a')?.parentElement.remove();
  });
  [...scene.querySelectorAll('.orbit-dot')].forEach((dot,i)=>{
    const [name,src]=brands.find(([brand])=>brand===roleRuntimeNames[i]);
    dot.children[0].replaceChildren(icon(src,name));
    dot.children[1].setAttribute('role','img');
    dot.children[1].setAttribute('aria-label',copy.roles[i%copy.roles.length]);
    dot.dataset.roleLabel=copy.roles[i%copy.roles.length];
    dot.dataset.runtimeIcon=src;
    dot.dataset.runtimeName=name;
    dot.dataset.runtimeLabel=[copy.runtimePrefix,name].filter(Boolean).join(' ');
    dot.dataset.roleTask=copy.cards?.roles[i%copy.roles.length]?.summary||copy.roleTasks?.[i%copy.roles.length]||'';
  });
  const dotTemplate=scene.querySelector('.orbit-dot');
  brands.forEach(([name,src],i)=>{
    const node=dotTemplate.cloneNode(true);node.dataset.runtimeNode=String(i);
    node.replaceChildren(node.firstElementChild);
    node.firstElementChild.replaceChildren(icon(src,name));
    node.firstElementChild.classList.remove('opacity-0','scale-[0.4]');
    node.firstElementChild.classList.add('opacity-100','scale-100');
    scene.insertBefore(node,scene.lastElementChild);
  });
  scene.children[10].firstElementChild.style.backgroundImage=`url("${agentAvatar(7)}")`;
  const mark=scene.children[10].children[1].firstElementChild;
  mark.style.backgroundImage='url("/brand/wink-v20261116/myclaw-mark.svg")';
  mark.style.backgroundSize='contain';
  if(team)mark.parentElement.classList.add('ma-team-center-mark');
  const cards=[...scene.lastElementChild.children];
  cards.forEach((card,i)=>{
    if(i>=brands.length){card.remove();return;}
    const [name,src]=brands[i];
    // Match each card to its evenly spaced runtime, preserving reference transitions.
    const angle=-Math.PI/2+i*Math.PI*2/brands.length;
    const left=Math.cos(angle)<-.01;
    card.classList.remove('max-[600px]:inset-x-0!','max-[600px]:top-0!','right-[calc(100%+34px)]','left-[calc(100%+34px)]','translate-x-[14px]','translate-x-[-14px]');
    card.classList.add(left?'right-[calc(100%+34px)]':'left-[calc(100%+34px)]');
    card.style.top=`${Math.max(12,Math.min(170,75+150*Math.sin(angle)))}px`;
    const header=card.firstElementChild;
    const tab=header.firstElementChild.firstElementChild;
    const logo=tab.firstElementChild;logo.replaceChildren(icon(src,''));
    [...tab.childNodes].filter(n=>n.nodeType===Node.TEXT_NODE).forEach(n=>n.remove());
    logo.after(document.createTextNode(name));tab.style.width='auto';
    tab.classList.add('ma-runtime-tab');logo.classList.add('ma-runtime-brand');
    const body=el('div','ma-runtime-intro');
    const badge=el('span','ma-runtime-proof',copy.intros[i].proof);
    const brandToken=['--platform-agent-openclaw','--platform-agent-hermes-site','--platform-agent-pi-logo','--platform-agent-claude-code','--platform-agent-codex','--platform-agent-deepseek'][i];
    const brandColor=brandToken?parent.getComputedStyle(parent.document.documentElement).getPropertyValue(brandToken).trim():'';
    const fallbackColor=brandToken?`var(${brandToken},var(--color-v2-title))`:'var(--color-v2-title)';
    const proofColor=i===1||i===4?`color-mix(in srgb,${fallbackColor} 50%,var(--color-v2-title))`:i>=1?fallbackColor:brandColor||fallbackColor;
    badge.style.setProperty('--runtime-proof-color',proofColor);
    if(i===0){const star=el('span','ma-runtime-star','★');star.setAttribute('aria-hidden','true');badge.prepend(star);}
    const usage=el('div','ma-runtime-use');
    const useLabel=el('span','ma-runtime-use-label');
    const useIcon=el('span','ma-runtime-use-icon');useIcon.setAttribute('aria-hidden','true');
    useLabel.append(useIcon,document.createTextNode(copy.intros[i].useCaseLabel));
    usage.append(useLabel,el('span','',copy.intros[i].useCase));
    const identity=el('div','ma-runtime-identity');
    identity.append(badge);
    body.append(identity,el('h3','',copy.intros[i].title),el('p','',copy.intros[i].description));
    card.classList.add('ma-runtime-card');
    header.classList.add('ma-runtime-chrome');
    card.replaceChildren(header,body,usage);
    if(copy.cards)runtimeCard(card,name,src,i,copy.cards);
  });
  [...scene.children].slice(11,15).forEach((bubble,i)=>{
    bubble.classList.add('ma-role-card');
    bubble.append(el('span','ma-role-task',copy.roleTasks?.[i]||''));
    bubble.children[1].textContent=copy.roles[i];
    const runtime=bubble.children[2];
    const icon=document.createElement('img');icon.src=brands[i][1];icon.alt='';
    runtime.replaceChildren(el('span','ma-role-powered',copy.runtimePrefix),icon,el('span','ma-role-runtime-name',brands[i][0]));
    if(copy.cards)decorateRoleCard(bubble,copy.cards);
  });
  if(team)root.querySelector('#any-agent').after(section);
  else hero.parentElement.after(section);
  const update=orbitController(section,reduced,{introCount:brands.length,evenIntro:true,selectionDock:!!copy.cards});
  const readingClock=createReadingClock(6000);
  const roleOrder=[0,1,2,3,4,5,7,6];
  let runtimeEntered=false;
  let activeRuntime=0,activeRole=5,roleAct=false,hovered=false,focused=false;
  const runtimeNodes=[...scene.querySelectorAll('[data-runtime-node]')];
  const roleNodes=[...scene.querySelectorAll('.orbit-dot:not([data-runtime-node])')];
  const roleCards=[...scene.querySelectorAll('.ma-role-card')];
  roleCards.forEach((card,index)=>card.id=controlId('role',index));
  function bindSelection(nodes,isRole){
    const select=index=>{
      if(index===(isRole?activeRole:activeRuntime))return;
      if(isRole)activeRole=index;else activeRuntime=index;
      readingClock.reset();
    };
    nodes.forEach((node,index)=>{
      node.setAttribute('role','button');node.tabIndex=0;
      node.setAttribute('aria-label',isRole?node.dataset.roleLabel:brands[index][0]);
      node.setAttribute('aria-controls',isRole?controlId('role',index%roleCards.length):controlId('runtime',index));
      // Hover selects only while docked, so passing avatars cannot retarget a turn.
      let hoverTimer;
      node.addEventListener('pointerenter',event=>{
        if(event.pointerType!=='mouse')return;
        hovered=true;
        clearTimeout(hoverTimer);
        hoverTimer=setTimeout(()=>{
          if(node.matches(':hover')&&!section.classList.contains('ma-orbit-turning'))select(index);
        },160);
      });
      node.addEventListener('pointerleave',()=>clearTimeout(hoverTimer));
      node.addEventListener('focus',()=>{focused=true;select(index);});
      node.addEventListener('blur',()=>{focused=false;});
      node.addEventListener('click',()=>select(index));
      node.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();select(index);}});
    });
  }
  bindSelection(runtimeNodes,false);bindSelection(roleNodes,true);
  scene.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'&&innerWidth<860)hovered=true;});
  scene.addEventListener('pointerleave',()=>{if(innerWidth<860){hovered=false;}});
  [...cards.slice(0,brands.length),...roleCards].forEach((card,index)=>{
    if(index<brands.length)card.id=controlId('runtime',index);
    card.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')hovered=true;});
    card.addEventListener('pointerleave',()=>{hovered=false;});
  });
  // Measure every profile at the current width before fixing one shared footprint.
  let measuredWidth=-1;
  document.fonts?.ready.then(()=>{measuredWidth=-1;});
  function fixCardHeight(){
    if(!copy.cards||measuredWidth===innerWidth||!getComputedStyle(section).getPropertyValue('--card-scale'))return;
    measuredWidth=innerWidth;scene.style.removeProperty('--fixed-card-height');
    let height=Math.max(...cards.slice(0,brands.length).map(card=>Math.max(card.offsetHeight,card.scrollHeight+2)));
    roleCards.forEach(card=>{
      const profile=Number(card.dataset.profile||0),summary=card.children[3].textContent;
      copy.cards.roles.forEach((data,index)=>{
        updateRoleCard(card,index,copy.cards);card.children[3].textContent=data.summary;
        height=Math.max(height,card.offsetHeight,card.scrollHeight+2);
      });
      updateRoleCard(card,profile,copy.cards);card.children[3].textContent=summary;
    });
    scene.style.setProperty('--fixed-card-height',`${Math.ceil(height)}px`);
  }
  return ()=>{
    fixCardHeight();
    const rect=section.getBoundingClientRect();
    // Each act is now its own document section; autoplay stays local to the visible act.
    stage.style.opacity='1';stage.inert=false;
    const visible=rect.top<innerHeight*.65&&rect.bottom>innerHeight*.35;
    const runtimeVisible=!team&&visible;
    if(runtimeVisible&&!runtimeEntered){activeRuntime=0;readingClock.reset();}
    runtimeEntered=runtimeVisible;
    const progress=team?.65:.025;
    const now=performance.now();
    const nextRoleAct=progress>.54;
    if(nextRoleAct!==roleAct){roleAct=nextRoleAct;hovered=false;focused=false;}
    // Derive pause from the whole interactive surface, not competing enter/leave
    // handlers on cards and avatars that may overlap as selection changes.
    hovered=scene.matches(':hover')||[...cards.slice(0,brands.length),...roleCards].some(card=>!card.inert&&card.matches(':hover'));
    focused=[...runtimeNodes,...roleNodes].some(node=>!node.inert&&node.matches(':focus-visible'));
    const playing=visible&&!document.hidden;
    const motion=update(progress,now,activeRuntime,activeRole,hovered||focused);
    section.classList.toggle('ma-orbit-turning',!motion.settled);
    const paused=!playing||hovered||focused||reduced.matches;
    const readingProgress=readingClock(now,!paused&&motion.settled);
    section.style.setProperty('--reading-progress',String(readingProgress));
    section.classList.toggle('ma-reading-paused',paused);
    section.classList.toggle('ma-reduced-motion',reduced.matches);
    if(readingProgress>=1){
      if(roleAct)activeRole=roleOrder[(roleOrder.indexOf(activeRole)+1)%roleOrder.length];
      else activeRuntime=(activeRuntime+1)%brands.length;
      readingClock.reset();
    }
    if(copy.cards){
      roleCards.forEach(card=>{if(!card.inert)updateRoleCard(card,(motion.role??activeRole)%copy.roles.length,copy.cards);});
    }
    scene.querySelectorAll('[data-runtime-node]').forEach((node,index)=>{
      node.inert=progress>=.5;
      node.setAttribute('aria-hidden',String(progress>=.5));
      node.setAttribute('aria-pressed',String(!roleAct&&index===activeRuntime));
    });
    roleNodes.forEach((node,index)=>{
      node.inert=!roleAct;node.setAttribute('aria-hidden',String(!roleAct));
      node.setAttribute('aria-pressed',String(roleAct&&index===activeRole));
    });
    const stacked=innerWidth<860;
    const scale=innerWidth<=600?.7:stacked?.8:1;
    const profileHeight=Math.max(...cards.slice(0,brands.length).map(card=>card.offsetHeight));
    // A taller sticky stage lets short screens scroll through the full profile.
    const mobile=innerWidth<768;
    // The role bubble sits below the orbit, while runtime profiles are taller.
    const mobileVisualHeight=team
      ? (copy.cards?330*scale+38:(165+Math.hypot(102,112)+64)*scale)+Math.max(...roleCards.map(card=>card.offsetHeight))
      : 315*scale+38+profileHeight;
    const contentHeight=(mobile?76:innerWidth<=600?90:124)+stage.firstElementChild.offsetHeight+(mobile?24:16)+8+(mobile?mobileVisualHeight:315*scale+38+profileHeight)+(mobile?36:24);
    const desktopHeight=124+stage.firstElementChild.offsetHeight+40+Math.max(330,team?Math.max(...roleCards.map(card=>card.offsetHeight)):profileHeight)+40;
    const stageHeight=mobile?contentHeight:stacked?Math.max(innerHeight,contentHeight):copy.cards?Math.max(innerHeight,desktopHeight):innerHeight;
    stage.style.setProperty('--chapter-stage-height',`${stageHeight}px`);
    section.style.height=`${stageHeight}px`;
    cards.slice(0,brands.length).forEach(card=>{
      const hidden=!card.classList.contains('opacity-100');
      card.setAttribute('aria-hidden',String(hidden));
      card.inert=hidden;
      if(innerWidth>=860)return;
      const width=Math.min(344,innerWidth-32);
      card.style.setProperty('--detail-x',`${stacked?230-width/(2*scale):440}px`);
      card.style.setProperty('--detail-y',`${stacked?315+38/scale:Math.max(0,(330-profileHeight)/2)}px`);
      card.style.setProperty('--detail-scale',String(1/scale));
    });
  };
}
