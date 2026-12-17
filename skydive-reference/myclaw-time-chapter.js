import { createCloudDesktop } from './myclaw-cloud-desktop.js?v=home-v4-20261012';
import { namedAvatar } from './myclaw-avatar-library.js?v=home-v4-20261012';
import { createHardwareScene } from './myclaw-hardware.js?v=wink-v20261116';
const el=(tag,cls,text)=>{const node=document.createElement(tag);node.className=cls;if(text)node.textContent=text;return node;};
export function mountTimeChapter(root,source,reduced){
  const copy=JSON.parse(new URLSearchParams(location.hash.slice(1)).get('timeChapter')||new URLSearchParams(location.search).get('timeChapter')||'null');
  const anchor=root.querySelector('#any-model');
  if(!copy||!anchor||!source)return ()=>{};
  const sheet=el('link','');sheet.rel='stylesheet';sheet.href='/skydive-reference/myclaw-time-chapter.css?v=home-v4-20261012';document.head.append(sheet);
  const section=el('section','mm-chapter mt-chapter');section.id='anytime';
  const stage=el('div','mm-stage home-measure'),heading=el('div','mm-heading');
  const visual=el('div','mt-visual');
  const desktop=createCloudDesktop(copy);visual.append(desktop.node);
  const computerAct=el('div','mt-act mt-computer-act');computerAct.append(heading,visual);
  const nightAct=el('div','mt-act mt-night-act');
  const nightHeading=el('div','mm-heading');
  nightHeading.append(el('span','mm-label ma-chapter-pill',copy.label),el('h2','',copy.title),el('p','',copy.description));
  heading.append(el('span','mm-label ma-chapter-pill',copy.label),el('h2','',copy.computerTitle),el('p','',copy.computerDescription));
  nightHeading.querySelector('h2').id='anytime-title';heading.querySelector('h2').id='cloud-computer-title';
  section.setAttribute('aria-labelledby','anytime-title');
  const computerSection=el('section','mm-chapter mt-chapter');computerSection.id='cloud-computer';
  computerSection.setAttribute('aria-labelledby','cloud-computer-title');
  const computerStage=el('div','mm-stage home-measure');
  const phoneSource=root.querySelector('[aria-label="Phone lock screen"]');
  const phone=phoneSource.parentElement.cloneNode(true);phone.classList.add('mt-phone');
  const statusIcons=phone.children[1].querySelector('svg').cloneNode(true);
  phone.children[1].remove();
  const lockscreen=phone.firstElementChild;lockscreen.className='mt-lockscreen';lockscreen.removeAttribute('role');lockscreen.removeAttribute('aria-label');
  const status=el('div','mt-lock-status');status.append(el('span','',copy.lockTime),statusIcons);
  const lockDate=el('div','mt-lock-date',copy.lockDate),lockTime=el('div','mt-lock-time',copy.lockTime);
  lockscreen.replaceChildren(el('div','mt-wallpaper'),status,lockDate,lockTime);

  const notifications=[...phone.children[1].children];
  notifications.forEach((notification,i)=>{
    if(i>=copy.notifications.length){notification.remove();return;}
    const item=copy.notifications[copy.notifications.length-1-i];
    const text=notification.firstElementChild.children[1];
    text.children[0].children[0].textContent=item.name+' · '+item.role;
    text.children[0].children[1].textContent=item.time;
    text.children[1].textContent=item.title;text.children[2].textContent=item.detail;
    const avatar=notification.querySelector('img');avatar.src=namedAvatar(item.name);avatar.removeAttribute('srcset');avatar.className='mt-notification-avatar';
  });
  nightAct.append(nightHeading,phone);stage.append(nightAct);section.append(stage);
  computerStage.append(computerAct);computerSection.append(computerStage);anchor.after(section,computerSection);
  const hardware = createHardwareScene(copy.hardware, copy.label, copy.desktopScene);
  if (hardware) {
    const hardwareSheet = el('link', '');
    hardwareSheet.rel = 'stylesheet';hardwareSheet.href = '/skydive-reference/myclaw-hardware.css?v=home-v4-20261012';
    document.head.append(hardwareSheet);computerSection.after(hardware);
  }
  if(computerSection.nextElementSibling){computerSection.nextElementSibling.classList.remove('mm-following');computerSection.nextElementSibling.style.marginTop='0';}
  const scenes=[{section,elapsed:0,paused:false},{section:computerSection,elapsed:0,paused:false}];
  let lastFrame=performance.now();
  [phone].forEach((node,index)=>{
    node.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')scenes[index].paused=true;});
    node.addEventListener('pointerleave',()=>{scenes[index].paused=false;});
  });
  return ()=>{
    // Keep source-sized artwork whenever the complete 662px composition fits.
    visual.style.zoom='';
    // Let tall stages scroll fully into view before holding for half a viewport.
    [[section,stage],[computerSection,computerStage]].forEach(([block,panel])=>{
      block.style.height=`${panel.offsetHeight+(reduced.matches?0:innerHeight*.5)}px`;
      panel.style.setProperty('--mt-sticky-top',`${Math.min(0,innerHeight-panel.offsetHeight)}px`);
    });
    const now=performance.now(),delta=Math.min(100,now-lastFrame);lastFrame=now;
    scenes.forEach(scene=>{
      const rect=scene.section.getBoundingClientRect();
      const visible=rect.top<innerHeight*.65&&rect.bottom>innerHeight*.35;
      if(visible&&!document.hidden&&!scene.paused&&!reduced.matches)scene.elapsed+=delta;
    });
    const notificationInterval=600;
    const notificationCycle=Math.max(0,Math.min(notifications.length,copy.notifications.length)-1)*notificationInterval+2000;
    const notificationTime=scenes[0].elapsed%notificationCycle;
    desktop.update(scenes[1].elapsed,reduced.matches);
    const total=Math.min(notifications.length,copy.notifications.length);
    const count=reduced.matches?total:Math.min(total,Math.floor(notificationTime/notificationInterval)+1);
    notifications.slice(0,total).forEach((notification,i)=>{
      const order=total-1-i,on=order<count;
      notification.style.opacity=on?'1':'0';
      const offset=notifications.slice(total-count,i).reduce((sum,node)=>sum+node.firstElementChild.offsetHeight+phone.clientWidth/648*12,0);
      notification.style.transform=on?`translateY(${offset}px) scale(1)`:'translateY(calc(-12 * var(--u))) scale(.98)';
      notification.setAttribute('aria-hidden',String(!on));
    });
  };
}
