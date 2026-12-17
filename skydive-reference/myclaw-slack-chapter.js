import { namedAvatar } from './myclaw-avatar-library.js?v=home-v4-20261012';
import { slackElement as el, slackImage as img, toolLogo, renderSlackArtifact } from './myclaw-slack-artifacts.js?v=home-v4-20261012';

// Frontend-only illustrative scenes. Copy comes through the next-intl payload.
export function mountSlackChapter(root, reduced) {
  const copy = JSON.parse(new URLSearchParams(location.hash.slice(1)).get('slackChapter') || 'null');
  const anchor = root.querySelector('#tools');
  if (!copy || !anchor) return () => {};
  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet'; sheet.href = '/skydive-reference/myclaw-slack-chapter.css?v=home-v4-20261012'; document.head.append(sheet);
  const section = el('section', 'ms-chapter'); section.id = 'slack';
  const heading = anchor.querySelector('.mw-tools-heading').cloneNode(true);
  heading.className = 'mw-tools-heading ms-heading home-chapter-copy';
  heading.querySelector('h2').textContent = copy.title;
  heading.querySelector('h2').id = 'slack-title';
  heading.querySelector('p').textContent = copy.description;
  section.setAttribute('aria-labelledby', 'slack-title');
  const frame = el('div', 'ms-workspace');
  const sidebar = el('div', 'ms-sidebar');
  const workspaceName=el('div','ms-workspace-name',copy.workspace);workspaceName.append(el('span','ms-chevron'));
  const channelLabel=el('div','ms-channel-label',copy.channels);channelLabel.prepend(el('span','ms-disclosure'));
  sidebar.append(workspaceName,channelLabel);
  const choices=el('div','ms-channel-list');choices.setAttribute('role','group');choices.setAttribute('aria-label',copy.chooseChannel);sidebar.append(choices);
  const people=el('div','ms-team');const teamLabel=el('span','ms-channel-label',copy.teammates);teamLabel.prepend(el('span','ms-disclosure'));people.append(teamLabel);
  ['Theo','Lena','Finn','Nova'].forEach(name=>{const row=el('div','ms-teammate',name);row.prepend(img(namedAvatar(name),'ms-mini-avatar'));row.append(el('span','ms-online'));people.append(row);});sidebar.append(people);
  const chat=el('div','ms-chat'),chatHeader=el('div','ms-chat-header');
  const channelTitle=el('strong','ms-channel-title');
  const headerActions=el('div','ms-header-actions');
  const slackBadge=el('span','ms-slack-badge',copy.onSlack);slackBadge.prepend(img('/icons/slack.svg','ms-slack-logo'));
  headerActions.append(slackBadge);chatHeader.append(channelTitle,headerActions);
  const messages=el('div','ms-messages');
  chat.append(chatHeader,messages);frame.append(sidebar,chat);
  section.append(heading,frame);anchor.after(section);
  let active=0,elapsed=0,previous=performance.now(),reactionCounts=[];
  const buttons=copy.scenes.map((scene,index)=>{
    const button=el('button','ms-channel');button.type='button';
    button.append(el('span','ms-channel-hash','#'),el('span','',scene.channel));
    button.addEventListener('click',()=>show(index));choices.append(button);return button;
  });
  // Generated fictional teammates, matched to each scene's role; not customers.
  const portraits=['alex','jamie','sam','morgan','taylor','casey','riley'];
  function message(name,time,isAgent,index) {
    const row=el('div','ms-message');
    const avatar=isAgent?img(namedAvatar(name),'ms-avatar'):img(`/skydive-reference/assets/slack-people/${portraits[index]}-v1.webp`,'ms-avatar');
    row.append(avatar);
    const body=el('div','ms-message-body'),meta=el('div','ms-meta');
    meta.append(el('strong','',name));if(isAgent)meta.append(el('span','ms-app',copy.appLabel||'APP'));
    meta.append(el('span','ms-time',time));body.append(meta);row.append(body);return {row,body};
  }
  function show(index) {
    active=index;elapsed=0;section.dataset.channel=String(index);
    const scene=copy.scenes[index];channelTitle.replaceChildren(el('span','ms-channel-hash','#'),document.createTextNode(scene.channel),el('span','ms-chevron'));
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    if(choices.scrollWidth>choices.clientWidth){const selected=buttons[index];choices.scrollLeft=selected.offsetLeft-choices.offsetLeft-(choices.clientWidth-selected.offsetWidth)/2;}
    messages.replaceChildren(...renderMessages(scene,index));
    // A new example begins at its request, including after reading a long result.
    messages.scrollTop=0;
    reactionCounts=[...messages.querySelectorAll('.ms-reaction-count')];
    updateReactions();
    section.dataset.phase=reduced.matches?'complete':'request';section.dataset.scene=scene.artifact.type;
  }
  function renderMessages(scene,index) {
    const [hour,minute]=scene.time.split(':');
    const user=message(scene.user,`${hour}:${String(Number(minute)-2).padStart(2,'0')}`,false,index);
    const request=el('p','ms-request');request.append(el('span','ms-mention',`@${scene.agent}`),document.createTextNode(` ${scene.request}`));user.body.append(request);
    const agent=message(scene.agent,scene.time,true,index);agent.row.classList.add('ms-agent-message');
    const typing=el('div','ms-typing');
    const tools=el('div','ms-working-tools');scene.tools.forEach(tool=>tools.append(toolLogo(tool)));
    typing.append(tools,el('span','',scene.working),el('span','ms-dots','•••'));
    const reply=el('p','ms-reply',scene.reply);
    const attachment=el('div','ms-attachment-name');attachment.append(el('span','','▧'),el('span','',scene.file),el('span','ms-preview-label',copy.openArtifact));
    const card=renderSlackArtifact(scene.artifact);
    const reactions=el('div','ms-reactions');reactions.setAttribute('aria-hidden','true');
    scene.reactions.forEach(text=>{
      const reaction=el('span','ms-reaction'),parts=text.match(/^(.*?)(\d+)\s*$/u);
      if(parts){
        const count=el('span','ms-reaction-count',parts[2]);count.dataset.total=parts[2];
        reaction.append(document.createTextNode(parts[1]),count);
      }else reaction.textContent=text;
      reactions.append(reaction);
    });
    agent.body.append(typing,reply,attachment,card,reactions);return [user.row,agent.row];
  }
  function updateReactions() {
    reactionCounts.forEach((node,index)=>{
      const total=Number(node.dataset.total),start=4800+index*450;
      const step=Math.max(0,Math.floor((elapsed-start)/650));
      const count=reduced.matches?total:Math.min(total,1+step);
      if(node.textContent!==String(count))node.textContent=String(count);
      node.classList.toggle('ms-count-bump',!reduced.matches&&step>0&&step<total&&elapsed-start-step*650<300);
    });
  }
  let measuredWidth=0;
  sheet.addEventListener('load',()=>{measuredWidth=0;});
  function reserveSceneHeight() {
    if(measuredWidth===messages.clientWidth)return;
    measuredWidth=messages.clientWidth;
    const style=getComputedStyle(messages),paddingX=parseFloat(style.paddingLeft)+parseFloat(style.paddingRight);
    const probe=el('div','ms-measure');probe.setAttribute('aria-hidden','true');probe.inert=true;
    probe.style.width=`${measuredWidth-paddingX}px`;messages.append(probe);
    let height=0;
    copy.scenes.forEach((scene,index)=>{probe.replaceChildren(...renderMessages(scene,index));height=Math.max(height,probe.getBoundingClientRect().height);});
    probe.remove();messages.style.minHeight=`${Math.ceil(height+parseFloat(style.paddingTop)+parseFloat(style.paddingBottom))}px`;
  }
  show(0);reserveSceneHeight();
  return ()=>{
    reserveSceneHeight();
    const now=performance.now(),dt=Math.min(100,now-previous);previous=now;
    if(reduced.matches){section.dataset.phase='complete';updateReactions();return;}
    const rect=frame.getBoundingClientRect(),visible=rect.top<innerHeight*.8&&rect.bottom>innerHeight*.2;
    if(!visible||document.hidden||section.dataset.channelMenuOpen==='true')return;
    elapsed+=dt;
    if(elapsed>=12500){show((active+1)%copy.scenes.length);return;}
    section.dataset.phase=elapsed<600?'request':elapsed<2100?'working':elapsed<4800?'result':'complete';
    updateReactions();
  };
}
