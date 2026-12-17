// Replace only the original hero's scroll-revealed statement. The original
// sticky stage, avatar flight, section heights and downstream controllers stay intact.
const runtimes = [
  ['OpenClaw','/openclaw-mascot.svg'], ['Hermes Agent','/providers/hermes-agent.webp'],
  ['Pi','/providers/pi.svg'], ['Claude Code','/providers/claude-code.svg'], ['Codex','/providers/codex-color.svg'],['DeepSeek Harness','/providers/deepseek-harness.svg'],
];
function node(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  if(text) el.textContent = text;
  return el;
}
// The translation supplies the emphasis; words remain intact in every locale.
function accentedLabel(className, text, accent) {
  const label=node('span',className,text);
  const start=accent ? text.indexOf(accent) : -1;
  if(start<0) return label;
  label.replaceChildren(document.createTextNode(text.slice(0,start)),
    node('em','ma-any',accent),document.createTextNode(text.slice(start+accent.length)));
  return label;
}
const models = [
  ['Claude','/providers/claude-official.svg'], ['GPT','/providers/openai.svg'],
  ['Gemini','/providers/gemini-official.svg'], ['DeepSeek','/providers/deepseek-whale.png'],
  ['Qwen','/providers/qwen-official.svg'], ['Kimi','/providers/kimi-mark.svg',true],
  ['MiniMax','/providers/minimax.png'], ['Mistral','/providers/mistral-official.svg'],
  ['Grok','/providers/xai-official.svg',true],
];
export {models as modelBrands};
function logoTile([name,src,mono]) {
  const tile=node('span','ma-logo');tile.tabIndex=0;tile.setAttribute('role','img');tile.setAttribute('aria-label',name);
  const image=node('img',mono?'ma-logo-mono':'');image.src=src;image.alt='';image.width=30;image.height=30;
  const label=node('span','ma-logo-name',name);label.setAttribute('aria-hidden','true');
  tile.append(image,label);return tile;
}
function mini(kind, copy) {
  const demo = node('span', `ma-demo ma-demo-${kind}`);
  if(kind === 0 || kind === 1) {
    demo.classList.add('ma-logo-grid');
    (kind===0?runtimes:models).forEach(brand=>demo.append(logoTile(brand)));
  }
  if(kind === 2) {
    const uptime=node('span','ma-uptime');
    uptime.append(node('span','ma-uptime-number','24/7'));
    const cycle=node('span','ma-cycle');
    cycle.append(node('span','ma-sun'),node('span','ma-cycle-track'),node('span','ma-moon'));
    uptime.append(cycle);
    const activity=node('span','ma-activity');
    for(let i=0;i<24;i++){
      const tick=node('span','');tick.style.setProperty('--tick',i);activity.append(tick);
    }
    uptime.append(activity);demo.append(uptime);
  }
  if(kind === 3) {
    demo.classList.add('ma-channels');
    [['Telegram','/skydive-reference/assets/myclaw-telegram.svg',false],['WhatsApp','/skydive-reference/assets/myclaw-whatsapp.svg',false],[copy.browserLabel||'Web','/globe.svg',false],['Slack','/icons/slack.svg',false]].forEach(([name,src,mono])=>{
      const channel=node('span','ma-channel');channel.tabIndex=0;channel.setAttribute('role','img');channel.setAttribute('aria-label',name);
      const logo=node('img',mono?'ma-channel-mono':'');logo.src=src;logo.alt='';logo.width=27;logo.height=27;
      channel.append(logo,node('span','',name));demo.append(channel);
    });
  }
  if(kind === 4) {
    const list=node('span','ma-task-list');
    const rail=node('span','ma-task-rail');
    const tasks=copy.taskExamples||[];
    [...tasks,...tasks.slice(0,3)].forEach((text,i)=>{
      const row=node('span','ma-task-row');
      row.style.setProperty('--task-index',i);
      row.append(node('span','ma-task-check','✓'),node('span','ma-task-text',text));
      rail.append(row);
    });
    list.append(rail);demo.append(list);
  }
  if(kind!==0 && kind!==1 && kind!==3) demo.setAttribute('aria-hidden','true');
  return demo;
}
// Only the card under the pointer runs; leaving restores the quiet preview.
function mountCardPreview(panel, kind) {
  const motion = matchMedia('(hover:hover) and (pointer:fine) and (min-width:601px) and (prefers-reduced-motion:no-preference)');
  let timer, active = false;
  const clear = () => {
    clearTimeout(timer);active=false;delete panel.dataset.preview;
    panel.querySelectorAll('[data-work]').forEach(item=>delete item.dataset.work);
  };
  const start = () => {
    if(kind<2) return;
    if(active || !motion.matches) return;
    active=true;panel.dataset.preview='true';
    let items=[...panel.querySelectorAll(kind===3?'.ma-channel':kind===4?'.ma-task-row':'.ma-logo')];
    if(kind===4) {
      const bounds=panel.querySelector('.ma-task-list').getBoundingClientRect();
      items=items.filter(item=>{const r=item.getBoundingClientRect();return r.top+r.height/2>bounds.top && r.top+r.height/2<bounds.bottom;});
    }
    if(!items.length) return;
    let index=0;
    const step = () => {
      if(kind!==4 || index % items.length===0) items.forEach(item=>delete item.dataset.work);
      const item=items[index++ % items.length];item.dataset.work='working';
      timer=setTimeout(()=>{
        item.dataset.work='done';
        timer=setTimeout(step,kind===1?650:500);
      },kind===4?850:650);
    };
    step();
  };
  panel.addEventListener('pointerenter',start);
  panel.addEventListener('pointerleave',clear);
  panel.addEventListener('focusin',start);
  panel.addEventListener('focusout',event=>{if(!panel.contains(event.relatedTarget)) clear();});
  motion.addEventListener('change',clear);
}
export function mountOverview(root, copy) {
  if(!copy?.cards || copy.cards.length!==5) return;
  const statement = root.querySelector('section p');
  if(!statement) return;
  const css=document.createElement('link');css.rel='stylesheet';css.href='/skydive-reference/myclaw-overview.css?v=home-v4-20261012';document.head.append(css);
  statement.className='ma-overview';statement.dataset.myclawOverview='true';
  // Reuse the host's MyClaw brand token inside the isolated preview.
  const brandAccent=parent.getComputedStyle(parent.document.documentElement).getPropertyValue('--accent').trim();
  if(brandAccent) statement.style.setProperty('--ma-brand-accent',brandAccent);
  statement.replaceChildren();
  statement.append(accentedLabel('ma-title',copy.title,copy.titleAccent));
  if(copy.description) statement.append(node('span','ma-overview-description',copy.description));
  const deck=node('span','ma-deck');
  [2,1,0,3,4].forEach((kind,i)=>{
    const card=copy.cards[kind];
    const panel=node('span','ma-card');panel.dataset.kind=kind;panel.style.setProperty('--i',i-2);panel.style.setProperty('--depth',Math.abs(i-2));
    panel.append(accentedLabel('ma-label',card.title,card.titleAccent),node('span','ma-caption',card.description),mini(kind,copy));deck.append(panel);
    mountCardPreview(panel,kind);
  });
  statement.append(deck);
  const compact = matchMedia('(max-width:1050px)');
  const panels = [...deck.children];
  const orderCards = () => {
    const order = compact.matches ? [0,1,2,3,4] : [2,1,0,3,4];
    order.forEach(kind => deck.append(panels.find(panel => Number(panel.dataset.kind) === kind)));
  };
  orderCards();
  compact.addEventListener('change', orderCards);
}
