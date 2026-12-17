// Continuous source-measured section state. DOM assets stay mounted throughout scroll.
export const clamp = n => Math.max(0, Math.min(1, n));
export function opacity(el, on) {
  el.classList.toggle('opacity-100', on); el.classList.toggle('opacity-0', !on);
}
export function switchCopy(el, on, distance = 18) {
  opacity(el,on); el.setAttribute('aria-hidden',String(!on));
  el.classList.toggle('pointer-events-none',!on);
  el.classList.toggle('translate-y-0',on);el.classList.toggle(`translate-y-[${distance}px]`,!on);
}
export function phoneController(section, {routines = true, autoplay = false, reduced = {matches:false}} = {}) {
  if(autoplay)routines=false;
  const headings=[...section.querySelectorAll('h3')].map(el=>el.parentElement);
  const phone=section.querySelector('[aria-label="Phone lock screen"]').parentElement;
  const screen=phone.children[1], notifications=[...phone.children[2].children];
  if(!routines){
    headings.splice(1).forEach(heading=>heading.remove());
    // Preserve the original chat sequence duration: 60% of the old 380vh pin span.
    section.style.height='328vh';
  }
  const apps=[...screen.children];
  const channelIndicators=[...section.querySelectorAll('[data-channel-index]')];
  const indices=[[0,1,2,2,3],[0,1],apps[2].dataset.chatPreview?[0,1,2,2,3]:[0,1,1,2,2]];
  const messages=apps.map(app=>[...app.querySelectorAll('div')].filter(el=>el.classList.contains('duration-[400ms]')));
  let previousState='',elapsed=0,lastFrame=null,hovered=null,focused=null;
  const selectChannel=index=>{elapsed=index*2000+1600;lastFrame=null;};
  if(autoplay)channelIndicators.forEach((chip,index)=>{
    chip.addEventListener('mouseenter',()=>{hovered=index;selectChannel(index);});
    chip.addEventListener('mouseleave',()=>{hovered=null;lastFrame=null;});
    chip.addEventListener('focus',()=>{hovered=null;focused=index;selectChannel(index);});
    chip.addEventListener('blur',()=>{focused=null;lastFrame=null;});
    chip.addEventListener('click',()=>selectChannel(index));
  });
  return (p,now=performance.now())=>{
    if(autoplay){
      // A short native sticky hold replaces the scroll-driven chat timeline.
      const stage=section.firstElementChild;
      section.style.height=`${stage.offsetHeight+(reduced.matches?0:innerHeight*.35)}px`;
      stage.style.top=`${Math.min(0,innerHeight-stage.offsetHeight)}px`;
      const rect=section.getBoundingClientRect();
      const visible=rect.top<innerHeight*.45&&rect.bottom>innerHeight*.45;
      if(!visible){elapsed=0;lastFrame=null;}
      else if(document.hidden||reduced.matches||hovered!==null||focused!==null)lastFrame=null;
      else{if(lastFrame!==null)elapsed+=Math.min(100,Math.max(0,now-lastFrame));lastFrame=now;}
      p=(elapsed%(apps.length*2000))/(apps.length*2000);
    }
    const chatProgress=routines?p/.6:p;
    const channelCount=autoplay?apps.length:3;
    const manual=autoplay?(hovered??focused):null;
    const routine=routines&&p>=.6, app=manual??(routine?2:Math.min(channelCount-1,Math.floor(chatProgress*channelCount)));
    const local=manual!==null?.8:chatProgress*channelCount-app;
    if(!routines)phone.children[2].setAttribute('aria-hidden','true');
    const revealed=routine?4:Math.max(1,Math.min(4,Math.floor((local-.1)/.16)+1));
    const count=routine?Math.min(4,Math.floor(clamp((p-.64)/.31)*5)):0;
    const state=[routine,app,revealed,count].join(':');if(state===previousState)return;previousState=state;
    channelIndicators.forEach((el,i)=>{
      if(!routine&&i===app)el.setAttribute('aria-current','true');else el.removeAttribute('aria-current');
    });
    headings.forEach((el,i)=>switchCopy(el,i===Number(routine)));
    opacity(screen,!routine);screen.setAttribute('aria-hidden',String(routine));
    apps.forEach((el,i)=>{
      opacity(el,i===app);el.setAttribute('aria-hidden',String(i!==app));
      messages[i].forEach((message,j)=>{
        const on=i===app&&(indices[i]||indices[0])[j]<revealed;
        opacity(message,on);message.classList.toggle('translate-y-0',on);
        message.classList.toggle('translate-y-[calc(10*var(--u))]',!on);
      });
    });
    notifications.forEach((el,i)=>{
      const order=3-i,on=order<count;
      el.style.opacity=on?'1':'0';
      el.style.transform=on?`translateY(calc(${(count-1-order)*82} * var(--u))) scale(1)`:'translateY(calc(-30 * var(--u))) scale(0.88)';
    });
  };
}
export function computerController(section) {
  const stage=section.firstElementChild, headings=[...stage.firstElementChild.children];
  const visual=stage.children[1], chat=visual.firstElementChild;
  const exchanges=[...chat.children[1].children];
  const windows=[...visual.children[1].children];
  const replies=["On it. I'll work through everything I can and flag anything sensitive to you before it goes out.","On it. Billing is 38% of last week, so Dana has the thread. I'll remember both from now on."];
  const typing=exchanges[0].lastElementChild.innerHTML;
  let previous=0,direction='down',previousState='';
  return p=>{
    if(p!==previous)direction=p>previous?'down':'up';previous=p;
    const mobile=innerWidth<=600,step=p<.5?0:1,local=(p-step*.5)*2;
    const computer=step===0&&local>=(mobile?.52:.35),browser=step===0&&local>=.7;
    const terminal=step===1&&local>=(mobile?.37:.2),memory=step===1&&local>=.56;
    const on=[computer&&(!mobile||!browser),browser,terminal&&(!mobile||!memory),memory];
    const state=[mobile,step,direction,...on,p>.175,p>.6].join(':');if(state===previousState)return;previousState=state;
    headings.forEach((el,i)=>switchCopy(el,i===step));
    chat.classList.toggle('max-[600px]:opacity-0',mobile&&on.some(Boolean));
    exchanges.forEach((el,i)=>{
      const active=i===step;opacity(el,active);el.setAttribute('aria-hidden',String(!active));el.classList.toggle('pointer-events-none',!active);
      [...el.children].forEach(child=>{opacity(child,active);child.classList.toggle('translate-y-0',active);child.classList.toggle('translate-y-[10px]',!active);});
      const replied=p>(i===0?.175:.6),reply=el.lastElementChild;
      if(reply.dataset.replied!==String(replied)){reply.innerHTML=replied?replies[i]:typing;reply.dataset.replied=String(replied);}
    });
    windows.forEach((el,i)=>{
      opacity(el,on[i]);
      for(const token of [...el.classList])if(token.startsWith('min-[601px]:translate-')||/^max-\[600px\]:(-?translate-|rotate-|-rotate-|delay-|duration-)/.test(token))el.classList.remove(token);
      el.classList.add(on[i]?'min-[601px]:translate-y-0':'min-[601px]:translate-y-[22px]');
      el.classList.add(...(on[i]?['max-[600px]:translate-x-0','max-[600px]:translate-y-0','max-[600px]:rotate-0']:['max-[600px]:-translate-x-[116%]','max-[600px]:-rotate-[7deg]']));
      el.classList.add(direction==='down'&&!on[i]?'max-[600px]:delay-[0ms,550ms,550ms]':'max-[600px]:delay-0');
      el.classList.add(direction==='down'?on[i]?'max-[600px]:duration-[550ms]':'max-[600px]:duration-[550ms,0ms,0ms]':on[i]?'max-[600px]:duration-[550ms,0ms,0ms]':'max-[600px]:duration-[550ms]');
    });
  };
}
