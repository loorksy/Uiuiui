import {createDockMotion} from './myclaw-orbit-motion.js?v=20261014';
import {clamp,opacity,switchCopy} from './sections.js?v=home-v4-20261012';
const dotsData=[[-150,-8,5],[-102,-112,4],[0,-150,3],[102,-112,2],[150,-8,1],[105,95,0],[-102,95,6],[0,142,7]];
const angles=dotsData.map(([x,y])=>Math.atan2(y,x));
const order=angles.map((angle,i)=>({angle,i})).sort((a,b)=>a.angle-b.angle).reduce((r,item,i)=>(r[item.i]=i,r),[]);
const askDots=[3,5,6,1];
const wrap=n=>{n%=Math.PI*2;return n>Math.PI?n-Math.PI*2:n<-Math.PI?n+Math.PI*2:n;};
function safeRadius(angle,halfWidth,halfHeight,positions,clearance=43,maxRadius=320) {
  const intersects=r=>positions.some(({x,y})=>Math.max(Math.abs(x-r*Math.cos(angle))-halfWidth,0)**2+Math.max(Math.abs(y-r*Math.sin(angle))-halfHeight,0)**2<clearance**2);
  let radius=130;while(radius<maxRadius&&intersects(radius))radius++;while(radius>131&&!intersects(radius-.25))radius-=.25;return radius;
}
export function orbitController(section,reduced,{introCount=7,evenIntro=false,introOnly=false,selectionDock=false}={}) {
  const stage=section.firstElementChild, headings=[...stage.firstElementChild.children];
  const scene=stage.children[1],glow=scene.children[0],ring=scene.children[1];
  const dots=[...scene.querySelectorAll('.orbit-dot:not([data-runtime-node])')];
  const center=scene.children[10],asks=[...scene.children].slice(11,15),cards=[...scene.lastElementChild.children];
  // The MyClaw handoff is driven entirely by scroll, including reverse scrolling.
  if(evenIntro) [...headings,...center.children,glow,...dots,...scene.querySelectorAll('[data-runtime-node]')]
    .forEach(el=>el.style.transition=selectionDock?'opacity 260ms ease, filter 260ms ease':'none');
  const introMotion=createDockMotion(),roleMotion=createDockMotion();
  let shownIntro=null,shownRole=null,lastFrame=null;
  let scaleBlend=1;
  const setScale=(node,target)=>{
    const previous=Number(node.style.getPropertyValue('--dotscale'))||target;
    node.style.setProperty('--dotscale',String(selectionDock?previous+(target-previous)*scaleBlend:target));
  };
  let started=null,bottom=-1,initialOrder=-1,askIndex=-1,radius=0,introRotation=0,roleRotation=0;
  return (p,now,introSelection=null,roleSelection=null,freezeRotation=false)=>{
    scaleBlend=reduced.matches||lastFrame===null?1:1-Math.exp(-Math.max(0,now-lastFrame)/110);
    lastFrame=now;
    if(introOnly){
      section.style.height=innerWidth<=600?"468vh":"440vh";
      p=Math.min(p*.435,.435);
    }
    const roleStart=evenIntro?.54:.46;
    const roleBlend=clamp((p-.46)/.08);
    const fadeOut=clamp(roleBlend*2),fadeIn=clamp(roleBlend*2-1);
    const introMix=1-fadeOut*fadeOut*(3-2*fadeOut);
    const roleMix=fadeIn*fadeIn*(3-2*fadeIn);
    const sequence=introSelection??Math.min(Math.floor((p-.025)/.435*(introCount+1)),introCount+1),multi=p>roleStart;
    if(multi&&started===null)started=now;if(!multi)started=null;
    const progress=multi?clamp((p-roleStart)/(1-roleStart)):0;
    const mobile=innerWidth<=600,compact=evenIntro&&innerWidth<(selectionDock?860:1100);
    const dockAngle=compact?Math.PI/2:0;
    const targetRoleRotation=roleSelection!==null&&(compact||selectionDock)?dockAngle-angles[roleSelection]:0;
    const roleStep=selectionDock?roleMotion(targetRoleRotation,now,reduced.matches):null;
    if(roleStep){roleRotation=roleStep.angle;if(roleStep.settled||shownRole===null)shownRole=roleSelection;}
    else if(!freezeRotation)roleRotation=reduced.matches?targetRoleRotation:roleRotation+wrap(targetRoleRotation-roleRotation)*.12;
    const rotation=roleSelection!==null?roleRotation:multi?progress*(mobile?Math.PI*3/4:1.55)+(reduced.matches?0:(now-started)/1000*.045):0;
    const linkedProgress=clamp((progress-.06)/.9);
    const positions=dotsData.map(([x,y],i)=>({x:Math.hypot(x,y)*Math.cos(angles[i]+rotation),y:Math.hypot(x,y)*Math.sin(angles[i]+rotation)}));
    let introStep=null;
    if(evenIntro){
      const exit=fadeOut;
      const introRadius=150;
      ring.style.scale='1';
      scene.style.setProperty('--intro-layout-weight',String(1-roleBlend));
      const ease=t=>t*t*(3-2*t);
      const targetRotation=compact||selectionDock?dockAngle+Math.PI/2-Math.max(0,Math.min(introCount-1,sequence))*Math.PI*2/introCount:0;
      // Follow the shortest arc, including the last-to-first autoplay wrap.
      introStep=selectionDock?introMotion(targetRotation,now,reduced.matches):null;
      if(introStep){introRotation=introStep.angle;if(introStep.settled||shownIntro===null)shownIntro=sequence;}
      else if(!freezeRotation)introRotation=reduced.matches?targetRotation:introRotation+wrap(targetRotation-introRotation)*.12;
      scene.querySelectorAll('[data-runtime-node]').forEach((dot,index)=>{
        const a=-Math.PI/2+index*Math.PI*2/introCount+introRotation+(reduced.matches?0:ease(exit)*.5);
        dot.style.setProperty('--ox',`${introRadius*Math.cos(a)}px`);
        dot.style.setProperty('--oy',`${introRadius*Math.sin(a)}px`);
        const selected=sequence===index;
        setScale(dot,selected?(introSelection!==null?1.45:1.17):1);
        dot.style.opacity=String((introSelection!==null||sequence>=index)?(1-ease(exit))*(sequence<introCount&&!selected?(introSelection!==null?.55:.35):1):0);
      });
      scene.dataset.roleOpacity=String(roleMix);
    }
    let receiving=-1,desktopAsk=-1;
    if(multi&&linkedProgress>.02){
      const angle=angles[2]+linkedProgress*Math.PI*2;
      angles.forEach((a,i)=>{const distance=Math.abs(wrap(a-angle));if(distance<.15)receiving=i;if(desktopAsk===-1&&distance<=.68&&askDots.includes(i))desktopAsk=askDots.indexOf(i);});
    }
    const lowest=positions.reduce((best,pos,i)=>pos.y>positions[best].y?i:best,0);
    if(bottom===-1||positions[lowest].y>positions[bottom].y+6)bottom=lowest;
    if(multi&&initialOrder===-1)initialOrder=order[bottom];if(!multi)initialOrder=-1;
    const turn=initialOrder===-1?-1:(initialOrder-order[bottom]+8)%8;
    const mobileAsk=multi&&turn>=0&&turn<4?turn:-1;
    const cardSelection=selectionDock?shownIntro:sequence;
    const active=!multi&&(introSelection===null||p<.46)&&cardSelection>=0&&cardSelection<introCount?cardSelection:-1;
    headings.forEach((el,i)=>{
      switchCopy(el,i===Number(evenIntro?roleBlend>=.5:multi),16);
      if(evenIntro){
        const weight=i===0?introMix:roleMix;
        el.style.opacity=String(weight);el.style.translate=`0 ${(1-weight)*16}px`;
      }
    });
    opacity(glow,!multi);opacity(ring,p>.01);
    if(evenIntro)glow.style.opacity=String(introMix);
    ring.classList.toggle('border-v2-line',multi);ring.dataset.linked=String(multi&&linkedProgress>.99);
    dots.forEach((el,i)=>{
      const revealed=multi||(evenIntro?p>.46:(introCount===7||dotsData[i][2]<introCount)&&sequence>=dotsData[i][2]),selected=active===dotsData[i][2],dim=active!==-1&&!selected;
      const lifted=multi&&i===(roleSelection??((mobile||compact)?(mobileAsk===-1?-1:bottom):(evenIntro&&desktopAsk!==-1?askDots[desktopAsk]:receiving)));
      el.style.setProperty('--ox',`${positions[i].x.toFixed(2)}px`);el.style.setProperty('--oy',`${positions[i].y.toFixed(2)}px`);
      setScale(el,revealed?lifted?1.62:multi?1.35:selected?1.17:1:.2);
      // Dim the portrait without making the orbit behind it visible.
      const opaquePortrait=section.classList.contains('ma-agent-chapter')&&evenIntro;
      el.style.opacity=evenIntro?String(Number(scene.dataset.roleOpacity)*(opaquePortrait?1:(roleSelection!==null&&multi&&i!==roleSelection?.55:1))):String(revealed?dim?.35:1:0);
      if(opaquePortrait)el.style.filter=roleSelection!==null&&multi&&i!==roleSelection?'brightness(.55)':'none';el.dataset.lifted=String(selected||lifted);el.style.zIndex=selected?'2':'';
      [...el.children].forEach((child,j)=>{const on=j===(evenIntro?1:Number(multi));opacity(child,on);child.classList.toggle('scale-100',on);child.classList.toggle('scale-[0.4]',!on);});
    });
    [...center.children].forEach((el,i)=>{
      const on=i===Number(multi);opacity(el,on);
      if(evenIntro){
        el.style.opacity=String(i===0?introMix:roleMix);
        el.style.scale=String(i===0?1-.4*roleMix:.5+.12*roleMix);
      }
      for(const c of ['scale-100','scale-[0.6]','scale-[0.62]','scale-[0.5]'])el.classList.remove(c);
      el.classList.add(i===0?(multi?'scale-[0.6]':'scale-100'):(multi?'scale-[0.62]':'scale-[0.5]'));
    });
    cards.forEach((el,i)=>{
      const on=i===active,left=el.classList.contains('right-[calc(100%+34px)]');opacity(el,on);
      el.classList.toggle('translate-x-0',on);el.classList.toggle(left?'translate-x-[14px]':'translate-x-[-14px]',!on);
      el.classList.toggle('max-[600px]:translate-y-0',on);el.classList.toggle('max-[600px]:translate-y-[18px]',!on);
    });
    const cardRole=selectionDock?shownRole:roleSelection;
    const activeAsk=cardRole!==null?(multi?cardRole%asks.length:-1):(mobile||compact)?mobileAsk:desktopAsk;
    asks.forEach((el,i)=>{opacity(el,i===activeAsk);el.inert=i!==activeAsk;el.setAttribute('aria-hidden',String(i!==activeAsk));});
    if(activeAsk!==-1){
      const el=asks[activeAsk];
      if(evenIntro){
        const role=dots[cardRole??((mobile||compact)?bottom:askDots[activeAsk])];
        el.children[0].style.backgroundImage=role.children[1].style.backgroundImage;
        el.children[1].textContent=role.dataset.roleLabel;
        el.children[2].children[1].src=role.dataset.runtimeIcon;
        el.children[2].children[2].textContent=role.dataset.runtimeName;
        if(el.children[3])el.children[3].textContent=role.dataset.roleTask;
      }
      const halfWidth=el.offsetWidth/2,halfHeight=el.offsetHeight/2;
      if(activeAsk!==askIndex){askIndex=activeAsk;radius=0;}
      const angle=angles[askDots[activeAsk]]+rotation,target=safeRadius(angle,halfWidth,halfHeight,positions,evenIntro?56:43,evenIntro?480:320);
      radius=radius?radius+(target-radius)*.16:target;
      if(evenIntro&&(mobile||compact)){
        // Match runtime cards: one centered slot below the entire orbit, including
        // hovered avatars near the top or sides while rotation is paused.
        const cardScale=mobile?.7:.8;
        const orbitBottom=Math.max(...dotsData.map(([x,y])=>Math.hypot(x,y)));
        el.style.transform=`translate(-50%, -50%) translate(0px, ${orbitBottom+64+halfHeight/cardScale}px) scale(${1/cardScale})`;
      }
      else if(mobile||compact){const cardScale=mobile?.7:compact?.8:1;const limit=230-halfWidth/cardScale-6;el.style.transform=`translate(-50%, -50%) translate(${Math.max(-limit,Math.min(limit,positions[roleSelection??bottom].x)).toFixed(2)}px, ${(positions[roleSelection??bottom].y+(evenIntro?64:42)+halfHeight/cardScale).toFixed(2)}px) scale(${1/cardScale})`;}
      else if(evenIntro){
        // Keep role bubbles beside the orbit and below the heading, never above it.
        const pos=positions[roleSelection??askDots[activeAsk]],side=pos.x<0?-1:1;
        const x=side*(Math.max(205,Math.abs(pos.x)+64)+halfWidth);
        const y=Math.max(-120+halfHeight,pos.y);
        el.style.transform=`translate(-50%, -50%) translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
      }
      else el.style.transform=`translate(-50%, -50%) translate(${(radius*Math.cos(angle)).toFixed(2)}px, ${(radius*Math.sin(angle)).toFixed(2)}px)`;
    }
    return {settled:multi?(roleStep?.settled??true):(introStep?.settled??true),role:cardRole};
  };
}
