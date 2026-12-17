const el=(tag,cls,text)=>{const n=document.createElement(tag);n.className=cls;if(text)n.textContent=text;return n;};
function recurringPreview(v){
  const a=v.artifact,work=el('div',`mk-recurring mk-recurring-${a.type}`);
  const head=el('header','mk-work-head');head.append(el('small','',a.eyebrow),el('h3','',a.heading),el('p','',a.subheading));work.append(head);
  if(a.type==='invoice'){
    const body=el('div','mk-invoice-layout'),folder=el('div','mk-invoice-folder');
    const heading=el('div','mk-folder-heading');heading.append(el('span','',a.folder),el('small','',a.count));folder.append(heading,el('small','mk-filed-label',a.filed));
    a.rows.forEach(([name,number,amount],i)=>{const row=el('div',`mk-invoice-file mk-invoice-file-${i}`),info=el('div','');info.append(el('strong','',name),el('small','',number));row.append(el('span','mk-file-icon','↳'),info,el('b','',amount));folder.append(row);});
    const paper=el('div','mk-invoice-paper');paper.append(el('small','mk-vendor',a.vendor),el('strong','mk-invoice-title',a.paperTitle),el('small','',a.number),el('p','mk-bill-to',a.billTo));
    const line=el('div','mk-invoice-line');line.append(el('span','',a.line),el('span','',a.total));
    const total=el('div','mk-invoice-total');total.append(el('small','',a.totalLabel),el('strong','',a.total));paper.append(line,total,el('span','mk-file-stamp',a.stamp));const details=el('details','mk-invoice-details');const desktop=matchMedia('(min-width:601px)');details.open=desktop.matches;desktop.addEventListener('change',()=>{details.open=desktop.matches;});details.append(el('summary','',a.paperTitle),paper);body.append(folder,details);work.append(body);
  }else{
    const body=el('div','mk-daily-layout'),main=el('div','mk-daily-main');main.append(el('small','mk-sales-label',a.revenueLabel),el('strong','mk-daily-revenue',a.revenue),el('span','mk-daily-change',a.change));
    const chart=el('div','mk-daily-chart');chart.setAttribute('role','img');chart.setAttribute('aria-label',a.chartLabel);a.values.forEach((value,i)=>{const col=el('div','mk-daily-column'),bar=el('i','');bar.style.setProperty('--bar-height',`${value}%`);col.append(bar,el('span','',a.days[i]));chart.append(col);});main.append(chart);
    const aside=el('aside','mk-daily-aside');a.stats.forEach(([value,label,change])=>{const stat=el('div','mk-daily-stat');stat.append(el('small','',label),el('strong','',value),el('span','',change));aside.append(stat);});
    const note=el('div','mk-daily-note');note.append(el('strong','',a.noteTitle),el('p','',a.note));aside.append(note);body.append(main,aside);work.append(body);
  }
  const footer=el('footer','mk-work-footer');footer.append(el('span','mk-work-live',a.foot),el('span','',a.type==='invoice'?a.note:a.delivery));
  const cadence=el('div','mk-work-cadence');cadence.append(el('span','',v.cadence),el('span','',v.nextRun));work.append(footer,cadence);return work;
}
function documentPreview(item,index){
  // Artwork styles follow the preview type, independently of navigation order.
  index=({website:0,report:1,growth:2,campaign:3,video:4})[item.kind]??index;
  const page=el('article',`mk-document mk-artifact mk-artifact-${item.kind==='recurring'?'recurring':index}`), v=item.visual;
  if(item.kind==='recurring'){
    page.classList.add('mk-recurring-artifact');page.append(recurringPreview(v));
  }else if(index===0){
    const site=el('div','mk-web-preview');
    const nav=el('div','mk-web-nav');nav.append(el('strong','',v.brand),el('span','',v.nav));
    const hero=el('div','mk-web-hero');hero.append(el('small','',v.eyebrow),el('h3','',v.title),el('span','mk-web-button',v.cta),el('div','mk-architecture'));
    const products=el('div','mk-products');v.products.forEach((product,i)=>{const card=el('div',`mk-product mk-product-${i}`),caption=el('div','mk-product-caption');caption.append(el('span','',product.name),el('span','mk-product-price',product.price));card.append(el('div','mk-object'),caption);products.append(card);});
    const lifestyle=el('div','mk-web-lifestyle');
    site.append(nav,hero,products,lifestyle);page.append(site);
  }else if(index===1){
    const report=el('div','mk-intelligence');
    const masthead=el('div','mk-report-masthead');masthead.append(el('strong','',v.publication),el('span','',v.edition));report.append(masthead);
    const columns=el('div','mk-report-columns'),story=el('div','mk-report-story');story.append(el('h3','',v.headline),el('p','',v.conclusion));
    const takeaway=el('div','mk-report-takeaway');takeaway.append(el('span','',v.takeawayLabel),el('strong','',v.takeaway));story.append(takeaway);
    const evidence=el('div','mk-report-evidence');evidence.append(el('small','',v.metricLabel),el('strong','mk-market-size',v.marketSize),el('span','mk-market-change',v.marketChange));
    const bars=el('div','mk-market-bars');v.segments.forEach(([label,value],i)=>{const row=el('div','mk-market-row');row.append(el('span','',label));const track=el('div','mk-market-track'),fill=el('i','');fill.style.width=`${[89,65,38][i]}%`;track.append(fill);row.append(track,el('b','',value));bars.append(row);});evidence.append(bars,el('p','mk-market-note',v.note));columns.append(story,evidence);report.append(columns,el('div','mk-report-footnote',v.footnote));page.append(report);
  }else if(index===2){
    const dashboard=el('div','mk-growth-board');const head=el('div','mk-growth-head');head.append(el('strong','',v.title),el('span','',v.period));dashboard.append(head);
    const hero=el('div','mk-growth-hero'),metric=el('div','mk-growth-metric');metric.append(el('small','',v.stats[0][0]),el('strong','',v.stats[0][1]),el('span','',v.stats[0][2]));
    const chart=el('div','mk-revenue-plot');chart.setAttribute('aria-label',v.chartLabel);
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 280 100');svg.setAttribute('aria-hidden','true');
    const line=document.createElementNS(svg.namespaceURI,'path');line.setAttribute('d','M0 84 C15 84 15 70 32 72 S52 87 68 61 S92 72 110 49 S140 63 156 37 S182 48 202 25 S233 31 248 12 S268 15 280 4');line.setAttribute('class','mk-revenue-line');svg.append(line);chart.append(svg,el('span','mk-plot-label',v.chartPeriod));hero.append(metric,chart);dashboard.append(hero);
    const metrics=el('div','mk-growth-secondary');v.stats.slice(1).forEach(([label,value,change])=>{const stat=el('div','');stat.append(el('small','',label),el('strong','',value),el('span','',change));metrics.append(stat);});dashboard.append(metrics);
    const channels=el('div','mk-channel-breakdown');channels.append(el('strong','',v.channelsTitle));v.channels.forEach(([name,value],i)=>{const row=el('div','mk-channel-row');const track=el('div','mk-channel-track'),fill=el('i','');fill.style.width=`${[82,55,31][i]}%`;track.append(fill);row.append(el('span','',name),track,el('b','',value));channels.append(row);});dashboard.append(channels);page.append(dashboard);
  }else if(index===4){
    const video=el('video','mk-video');video.controls=true;video.muted=false;video.loop=true;video.playsInline=true;video.preload='none';
    video.dataset.poster='/video-examples/pollo-sunglasses-review.jpg';video.dataset.src='/video-examples/pollo-sunglasses-review.mp4';video.setAttribute('aria-label',v.label);
    const caption=el('div','mk-video-caption');caption.append(el('strong','',v.title),el('span','',v.description));
    page.append(video,caption);
  }else{
    const campaign=el('div','mk-campaign');const poster=el('div','mk-poster');poster.append(el('small','',v.brand),el('div','mk-poster-sculpture'),el('h3','',v.title),el('span','',v.tagline));
    const email=el('div','mk-campaign-email');email.append(el('small','',v.emailLabel),el('h4','',v.emailTitle),el('p','',v.emailBody),el('span','mk-email-cta',v.cta));
    campaign.append(poster,email);page.append(campaign);
  }
  return page;
}
// Defer both poster and media until the page has loaded and this chapter is near.
export function createVideoPreloader(video,isNear,host=globalThis){
  let pending=false;
  const pageLoaded=()=>host.document.readyState==='complete'&&host.parent.document.readyState==='complete';
  return()=>{
    if(!video||video.hasAttribute('src')||pending||!pageLoaded()||host.document.hidden||!isNear())return;
    pending=true;
    const load=()=>{
      pending=false;
      if(!video.isConnected||!pageLoaded()||host.document.hidden||!isNear())return;
      video.poster=video.dataset.poster;
      video.preload='auto';
      video.src=video.dataset.src;
      video.load();
    };
    if(host.requestIdleCallback)host.requestIdleCallback(load);
    else host.setTimeout(load,250);
  };
}
// Keep user intent separate from visibility pauses; media events are queued tasks.
export function createVideoPlayback(video,isVisible){
  let userPaused=false,automaticPauses=0,attempted=false,pending=false,playing=false,wasVisible=false;
  const pause=()=>{playing=false;if(!video.paused){automaticPauses++;video.pause();}};
  video.addEventListener('pause',()=>{
    if(automaticPauses){automaticPauses--;return;}
    if(video.paused)userPaused=true;
  });
  video.addEventListener('play',()=>{
    if(!isVisible()){pause();return;}
    userPaused=false;playing=true;
  });
  return(retry=false,resume=false)=>{
    if(playing&&video.paused&&!automaticPauses){userPaused=true;playing=false;}
    const visible=isVisible();
    // A new viewing session starts on hover, carousel advance or viewport entry.
    if(resume||(visible&&!wasVisible)){userPaused=false;attempted=false;}
    wasVisible=visible;
    if(!visible){attempted=false;pause();return;}
    if(retry)attempted=false;
    if(userPaused||pending||attempted||!video.paused||!video.hasAttribute('src'))return;
    attempted=true;pending=true;
    video.play().catch(()=>{}).finally(()=>{
      pending=false;
      if(!isVisible())pause();
    });
  };
}
export function mountTaskChapter(root,anchor,reduced){
  const copy=JSON.parse(new URLSearchParams(location.hash.slice(1)).get('taskChapter')||new URLSearchParams(location.search).get('taskChapter')||'null');
  if(!copy||!anchor)return()=>{};
  const sheet=el('link','');sheet.rel='stylesheet';sheet.href='/skydive-reference/myclaw-task-chapter.css?v=home-v4-20261012';document.head.append(sheet);
  const section=el('section','mk-chapter');section.id='any-task';
  const stage=el('div','mk-stage home-measure');
  const heading=el('div','mm-heading mk-heading');
  heading.append(el('span','ma-chapter-pill',copy.label),el('h2','',copy.title),el('p','',copy.description));
  const requests=el('div','mk-requests');requests.setAttribute('role','group');requests.setAttribute('aria-label',copy.chooseLabel);
  const window=el('div','mk-window');
  const bar=el('div','mk-bar'),gallery=el('div','mk-gallery');
  const pages=copy.items.map((item,index)=>documentPreview(item.kind==='video'?{...item,visual:copy.videoVisual}:item,index));const content=el('div','mk-content');content.append(...pages);
  window.append(content);
  let selected=-1,elapsed=0,lastFrame=performance.now(),syncVideo=()=>{};
  const buttons=copy.items.map((item,index)=>{
    const button=el('button','mk-request');button.type='button';
    button.setAttribute('aria-label',item.request);button.title=item.request;const number=el('span','mk-nav-number',String(index+1).padStart(2,'0'));number.setAttribute('aria-hidden','true');
    const progress=el('span','mk-nav-progress');progress.setAttribute('aria-hidden','true');
    button.append(number,el('span','mk-tab-title',item.file),progress);
    const select=()=>{elapsed=0;show(index,false);};
    button.addEventListener('pointerenter',event=>{if(event.pointerType!=='touch')select();});
    button.addEventListener('focus',select);
    button.addEventListener('click',()=>{elapsed=0;show(index,false,true);});requests.append(button);return button;
  });
  function show(index,reveal=true,resume=false){
    if(index===selected){syncVideo(true,resume);return;}selected=index;
    section.dataset.task=String(index);
    pages.forEach((page,i)=>{page.hidden=i!==index;});
    syncVideo(true,resume);
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    const active=buttons[index];
    if(active&&reveal&&innerWidth<760)requests.scrollTo({left:Math.max(0,active.offsetLeft-requests.offsetLeft-(requests.clientWidth-active.offsetWidth)/2),behavior:reduced.matches?'instant':'smooth'});
  }
  bar.append(requests);gallery.append(bar,window);stage.append(heading,gallery);section.append(stage);anchor.after(section);
  show(0);
  section.addEventListener('myclaw:select-task',event=>{
    const index=event.detail;
    if(!Number.isInteger(index)||index<0||index>=pages.length)return;
    elapsed=0;show(index,false,true);
  });
  const video=section.querySelector('video');
  const preloadVideo=createVideoPreloader(video,()=>{const box=window.getBoundingClientRect();return box.top<innerHeight*2&&box.bottom>0;});
  let pageActive=true;
  const playback=video?createVideoPlayback(video,()=>{
    const box=video.getBoundingClientRect();
    return pageActive&&video.isConnected&&!document.hidden&&pages[selected]?.contains(video)&&
      box.width>0&&box.height>0&&box.bottom>0&&box.top<innerHeight&&box.right>0&&box.left<innerWidth;
  }):()=>{};
  syncVideo=(retry=false,resume=false)=>{preloadVideo();playback(retry,resume&&pages[selected]?.contains(video));};
  document.addEventListener('visibilitychange',()=>syncVideo());
  globalThis.addEventListener('pagehide',()=>{pageActive=false;syncVideo();});
  globalThis.addEventListener('pageshow',()=>{pageActive=true;syncVideo();});
  globalThis.addEventListener('scroll',()=>syncVideo(),{passive:true,capture:true});
  globalThis.addEventListener('resize',()=>syncVideo(),{passive:true});
  // Retry a blocked audible start only on a real gesture, never on every frame.
  document.addEventListener('click',event=>{if(event.target!==video)syncVideo(true);});
  document.addEventListener('keydown',event=>{if(event.target!==video)syncVideo(true);});
  return()=>{
    syncVideo();
    const required=heading.offsetHeight+gallery.offsetHeight+200;
    const flow=reduced.matches||innerHeight<required;
    section.classList.toggle('mk-flow',flow);
    section.style.height=flow?'auto':`${stage.offsetHeight+innerHeight*.35}px`;
    const now=performance.now(),dt=Math.min(100,Math.max(0,now-lastFrame));lastFrame=now;
    const box=section.getBoundingClientRect();
    const visible=box.top<innerHeight*.7&&box.bottom>innerHeight*.3;
    const inspecting=(matchMedia('(hover:hover) and (pointer:fine)').matches&&gallery.matches(':hover'))||(gallery.contains(document.activeElement)&&!document.activeElement?.closest('.mk-task-picker'));
    if(!visible||document.hidden||reduced.matches||inspecting||section.dataset.taskMenuOpen==='true'){elapsed=0;section.style.setProperty('--task-progress','0');return;}
    elapsed+=dt;
    section.style.setProperty('--task-progress',String(Math.min(1,elapsed/4000)));
    if(elapsed>=4000){elapsed=0;show((selected+1)%pages.length);}

  };
}
