// Adapt reference content to the product's confirmed channels before controllers bind.
const channelBrands = [
  ['Telegram', '/skydive-reference/assets/myclaw-telegram.svg'],
  ['Slack', '/icons/slack.svg'],
  ['WhatsApp', '/skydive-reference/assets/myclaw-whatsapp.svg'],
  ['Web', '/globe.svg'],
];
const image = ([name, src]) => {
  const img = document.createElement('img');img.src=src;img.alt=name;img.title=name;
  img.width=22;img.height=22;img.style.objectFit='contain';
  if(src==='/globe.svg')img.style.filter='brightness(0) invert(1)';
  return img;
};
export function adaptChannels(root) {
  const params=new URLSearchParams(location.search);
  if(params.get('brand')!=='myclaw')return;
  const copy=JSON.parse(new URLSearchParams(location.hash.slice(1)).get('whereChapter')||params.get('whereChapter')||'null');if(!copy)return;
  const brands=channelBrands.map(([name,src])=>[name==='Web'?copy.browserLabel:name,src]);
  root.querySelectorAll('a').forEach(link=>{if(link.textContent.trim()==='LEARN MORE')link.remove();});
  // The captured hero has separate desktop and mobile source channel rows.
  // Keep source and replacement channel rows out of the hero-to-demo handoff.
  // Retain their nodes because the animation binds to the stage children.
  const hero=root.querySelector('h1')?.closest('section');
  [...(hero?.querySelectorAll('span') || [])]
    .filter(node=>node.textContent.trim()==='Chat on')
    .forEach(label=>{label.parentElement.style.display='none';});
  [...root.querySelectorAll('span')].filter(node=>node.textContent.trim()==='Works with').forEach(label=>{
    const bar=label.parentElement;label.textContent=copy.channelLabel;
    if(hero?.contains(bar))bar.style.display='none';
    bar.replaceChildren(label,...brands.map(image));
  });
  const heading=[...root.querySelectorAll('h3')].find(node=>node.textContent.trim()==='Chat anywhere');
  if(!heading)return;
  const row=heading.nextElementSibling,template=row.firstElementChild;
  row.style.flexWrap='wrap';
  row.replaceChildren(...brands.map((brand,index)=>{
    const chip=document.createElement('button'),icon=image(brand);chip.type='button';chip.className=template.className;icon.width=16;icon.height=16;
    chip.classList.add('mw-channel-indicator');chip.dataset.channelIndex=String(index);
    chip.append(icon,document.createTextNode(brand[0]));return chip;
  }));
  const screen=heading.closest('section').querySelector('[aria-label="Phone lock screen"]').parentElement.children[1];
  // This decorative phone overlaps the channel controls in the stacked layout.
  // Let pointer events pass through its transparent area to the controls below.
  screen.parentElement.parentElement.parentElement.style.pointerEvents='none';
  const telegram=screen.children[0],whatsapp=telegram.cloneNode(true);
  screen.children[2].replaceWith(whatsapp);
  [telegram,whatsapp].forEach((app,index)=>{
    const scene=copy.chatScenes[index];
    app.dataset.chatPreview='true';app.classList.add('mw-chat');
    const brand=channelBrands.find(([name])=>name===(index?'WhatsApp':'Telegram'));app.setAttribute('aria-label',brand[0]);
    const header=app.children[1],avatar=header.querySelector('img');
    avatar.src='/skydive-reference/assets/'+(index?'6485d56aff1688.webp':'ce15c21b1f43ee.webp');
    const name=avatar.nextElementSibling;name.replaceChildren(document.createTextNode(scene.name));
    const back=header.firstElementChild;back.replaceChildren(image(brand));
    const composer=app.lastElementChild.children[1];composer.firstChild.textContent=scene.placeholder;
    app.firstElementChild.querySelector('span').textContent=scene.time;
    const conversation=app.children[2];conversation.firstElementChild.textContent=scene.chatTime;
    const messages=[...conversation.children].filter(node=>node.classList.contains('duration-[400ms]'));
    [scene.request,scene.reply,scene.followup,copy.delivered].forEach((text,i)=>{messages[i].textContent=text;});
    messages.forEach(node=>{node.classList.add(node.classList.contains('self-end')?'mw-outgoing':'mw-incoming');});
    if(index)app.classList.add('mw-whatsapp');
  });
  const slack=screen.children[1],team=copy.slackScene;
  const replacements=new Map([
    ['9:41',team.clock],['support',team.channel],['34 members • 2 tabs',team.members],
    ['Emma',team.name],['9:41 AM',team.time],
    ["Queue's clear. 34 tickets resolved today, 2 waiting on your review.",team.message],
    ['Zaria',team.user],['9:42 AM',team.userTime],['amazing work 🙌',team.response],['Message support',team.placeholder],
  ]);
  slack.querySelectorAll('span').forEach(node=>{
    if(!node.children.length&&replacements.has(node.textContent.trim()))node.textContent=replacements.get(node.textContent.trim());
  });
  const portraits=slack.querySelectorAll('img');
  portraits[0].src='/skydive-reference/assets/919fa7a1695f02.webp';
  const userAvatar=document.createElement('span');userAvatar.className=portraits[1].className;
  userAvatar.textContent=team.user.slice(0,1);userAvatar.style.cssText='display:grid;place-items:center;background:var(--color-marketing-raised);color:var(--color-marketing-ink);font-family:var(--font-sans);font-size:calc(15 * var(--u));font-weight:600';
  portraits[1].replaceWith(userAvatar);
  // Reuse the chat scene inside a browser-labelled preview.
  const browser=telegram.cloneNode(true);
  browser.setAttribute('aria-label',copy.browserLabel);browser.classList.add('mw-browser');
  browser.children[1].firstElementChild.replaceChildren(image(brands[3]));
  browser.firstElementChild.querySelector('span').textContent='myclaw.ai';
  screen.append(browser);
  const integrations=[...root.querySelectorAll('p')].find(node=>node.textContent.includes('603+ integrations'));
  if(integrations)integrations.textContent=copy.toolsDescription;
  const style=document.createElement('style');
  style.textContent='.mw-channel-indicator{cursor:pointer;opacity:1;color:var(--color-marketing-ink);transition:background-color .25s,color .25s}.mw-channel-indicator[aria-current=true]{opacity:1;background:var(--color-marketing-ink);color:var(--color-marketing-ground);border-color:transparent;box-shadow:none}.mw-channel-indicator:focus-visible{outline:2px solid var(--color-marketing-ink);outline-offset:4px}.mw-channel-indicator[aria-current=true] img[src="/globe.svg"]{filter:brightness(0)!important} .mw-chat .mw-outgoing:not(.font-medium){background:var(--color-skydive-blue);color:var(--color-marketing-ink)}.mw-chat .mw-outgoing::before{background:var(--color-skydive-blue)}.mw-whatsapp .mw-outgoing:not(.font-medium),.mw-whatsapp .mw-outgoing::before{background:color-mix(in srgb,var(--color-skydive-green) 35%,var(--color-marketing-ground))}.mw-chat .mw-incoming{background:var(--color-marketing-raised);color:var(--color-marketing-ink)}.mw-chat .mw-incoming::before{background:var(--color-marketing-raised)}';
  document.head.append(style);
}
