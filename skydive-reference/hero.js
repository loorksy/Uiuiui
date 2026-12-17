import { mountMobileHero } from './myclaw-mobile-hero.js?v=20261015';
import { diversifyHeroAvatars, heroVisibleCount } from './myclaw-avatar-library.js?v=home-v4-20261012';
import { mountPortraitFlips } from './myclaw-portraits.js?v=home-v4-20261012';
export const overviewHandoff={exitStart:.62,exitEnd:.74,entryEnd:.88};
// Source-measured hero geometry and timings; no upstream application runtime.
const clamp = x => Math.min(1, Math.max(0, x));
const smooth = x => x*x*(3-2*x);
const smoother = x => x*x*x*(x*(x*6-15)+10);
const random = x => {const n=Math.sin(x*127.1+311.7)*43758.5453;return n-Math.floor(n);};
export async function animateHero(section, scroller, reduced, initialLayouts) {
  const layouts = initialLayouts ?? await fetch('/skydive-reference/hero-layout.json').then(r=>r.json());
  const stage=section.firstElementChild;
  const allCards=[...stage.firstElementChild.children];
  const lowerArc=new URLSearchParams(location.search).get('brand')==='myclaw';
  diversifyHeroAvatars(allCards);
  if(!reduced.matches)allCards.forEach(el=>el.style.opacity='0');
  const headline=section.querySelector('h1').parentElement;
  const copy=stage.querySelector('p');
  let copyWidth=copy.offsetWidth,copyHeight=copy.offsetHeight;
  const copyObserver=new ResizeObserver(([entry])=>{copyWidth=entry.contentRect.width;copyHeight=entry.contentRect.height;});
  copyObserver.observe(copy);
  const letters=[...copy.querySelectorAll('[data-ch]')];
  const footers=[stage.children[2],stage.children[3]];
  const chat=headline.lastElementChild;
  if(reduced.matches) {
    section.style.height='auto';stage.style.position='relative';
    const staticCopy=document.createElement('div');
    staticCopy.className='flex justify-center bg-marketing-ground px-[24px] py-[120px]';
    copy.className='max-w-[829px] text-center max-[820px]:max-w-[72%] font-display text-[clamp(24px,4.45vmin,40px)] leading-[1.3] font-medium tracking-[-0.01em] text-marketing-ink max-[820px]:text-[22px] max-[820px]:leading-[1.4]';
    copy.textContent=copy.querySelector('.sr-only').textContent;
    copy.removeAttribute('style');staticCopy.append(copy);section.append(staticCopy);
    headline.style.opacity='1';[...footers,chat].forEach(el=>el.style.opacity='1');
  }
  // Portraits are decorative CSS backgrounds. Never gate the whole page on
  // their network requests: a stalled image must not hide the title and CTA.
  const updatePortraitFlips=mountPortraitFlips(allCards,reduced);
  const mobileHero=lowerArc?mountMobileHero(allCards,headline,reduced):null;
  const hover=allCards.map(()=>1);
  let pointer=[-10000,-10000],raf=0,started=performance.now(),intro=!reduced.matches;
  let width=0,height=0,scatter=[],radius=0,horizontalScale=1,size=0,cards=allCards,arcTop=0,arcHalfWidth=0;
  const headingAnimation = reduced.matches ? null : headline.animate([
    {opacity:0,transform:'translateY(26px)',filter:'blur(10px)'},
    {opacity:1,transform:'translateY(0)',filter:'blur(0)'}
  ],{duration:lowerArc?420:1650,delay:lowerArc?0:300,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
  const animations=headingAnimation?[headingAnimation]:[];
  if(intro) [...footers,chat].forEach(el=>el.style.opacity=lowerArc?'1':'0');
  function finishIntro(animate) {
    intro=false;headingAnimation?.cancel();
    headline.style.opacity='1';headline.style.transform='none';headline.style.filter='none';
    for(const el of [...footers,chat]) {
      if(animate&&!lowerArc) animations.push(el.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:620,easing:'cubic-bezier(.22,1,.36,1)'}));
      el.style.opacity='1';el.style.transform='none';
    }
  }
  function measure() {
    width=stage.clientWidth;height=stage.clientHeight;
    mobileHero?.sync(width);
    const mobile=Math.min(width,height)<560||width<640;
    const count=width<1280||mobile?14:16;
    cards=allCards.slice(0,count);allCards.forEach((el,i)=>el.hidden=i>=count);
    const cardSize=r=>Math.max(44,Math.min(mobile?66:82,r*.27));
    const gutter=width>=1280?64:width>=600?24:16;
    const fit=r=>(width/2-gutter-cardSize(r)*.83/2)/1.045;
    radius=Math.min(mobile?fit(fit(width/2)):Math.min(width,height)*.345,Math.max(height/2-120,150));
    size=cardSize(radius);
    const narrowHero=lowerArc&&width<640;
    if(lowerArc){
      // Keep a stable top gap per device size; taller screens reveal more content.
      const frame=headline.parentElement;
      frame.style.top=narrowHero?'112px':height<560?'144px':'200px';
      frame.style.translate='-50% 0';
      headline.style.position='relative';
      headline.style.top='0px';
    }
    const cta=headline.querySelector('a');
    const contentBottom=lowerArc
      ? headline.parentElement.offsetTop+headline.offsetHeight
      : (cta?.getBoundingClientRect().bottom||height*.54)-stage.getBoundingClientRect().top;
    arcTop=lowerArc?contentBottom+size*.45+(narrowHero?24:32):Math.max(height*.60-(mobile?12:25),contentBottom+size*.45+8);
    // Let the product demo follow the cast instead of the empty viewport tail.
    if(lowerArc){
      const arcCount=heroVisibleCount(width,height);
      arcHalfWidth=Math.min(width*(mobile?(arcCount===4?.36:.41):arcCount>8?.4:.37),mobile?480:arcCount>8?576:432);
      // Keep captions inside their arc slot, including room between neighbors.
      stage.style.setProperty('--ma-portrait-caption-width',`${Math.min(96,arcHalfWidth*2/(arcCount-1)-16,width-arcHalfWidth*2-16)}px`);
      const arcDepth=Math.max(0,Math.min(mobile?66:108,height-100-size/2-arcTop));
      const castBottom=width<768?contentBottom:Math.max(...cards.slice(0,arcCount).map((card,index)=>{
        const across=index/(arcCount-1)*2-1;
        const caption=card.querySelector('.ma-portrait-identity');
        const captionGap=caption?parseFloat(getComputedStyle(caption).marginTop):0;
        return arcTop+(1-across*across)*arcDepth+size*.85/2+captionGap+(caption?.offsetHeight||0);
      }));
      scroller.style.setProperty('--ma-hero-demo-overlap',`${Math.max(0,height-castBottom-(width<640?32:44))}px`);
      const channelFooter=footers[1];
      if(width<=820){
        channelFooter.style.top=`${castBottom+32}px`;
        channelFooter.style.bottom='auto';
      }else{
        channelFooter.style.removeProperty('top');
        channelFooter.style.removeProperty('bottom');
      }
    }
    // Give the wider MyClaw subtitle room without changing portrait sizes or vertical spacing.
    const subtitle=section.querySelector(".myclaw-hero-subtitle");
    horizontalScale=subtitle && width>=800 && height>=560
      ? Math.max(1,Math.min(fit(radius),subtitle.offsetWidth/2+size*.6+32)/radius) : 1;
    scatter=cards.map((_,i)=>{
      const v=(mobile?layouts.narrow:layouts.wide)[i],r=random(i+100);
      const s=Math.round(v.ns*(mobile?height:Math.min(height,width/1.6)));
      return {x:v.nx*width,y:Math.max((mobile?56:100)+s/2,v.ny*height),size:s,opacity:v.opacity,start:.03+.3*r,bob:r*Math.PI*2};
    });
    if(reduced.matches)tick(performance.now());
  }
  function tick(now) {
    raf=0;
    if(!reduced.matches)raf=requestAnimationFrame(tick);
    if(document.hidden)return;
    const y=section.getBoundingClientRect().top;
    if(y+section.offsetHeight<0)return;
    const flow=section.dataset.sceneFlow==='true';
    const p=flow?0:clamp(-y/Math.max(1,section.offsetHeight-height));
    const seconds=(now-started)/1000;
    updatePortraitFlips(seconds,p,intro);
    const mobile=Math.min(width,height)<560||width<640;
    const overview=!!copy.dataset.myclawOverview;
    const timing=overview?{melt:.28,enter:.30,enterSpan:.12,write:.3,writeSpan:.22,exit:overviewHandoff.exitStart,exitSpan:overviewHandoff.exitEnd-overviewHandoff.exitStart}:mobile?{melt:.28,enter:.26,enterSpan:.08,write:.29,writeSpan:.26,exit:.57,exitSpan:.09}:{melt:.4,enter:.26,enterSpan:.12,write:.26,writeSpan:.26,exit:.56,exitSpan:.1};
    const enter=smooth(clamp((p-timing.enter)/timing.enterSpan));
    const exit=smooth(clamp((p-timing.exit)/timing.exitSpan));
    const visible=enter*(1-exit);
    if(intro&&p>.001)finishIntro(false);
    let entering=false,closest=null,closestDistance=88;
    cards.forEach((el,i)=>{
      if(mobileHero?.contains(el))return;
      if(lowerArc&&width<768){el.style.opacity="0";el.style.pointerEvents="none";return;}
      const angle=i/cards.length*Math.PI*2-Math.PI/2+(reduced.matches?0:seconds*.085);
      const r=radius*(reduced.matches?1:1+.035*Math.sin(seconds*1.35)+.01*Math.sin(seconds*.45));
      let x=width/2+Math.cos(angle)*r*horizontalScale,cy=height/2+Math.sin(angle)*r,s=size,opacity=1;
      const arcCount=heroVisibleCount(width,height);
      if(lowerArc){
        const across=(i%arcCount)/Math.max(1,arcCount-1)*2-1;
        x=width/2+across*arcHalfWidth;
        cy=arcTop+(1-across*across)*Math.max(0,Math.min(mobile?66:108,height-100-size/2-arcTop));
      }
      if(intro) {
        const progress=lowerArc?clamp((now-started-80-i*24)/480):clamp((now-started-1150-i*44)/950);
        entering ||= progress<1;
        const bounce=1+2.1*(progress-1)**3+1.1*(progress-1)**2;
        const a=angle-.55*(1-bounce),rr=r*(.86+.14*bounce);
        if(lowerArc)cy+=24*(1-bounce);
        else{x=width/2+Math.cos(a)*rr*horizontalScale;cy=height/2+Math.sin(a)*rr;}
        s=size*(.55+.45*bounce);opacity=Math.min(1,progress*2.5);
      } else if(p>.001&&!reduced.matches) {
        const target=overview && width<=1050 ? {...scatter[i],size:Math.min(scatter[i].size,width<=600?32:46)} : scatter[i],start=target.start*.35;
        const melt=smooth(clamp((Math.min(1,p/timing.melt)-start)/(1-start)));
        // Let the background recede over the whole focus phase instead of
        // accelerating portraits out of frame in a short scroll interval.
        const fly=smoother(clamp((p-(overview?.40:.42))/(overview?.22:.3)));
        const expansion=overview?1+.38*fly:(1+2.6*fly*fly)*(.92+.08*fly);
        let dx=target.x-width/2,dy=target.y-height/2;
        if(overview) {
          // Follow the title shoulders and the fanned cards' lower edge,
          // rather than projecting the whole scene onto one large rectangle.
          const upper=[0,3,4,2,1], lower=[13,7,12,15,9,11,8,14,10].filter(index=>index<cards.length);
          const upperIndex=upper.indexOf(i),lowerIndex=lower.indexOf(i);
          if(width<=1050) {
            // Keep compact layouts framed above/below, never behind the grid.
            const topCount=Math.ceil(cards.length/2);
            const rowIndex=i<topCount?i:i-topCount;
            const rowCount=i<topCount?topCount:cards.length-topCount;
            const across=rowIndex/Math.max(1,rowCount-1)-.5;
            dx=across*copyWidth*.9;
            dy=(i<topCount?-1:1)*(copyHeight/2+target.size*.75+18+Math.abs(across)*12);
          } else if(upperIndex>=0) {
            const shoulder=upperIndex===0||upperIndex===4;
            dx=(upperIndex-2)*copyWidth*.205;
            dy=-copyHeight/2+(shoulder?62:-target.size/2-12);
          } else if(lowerIndex>=0) {
            const across=lowerIndex/Math.max(1,lower.length-1)-.5;
            dx=across*copyWidth*.9;
            dy=copyHeight/2-30+Math.abs(across)*65+target.size/2+12;
          } else {
            dx=(i===6?-1:1)*(copyWidth/2+target.size/2+10);
            dy=24;
          }
        }
        const tx=width/2+dx*expansion;
        const rawTy=height/2+dy*expansion;
        const ty=overview && width<=1050 && dy<0 ? Math.max(100+target.size*.6,rawTy) : rawTy;
        x+=(tx-x)*melt;cy+=(ty-cy)*melt+Math.sin(seconds*.6+target.bob)*4*melt*(1-fly);
        s=Math.max(18,size+(target.size*(1+fly*(overview?.12:1.2))-size)*melt);
        // Preserve source depth opacity independently of the overview exit.
        const depthMelt=overview?smooth(clamp((Math.min(1,p/(mobile?.28:.4))-start)/(1-start))):melt;
        opacity=(1+(target.opacity-1)*depthMelt)*(overview?1-fly:1);
        if(mobile&&!overview&&visible>0)opacity*=1-.72*clamp(1-Math.hypot((x-width/2)/190,(cy-height/2)/175))*visible;
      }
      // Keep the opening sparse; restore the existing full cast for the overview transition.
      if(lowerArc&&i>=arcCount)opacity*=smooth(clamp(p/.18));
      const distance=Math.hypot(pointer[0]-x,pointer[1]-cy);
      const focused=lowerArc&&p<.015&&el.dataset.detailActive==='true';
      // Stack direct focus on the distance-based wave without changing its falloff.
      const proximity=distance<640?1+.2*smooth(1-distance/640):1;
      const target=reduced.matches?1:proximity*(focused?1.10:1);
      hover[i]+=(target-hover[i])*.14;
      el.style.setProperty('--hs',String(hover[i]));
      el.dataset.hovered='false';if(opacity>0&&distance<closestDistance){closest=el;closestDistance=distance;}
      el.style.setProperty('--s',`${s}px`);el.style.opacity=String(opacity);
      el.style.transform=`translate(${x}px, ${cy-(lowerArc?50*Math.min(.1,hover[i]-1):0)}px) translate(-50%, -50%) scale(var(--hs, 1))`;
    });
    if(closest&&!reduced.matches)closest.dataset.hovered='true';
    if(reduced.matches)return;
    if(intro){if(!entering)finishIntro(true);return;}
    if(flow)return;
    const fade=reduced.matches?0:Math.min(1,p/.18);
    headline.style.opacity=String(1-fade);headline.style.transform=`translateY(${-fade*36}px) scale(${1-fade*.04})`;
    footers.forEach(el=>el.style.opacity=String(1-fade));
    copy.style.opacity=String(visible);copy.style.transform=`translate(-50%, -50%) translateY(${(1-enter)*34-exit*(overview?20:44)}px)`;
    if(copy.dataset.myclawOverview) { copy.inert=visible<.1; copy.style.setProperty('--fan', String(smooth(clamp((p-.31)/.17)))); }
    const written=Math.round(clamp((p-timing.write)/timing.writeSpan)*letters.length);
    if(!copy.dataset.myclawOverview) letters.forEach((el,i)=>el.dataset.on=String(i<written));
  }
  const move=e=>{const rect=stage.getBoundingClientRect();pointer=[e.clientX-rect.left,e.clientY-rect.top];};
  const leave=()=>{pointer=[-10000,-10000];};
  let touchTimer=0;
  const touch=e=>{if(e.touches[0]){move(e.touches[0]);clearTimeout(touchTimer);touchTimer=setTimeout(leave,900);}};
  const headlineObserver=new ResizeObserver(measure);
  headlineObserver.observe(headline);
  measure();window.addEventListener('resize',measure);window.addEventListener('mousemove',move);window.addEventListener('mouseleave',leave);window.addEventListener('touchstart',touch,{passive:true});window.addEventListener('touchmove',touch,{passive:true});
  if(!reduced.matches)raf=requestAnimationFrame(tick);
  const motionChange=()=>{cancelAnimationFrame(raf);raf=0;measure();if(!reduced.matches)raf=requestAnimationFrame(tick);};
  reduced.addEventListener('change',motionChange);
  return ()=>{mobileHero?.destroy();reduced.removeEventListener('change',motionChange);scroller.style.removeProperty('--ma-hero-demo-overlap');headlineObserver.disconnect();copyObserver.disconnect();cancelAnimationFrame(raf);animations.forEach(a=>a.cancel());window.removeEventListener('resize',measure);window.removeEventListener('mousemove',move);window.removeEventListener('mouseleave',leave);window.removeEventListener('touchstart',touch);window.removeEventListener('touchmove',touch);clearTimeout(touchTimer);};
}
