import { agentAvatar } from './myclaw-avatar-library.js?v=home-v4-20261012';
import { mountFaq } from './myclaw-faq.js?v=home-v4-20261012';
import { mountOverview } from './myclaw-overview.js?v=home-v4-20261012';
import { mountStories } from './myclaw-stories.js?v=story-people-v1';
// Opt-in copy layer. Keep the original DOM structure and measured controllers.
export function adaptMyClawHero(root) {
  const params = new URLSearchParams(location.search);
  if (params.get('brand') !== 'myclaw') return;
  const direction = params.get('direction') === 'rtl' ? 'rtl' : 'ltr';
  mountStories(root, JSON.parse(new URLSearchParams(location.hash.slice(1)).get('storyChapter') || 'null'));
  mountFaq(root, JSON.parse(new URLSearchParams(location.hash.slice(1)).get('faqChapter') || 'null'));
  adaptTemplates(root, JSON.parse(new URLSearchParams(location.hash.slice(1)).get('templateChapter') || 'null'), direction);
  root.querySelector('nav').style.display = 'none';
  const closing = root.querySelector('footer > div:first-child');
  const closingImage = closing?.querySelector('img');
  if (closingImage) {
    closingImage.src = '/skydive-reference/assets/myclaw-closing-avatar-felt.png';
    closingImage.style.objectPosition = '65% center';
    closingImage.removeAttribute('srcset');
    closingImage.alt = '';
  }
  const closingTitle = closing?.querySelector('h2');
  if (closingTitle) {
    closingTitle.textContent = params.get('closingTitle') || params.get('title') || 'MyClaw';
    // The captured template retains its pre-animation hidden state.
    closingTitle.parentElement.style.opacity = '1';
    closingTitle.parentElement.style.transform = 'none';
    closingTitle.parentElement.style.width = 'calc(100% - 48px)';
    closingTitle.parentElement.style.gap = '24px';
    closingTitle.style.maxWidth = '820px';
    closingTitle.style.textAlign = 'center';
    closingTitle.style.whiteSpace = 'pre-line';
    closingTitle.style.fontSize = 'clamp(48px, 6.5vw, 96px)';
    closingTitle.style.lineHeight = '1.05';
    const subtitle = document.createElement('p');
    subtitle.textContent = params.get('closingSubtitle') || '';
    subtitle.style.cssText = 'margin:0;width:100%;max-width:460px;text-align:center;text-wrap:balance;font-size:clamp(16px,1.4vw,20px);line-height:1.6;color:var(--color-white);';
    closingTitle.after(subtitle);
  }
  const closingCTA = closing?.querySelector('a');
  if (closingCTA) {
    closingCTA.textContent = params.get('cta') || '';
    const arrow = document.createElement('span');
    arrow.textContent = '→';
    arrow.setAttribute('aria-hidden', 'true');
    closingCTA.append(arrow);
    closingCTA.href = '#create-agent';
    closingCTA.addEventListener('click', event => {
      event.preventDefault();
      parent.postMessage({type:'myclaw:create-agent'}, location.origin);
    });
  }
  const whereCopy = JSON.parse(new URLSearchParams(location.hash.slice(1)).get('whereChapter') || params.get('whereChapter') || 'null');
  const whereTitle = [...root.querySelectorAll('h3')].find(node => node.textContent.trim() === 'Chat anywhere');
  if (whereCopy && whereTitle) {
    const pill = document.createElement('span');
    pill.className = 'ma-chapter-pill';
    pill.style.alignSelf = 'flex-start';
    pill.textContent = whereCopy.label;
    whereTitle.before(pill);
    whereTitle.textContent = whereCopy.title;
    const description = whereTitle.parentElement.querySelector('p');
    if (description) description.textContent = whereCopy.description;
  }
  parent.postMessage({type:'myclaw:chrome-ready'}, location.origin);
  mountOverview(root, JSON.parse(new URLSearchParams(location.hash.slice(1)).get('overview') || params.get('overview') || 'null'));
  const heading = root.querySelector('h1');
  const content = heading.parentElement;
  content.classList.add('myclaw-hero-copy');
  content.parentElement.classList.add('myclaw-hero-copy-frame');
  const title = params.get('title') || '';
  const accentText = params.get('titleAccent') || title.match(/AI team/i)?.[0] || '5A';
  heading.lang = params.get('locale') || 'en';
  heading.dir = direction;
  const accentAt = title.indexOf(accentText);
  const titleNodes = [document.createTextNode(title)];
  if (accentAt >= 0) {
    const accent = document.createElement('span');
    accent.className = 'myclaw-five-a';
    accent.textContent = accentText;
    titleNodes.splice(0, 1, document.createTextNode(title.slice(0, accentAt)), accent, document.createTextNode(title.slice(accentAt + accentText.length)));
  }
  heading.replaceChildren(...titleNodes, document.createElement('br'), document.createTextNode(params.get('titleSecond') || ''));
  const launch = document.createElement('div');
  launch.className = 'myclaw-launch-label';
  launch.textContent = params.get('launchLabel') || '';
  if (launch.textContent) heading.before(launch);
  const subtitle = document.createElement('div');
  subtitle.className = 'myclaw-hero-subtitle';
  subtitle.lang = heading.lang; subtitle.dir = heading.dir;
  subtitle.textContent = params.get('subtitle') || '';
  heading.after(subtitle);
  const style = document.createElement('style');
  // Typography from Skydive's graphic/template hero (the AI coworkers variant).
  style.textContent = `
    .myclaw-launch-label{font-family:var(--font-sans);font-size:12px;line-height:18px;letter-spacing:.04em;color:var(--color-v2-title);border:1px solid var(--color-v2-line);border-radius:999px;padding:7px 14px;width:max-content;margin:0 auto 20px;background:transparent}
    .myclaw-product-hunt{display:flex;align-items:center;width:200px;min-height:44px;max-width:100%;margin:0 auto 20px;pointer-events:auto}
    .myclaw-product-hunt img{display:block;width:100%;height:auto}
    @media(min-width:1024px){.myclaw-product-hunt{display:none}}
    .myclaw-hero-copy-frame{width:800px;max-width:calc(100vw - 48px)}
    .myclaw-hero-copy{width:100%}
    .myclaw-hero-copy h1{font-family:var(--font-display);font-size:64px;line-height:68px;font-weight:500;letter-spacing:-.03125em;color:var(--color-marketing-ink);margin:0}
    .myclaw-hero-subtitle{font-family:var(--font-sans);font-size:20px;line-height:30px;font-weight:400;color:var(--color-text-muted);margin:20px auto 0;width:800px;max-width:100%;text-align:center;text-wrap:wrap}
    .myclaw-hero-subtitle + div{margin-top:20px}
    .myclaw-hero-copy .myclaw-hero-cta{width:272px;max-width:100%;box-sizing:border-box;justify-content:center;padding:16px 28px;font-size:16px;line-height:16px;font-weight:500}
    .myclaw-hero-cta-note{font-family:var(--font-sans);font-size:14px;line-height:20px;font-weight:400;color:var(--color-text-muted);text-align:center;margin:12px auto 0;max-width:100%;text-wrap:balance}
    @media(max-width:820px){.myclaw-hero-copy h1{font-size:44px;line-height:48px}}
    @media(max-width:600px){.myclaw-hero-copy h1{font-size:36px;line-height:40px}.myclaw-hero-subtitle{font-size:16px;line-height:24px;margin-top:16px}.myclaw-hero-subtitle + div{margin-top:16px}}
    @media(pointer:coarse){
      .myclaw-hero-copy .myclaw-hero-cta{position:relative}
      .myclaw-hero-copy .myclaw-hero-cta:after{content:'';position:absolute;inset:-4px 0}
      .mw-channel-indicator{position:relative}
      .mw-channel-indicator:after{content:'';position:absolute;inset:-8px 0}
    }
    @media(max-width:374px){.myclaw-hero-copy h1{font-size:32px;line-height:36px}}
  `;
  document.head.append(style);
  const link = content.querySelector('a');
  const button = document.createElement('button');
  for (const { name, value } of link.attributes) {
    if (!['href', 'target', 'rel'].includes(name)) button.setAttribute(name, value);
  }
  button.type = 'button';
  button.classList.add('myclaw-hero-cta');
  link.replaceWith(button);
  button.textContent = params.get('cta') || '';
  appendCTAArrow(button);
  button.addEventListener('click', event => {
    event.preventDefault(); event.stopPropagation();
    parent.postMessage({type:'myclaw:create-agent'}, location.origin);
  });
  // Keep the node because the source animation controls the last child.
  content.lastElementChild.style.display = 'none';
  const noteText = params.get('ctaNote');
  if (noteText) {
    const note = document.createElement('p');
    note.className = 'myclaw-hero-cta-note';
    note.textContent = noteText;
    let ctaBlock = button;
    while (ctaBlock.parentElement !== content) ctaBlock = ctaBlock.parentElement;
    ctaBlock.after(note);
  }
  // Insert after CTA setup, which selects the original hero link.
  const badge = document.createElement('a');
  badge.className = 'myclaw-product-hunt';
  badge.href = 'https://www.producthunt.com/products/myclaw-3-0?embed=true&utm_source=badge-top-post-badge&utm_medium=badge&utm_campaign=badge-myclaw-3-0';
  badge.target = '_blank';
  badge.rel = 'noopener noreferrer';
  const badgeImage = document.createElement('img');
  badgeImage.src = 'https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=1329374&theme=light&period=daily&t=1795686688674';
  badgeImage.alt = 'MyClaw 3.0 | Product Hunt';
  badgeImage.width = 250;
  badgeImage.height = 54;
  badge.append(badgeImage);
  heading.before(badge);
}

function adaptTemplates(root, copy, direction) {
  const section = root.querySelector('#templates');
  if (!section || !copy) return;
  section.dir = direction;
  section.querySelector('h2').textContent = copy.title;
  section.querySelector('header p').textContent = copy.description;
  const description = section.querySelector('header p');
  description.parentElement.style.width = '100%';
  description.parentElement.style.maxWidth = '780px';
  description.style.textWrap = 'pretty';
  const directoryPath = /^\/(?:[a-z]{2}(?:-[A-Z]{2})?\/)?agents$/.test(copy.directoryPath) ? copy.directoryPath : null;
  const cta = document.createElement(directoryPath ? 'a' : 'button');
  if (directoryPath) {
    cta.href = directoryPath;
    cta.target = '_top';
  } else {
    cta.type = 'button';
  }
  cta.className = root.querySelector('h1').parentElement.querySelector('a').className;
  cta.textContent = directoryPath ? copy.directoryLabel : copy.cta;
  appendCTAArrow(cta, direction);
  section.querySelector('header a').replaceWith(cta);
  const cards = [...section.querySelectorAll('a[style*="--tp"]')];
  cards.forEach((card, index) => {
    const item = copy.items[index];
    if (!item) { card.remove(); return; }
    card.dataset.templateSlug = item.slug;
    card.querySelector('h3').textContent = item.name;
    card.querySelector('p').textContent = item.description;
    card.querySelector('img').src = agentAvatar(index);
    const plugins = card.lastElementChild;
    const iconShell = plugins.firstElementChild.cloneNode(false);
    plugins.setAttribute('role', 'group');
    plugins.setAttribute('aria-label', copy.pluginsLabel);
    plugins.replaceChildren(...item.plugins.map(plugin => {
      const shell = iconShell.cloneNode(false);
      shell.title = plugin.name;
      const image = document.createElement('img');
      image.src = document.documentElement.classList.contains('dark') ? plugin.darkLogo : plugin.logo;
      image.alt = plugin.name;
      image.width = 16; image.height = 16; image.loading = 'lazy';
      image.style.objectFit = 'contain';
      shell.append(image);
      return shell;
    }));
  });
  if (directoryPath) {
    cards.filter(card => card.isConnected).forEach(card => {
      card.href = `${directoryPath}/${encodeURIComponent(card.dataset.templateSlug)}`;
      card.target = '_top';
    });
    return;
  }

  [...cards.filter(card => card.isConnected), cta].forEach(link => {
    if (link.tagName === 'A') link.href = '#create-agent';
    link.removeAttribute('target');
    link.addEventListener('click', event => {
      event.preventDefault(); event.stopPropagation();
      parent.postMessage({type:'myclaw:create-agent'}, location.origin);
    });
  });
}

function appendCTAArrow(button, direction = 'ltr') {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '16');
  svg.setAttribute('height', '16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  if (direction === 'rtl') svg.style.transform = 'scaleX(-1)';
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M5 12h14m0 0-7-7m7 7-7 7');
  svg.append(path);
  button.append(svg);
}
