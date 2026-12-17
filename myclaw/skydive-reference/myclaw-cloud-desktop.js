import { namedAvatar } from './myclaw-avatar-library.js?v=home-v4-20261012';
const el=(tag,cls,text)=>{const n=document.createElement(tag);n.className=cls;if(text)n.textContent=text;return n;};
const clamp=(v)=>Math.max(0,Math.min(1,v));
const ease=(v)=>1-Math.pow(1-clamp(v),4);
// Speed up this demo's shared clock so typing, cursor and window cues stay in sync.
const playbackRate=4;
const desktopPlaybackRate=5.5;
const desktopStart=6700;
const paths={arrow:'m5 12 7-7 7 7M12 5v14',mail:'M3 5h18v14H3z m0 0 9 7 9-7',globe:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18',check:'m5 12 4 4L19 6',search:'M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',folder:'M3 6h7l2 3h9v11H3z',chevron:'m9 5 7 7-7 7',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6v6l4 2'};
function icon(name){const n=el('span','cs-icon');n.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;return n;}
function windowShell(title,cls,type){const node=el('div',`cs-window ${cls}`),chrome=el('div','cs-window-chrome'),body=el('div','cs-window-body');chrome.append(el('span','cs-traffic','● ● ●'),icon(type),el('span','',title));node.append(chrome,body);return {node,body};}
function show(node,on){node.classList.toggle('is-visible',on);node.setAttribute('aria-hidden',String(!on));}
function buildApps(s,n){
  const crm=windowShell(n.crmTitle,'cs-crm','globe');
  const apolloAddress=el('div','cs-address');apolloAddress.append(el('span','','‹  ›  ↻'),el('span','cs-url',n.apollo.url),el('span','','☆'));
  const app=el('div','cs-apollo');const bar=el('div','cs-apollo-bar');bar.append(el('strong','cs-apollo-brand',n.apollo.brand),el('span','cs-apollo-nav',n.apollo.results),el('span','cs-app-user','JD'));
  const layout=el('div','cs-apollo-layout');const filters=el('div','cs-apollo-filters');filters.append(el('strong','',n.apollo.filtersLabel));
  const chips=n.apollo.filters.map(([label,value])=>{const group=el('div','cs-apollo-filter');group.append(el('span','',label),el('strong','',value));filters.append(group);return group;});
  const records=el('div','cs-records');const heading=el('div','cs-app-heading');heading.append(el('strong','',n.listTitle),el('span','cs-small',n.accountCount));
  const search=el('div','cs-search');search.append(icon('search'),el('span','',n.search));records.append(heading,search);
  const labels=el('div','cs-record cs-record-labels');n.columns.forEach(t=>labels.append(el('span','',t)));records.append(labels);
  const rows=n.accounts.slice(0,3).map(([company,person])=>{const row=el('div','cs-record');const identity=el('div','cs-person');identity.append(el('strong','',person),el('span','',n.apollo.role));row.append(el('span','cs-checkbox'),identity,el('span','',company),el('span','cs-record-status',n.apollo.verified));records.append(row);return row;});
  const batch=el('div','cs-apollo-pagination');records.append(batch);layout.append(filters,records);app.append(bar,layout);crm.body.append(apolloAddress,app);
  const browser=windowShell(n.browserTab,'cs-browser','globe');
  const address=el('div','cs-address');address.append(el('span','','‹  ›  ↻'),el('span','cs-url',s.browser),el('span','','☆'));browser.body.append(address);
  const web=el('div','cs-web');const nav=el('div','cs-web-nav');nav.append(el('strong','','NORTHSTAR'),el('span','',n.webNav));
  const hero=el('div','cs-web-hero');hero.append(el('span','cs-kicker',n.webKicker),el('h3','',n.webTitle),el('p','',n.webCopy));
  const news=el('div','cs-web-news');news.append(el('span','cs-kicker',n.newsLabel),el('strong','',n.research),el('p','',n.newsCopy));const photo=el('img','cs-web-photo');photo.src='../ai-chat/image-campaign/warm-studio.webp';photo.alt='';const editorial=el('div','cs-web-editorial');editorial.append(news,photo);web.append(nav,editorial);browser.body.append(web);
  const mail=windowShell(n.compose,'cs-mail','mail');const mailbar=el('div','cs-mailbar');const gmailLogo=el('img','cs-gmail-mark');gmailLogo.src='../product-demo/gmail.png';gmailLogo.alt='';mailbar.append(gmailLogo,el('strong','','Gmail'),el('span','cs-mail-draft-label',n.draftLabel));
  const to=el('div','cs-mail-field');to.append(el('span','cs-small',n.toLabel),el('span','cs-recipient',n.recipient));
  const subject=el('div','cs-mail-field');subject.append(el('span','cs-small',n.subjectLabel),el('strong','',n.subject));
  const typed=el('div','cs-mail-copy');const text=el('span','');typed.append(text,el('i','cs-caret'));
  const mailfooter=el('div','cs-mail-footer');const saved=el('span','cs-save-state',n.saving);mailfooter.append(saved);mail.body.append(mailbar,to,subject,typed,mailfooter);
  return {crm,browser,mail,rows,chips,batch,news,text,typed,saved,nav,address,to,subject};
}
export function createCloudDesktop(copy){
  const c=copy.desktopScene,s=c.scenarios[0],n=c.narrative;
  const root=el('div','cs-story');root.setAttribute('aria-label',n.label);
  const header=el('div','cs-header'),avatar=el('img','cs-avatar');avatar.src=namedAvatar(s.agent);avatar.alt='';
  const identity=el('div','cs-identity');identity.append(el('strong','',s.agent),el('span','',s.label));header.append(avatar,identity);
  const stage=el('div','cs-stage');
  const request=el('div','cs-request');request.append(el('p','',n.request));
  const reply=el('div','cs-reply');const replyText=el('span','');const thinking=el('span','cs-thinking');for(let i=0;i<3;i++)thinking.append(el('i',''));reply.append(thinking,replyText);
  const computer=el('div','cs-computer');const computerHeader=el('div','cs-computer-header');const status=el('span','cs-computer-status',n.working);computerHeader.append(icon('globe'),el('strong','',c.label),status);
  const workspace=el('div','cs-workspace');const apps=buildApps(s,n);workspace.append(apps.crm.node,apps.browser.node,apps.mail.node);
  const cursor=el('div','cs-cursor');cursor.innerHTML='<svg viewBox="0 0 28 32" aria-hidden="true"><path d="M3 2v24l7-7 6 11 5-3-6-10h10Z"/></svg>';cursor.append(el('span','',s.agent),el('i','cs-click'));workspace.append(cursor);
  const action=el('div','cs-action');const actionText=el('span','',n.actions[0]);action.append(el('i','cs-status-dot'),actionText);computer.append(computerHeader,workspace,action);
  const result=el('div','cs-result');const resultText=el('p','',n.result);result.append(resultText);const queue=el('div','cs-queue');
  const counter=el('strong','');const activeText=el('span','');queue.append(el('i','cs-status-dot'),counter,activeText);result.append(queue);
  stage.append(request,reply,computer,result);root.append(header,stage);
  let elapsed=0,lastTime=null,phaseCache=-1,lastMail=-1,lastReply=-1,lastDone=-1,lastRun=-1;
  // The clock advances only while visible; one timeline controls all dependent actions.
  const phases=[0,1600,2800,3900,6700,8600,10800,12400,15000,17400,19300,25300,27900,30400];
  function render(time,reduced){
    if(reduced)time=33000;
    const run=reduced?0:Math.max(0,Math.floor((time-6700)/25000))%n.runs.length;
    const started=time>=6700;
    const sceneTime=time;
    root.classList.toggle('cs-working-layout',sceneTime>=6000);
    if(started&&!reduced)time=6700+(time-6700)%25000;
    const item=n.runs[run];
    if(run!==lastRun){lastRun=run;phaseCache=-1;lastMail=-1;lastDone=-1;
      const batchStart=Math.floor(run/3)*3;
      apps.batch.textContent=n.apollo.batch.replace('{start}',batchStart+1).replace('{end}',batchStart+3);
      apps.rows.forEach((row,i)=>{const account=n.accounts[batchStart+i];row.children[1].firstElementChild.textContent=account[1];row.children[2].textContent=account[0];});
      apps.nav.firstElementChild.textContent=item.company;
      apps.address.children[1].textContent=item.url;
      apps.browser.node.querySelector('.cs-window-chrome').lastElementChild.textContent=item.company;
      apps.news.children[0].textContent=n.newsLabel;
      apps.news.children[1].textContent=item.headline;
      apps.news.children[2].textContent=item.detail;
      apps.to.lastElementChild.textContent=item.recipient;
      apps.subject.lastElementChild.textContent=item.subject;
    }
    const phase=phases.reduce((p,t,i)=>time>=t?i:p,0);
    const replyChars=Math.floor(clamp((sceneTime-3900)/2100)*n.reply.length);
    if(replyChars!==lastReply){replyText.textContent=n.reply.slice(0,replyChars);lastReply=replyChars;}
    const mailChars=Math.floor(clamp((time-19300)/5300)*item.email.length);
    if(mailChars!==lastMail){apps.text.textContent=item.email.slice(0,mailChars);lastMail=mailChars;}
    const done=run+(phase>=11?1:0);
    workspace.classList.toggle('cs-changing',!reduced&&time>=30800);
    apps.chips.forEach((chip,i)=>chip.classList.toggle('is-applied',time>=7600+i*600));
    if(done!==lastDone){lastDone=done;counter.textContent=n.progress.replace('{done}',done);activeText.textContent=phase>=11?n.processing.replace('{company}',n.runs[(run+1)%n.runs.length].company):n.working;}
    // Move before the selection / window response. Transform avoids layout on every frame.
    const rowY=58+(run%3)*12;
    const moves=[[8600,10100,22,49,50,rowY],[12400,14200,50,rowY,62,64],[17400,18700,62,64,43,48]];
    let x=22,y=49;moves.forEach(([start,end,x1,y1,x2,y2])=>{if(time>=start){const p=ease((time-start)/(end-start));x=x1+(x2-x1)*p;y=y1+(y2-y1)*p;}});
    cursor.style.transform=`translate(${workspace.clientWidth*x/100}px,${workspace.clientHeight*y/100}px)`;
    if(phase===phaseCache)return;phaseCache=phase;root.dataset.phase=phase;
    show(request,phase>=1);show(reply,phase>=2);thinking.hidden=phase>=3;show(computer,phase>=4);show(result,started);
    root.classList.toggle('cs-expanded',phase>=5&&phase<12);root.classList.toggle('cs-sent',phase>=1);root.classList.toggle('cs-finished',phase>=13);
    [apps.crm.node,apps.browser.node,apps.mail.node].forEach((win,i)=>show(win,phase>=[4,7,9][i]));
    apps.rows.forEach((row,i)=>{row.classList.toggle('cs-selected',i===run%3&&phase>=6);row.lastElementChild.textContent=n.apollo.verified;});
    apps.news.classList.toggle('cs-highlight',phase>=8);apps.typed.classList.toggle('cs-is-typing',phase===10);
    apps.saved.textContent=phase>=11?n.saved:n.saving;apps.saved.classList.toggle('cs-saved',phase>=11);
    cursor.classList.toggle('cs-hidden',phase<5||phase>=11);cursor.classList.toggle('cs-clicking',phase===6||phase===8||phase===9);
    actionText.textContent=n.actions[phase<6?0:phase<7?1:phase<9?2:phase<11?3:4];status.textContent=phase>=11?n.savedShort:n.working;
  }
  render(0,false);
  return {node:root,update(time,reduced){
    const delta=lastTime===null?0:Math.max(0,time-lastTime);
    lastTime=time;
    elapsed+=delta;
    const openingDuration=desktopStart/playbackRate;
    const timeline=elapsed<=openingDuration
      ?elapsed*playbackRate
      :desktopStart+(elapsed-openingDuration)*desktopPlaybackRate;
    render(timeline,reduced);
  }};
}
