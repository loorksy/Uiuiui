import { mountDataChapter } from './myclaw-data-chapter.js?v=data-tools-v1';
import { alignHeadingHierarchy } from './myclaw-heading-hierarchy.js?v=home-v4-20261012';
import { mountSceneScroll } from './myclaw-scene-scroll.js?v=home-v4-20261012';
import { mountSceneHolds } from './myclaw-scene-hold.js?v=home-v4-20261012';
import { mountToolsChapter } from './myclaw-tools-chapter.js?v=home-v4-20261012';
import { mountSlackChapter } from './myclaw-slack-chapter.js?v=slack-people-v1';
import { adaptAgentAvatars } from './myclaw-avatar-library.js?v=home-v4-20261012';
import { mountTaskChapter } from './myclaw-task-chapter.js?v=home-v4-20261012';
import { adaptChannels } from './myclaw-channels.js?v=home-v4-20261012';
import { mountTimeChapter } from './myclaw-time-chapter.js?v=wink-v20261116';
import { mountMemoryChapter } from './myclaw-memory-chapter.js?v=recruiting-4';
import { mountModelChapter } from './myclaw-model-chapter.js?v=home-v4-20261012';
import { mountAgentChapter } from './myclaw-agent-chapter.js?v=wink-v20261116';
import { adaptMyClawHero } from './myclaw.js?v=agent-role-directory-v4';
import { setupMenus } from './menus.js?v=home-v4-20261012';
import { animateHero } from './hero.js?v=home-loading-v1';
import { phoneController, computerController, clamp } from './sections.js?v=home-v4-20261012';
import { orbitController } from './orbit.js?v=home-v4-20261012';
/* Isolated, frontend-only reference renderer. Source-captured DOM with continuous local animation controllers; original application scripts and network behavior are excluded. */
if (new URLSearchParams(location.search).get('theme') === 'light') {
  document.documentElement.classList.remove('dark'); document.documentElement.dataset.theme = 'light';
}
const root = document.getElementById('root');
document.documentElement.lang = new URLSearchParams(location.search).get('locale') || 'en';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let cleanup = () => {};
const decode = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Reference asset unavailable: ${response.status}`);
  const stream = response.body.pipeThrough(new DecompressionStream('gzip'));
  return JSON.parse(await new Response(stream).text());
};
async function boot() {
  cleanup();
  const [data, layouts] = await Promise.all([
    decode('/skydive-reference/desktop.json.gz'),
    fetch('/skydive-reference/hero-layout.json').then(response => {
      if (!response.ok) throw new Error(`Hero layout unavailable: ${response.status}`);
      return response.json();
    }),
  ]);
  root.style.visibility='hidden';
  root.innerHTML = data.html;
  document.getElementById('source-styles').innerHTML = data.head;
  // The captured document is reference content, not a connected Skydive client.
  root.querySelectorAll('script, iframe, form').forEach(el => el.remove());
  const sections = [...root.querySelectorAll('section')].slice(0, 4);

  const scroller = root.querySelector('.overflow-y-auto');
  adaptChannels(root);
  adaptAgentAvatars(root);
  const myclaw = new URLSearchParams(location.search).get('brand') === 'myclaw';
  const controllers=[null,phoneController(sections[1],{autoplay:myclaw,reduced,routines:!(new URLSearchParams(location.search).get('brand')==='myclaw'&&new URLSearchParams(location.search).has('timeChapter'))}),myclaw ? null : computerController(sections[2]),myclaw ? null : orbitController(sections[3],reduced)];
  let raf = 0;
  const stopHero = await animateHero(sections[0], scroller, reduced, layouts);
  adaptMyClawHero(root);
  // The hero is already styled, localized and animated. Paint it before doing
  // below-fold initialization; the existing controllers and timings stay intact.
  root.style.visibility='';
  performance.mark('myclaw:hero-ready');
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const updateAgentChapter=mountAgentChapter(root,sections[0],reduced);
  const updateToolsChapter=myclaw?mountToolsChapter(root,sections[3],reduced):()=>{};
  const updateModelChapter=mountModelChapter(root,reduced);
  const updateTimeChapter=mountTimeChapter(root,sections[2],reduced);
  if (myclaw) mountMemoryChapter(root);
  // Anytime has copied the computer visuals; remove the old section and its scroll span.
  if (myclaw) sections[2].remove();
  const updateTaskChapter=mountTaskChapter(root,sections[1],reduced);
  if (myclaw) alignHeadingHierarchy(root);
  const updateSlackChapter=myclaw?mountSlackChapter(root,reduced):()=>{};
  if (myclaw) mountDataChapter(root);
  root.style.visibility='';
  const templateCards = [...root.querySelectorAll('#templates [style*="--tp"]')];
  const entering = root.querySelector('[class*="origin-[50%_12%]"]');
  if(reduced.matches && entering) entering.parentElement.style.marginTop='0';
  const nav=root.querySelector('nav'),closing=root.querySelector('#marketing-closing-band');
  function draw() {
    raf = 0;
    updateAgentChapter();
    updateModelChapter();
    updateTimeChapter();
    updateTaskChapter();
    updateToolsChapter();
    updateSlackChapter();
    const hideNav=closing&&closing.getBoundingClientRect().top<140;
    nav.classList.toggle('opacity-0',!!hideNav);nav.classList.toggle('opacity-100',!hideNav);nav.inert=!!hideNav;
    if (entering) {
      const y = entering.parentElement.getBoundingClientRect().top;
      const myclawOverview = !!root.querySelector('[data-myclaw-overview]');
      // The model handoff uses document flow, without an overlapping scale entrance.
      const followsModel = entering.parentElement.classList.contains('mm-following') || entering.parentElement.previousElementSibling?.classList.contains('mm-chapter');
      const start = followsModel ? 1 : myclawOverview ? -.34 : .06;
      const distance = followsModel ? .85 : myclawOverview ? .30 : .36;
      const p = clamp((innerHeight * start - y) / (innerHeight * distance));
      const v = p * p * (3 - 2 * p);
      const staticHandoff = reduced.matches || followsModel;
      entering.style.transform = staticHandoff ? 'none' : `translateY(${(1-v)*30}vh) scale(${.62+.38*v})`;
      entering.style.opacity = staticHandoff ? '1' : String(Math.min(1,Math.max(.001,v*1.35)));
    }
    templateCards.forEach((card, index) => {
      const columns = innerWidth <= 600 ? 1 : innerWidth <= 1240 ? 2 : 4;
      const stagger = (index % columns) * .055 + Math.floor(index / columns) * .03;
      const p = Math.max(0,Math.min(1,(innerHeight*.94-card.getBoundingClientRect().top)/(innerHeight*.3)-stagger));
      card.style.setProperty('--tp', reduced.matches ? '1' : String(p*p*(3-2*p)));
    });
    sections.forEach((section,i)=>{
      if(!controllers[i])return;
      const rect=section.getBoundingClientRect();
      controllers[i](clamp(-rect.top/Math.max(1,rect.height-innerHeight)),performance.now());
    });
    raf=requestAnimationFrame(draw);
  }

  const schedule = () => { if (!raf) raf = requestAnimationFrame(draw); };
  scroller.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  const removeMenus = setupMenus(root);
  draw();
  const removeSceneScroll = myclaw ? mountSceneScroll(root,scroller,sections[0],sections[1],reduced) : () => {};
  const removeSceneHolds = myclaw ? mountSceneHolds(scroller,[...root.querySelectorAll('.ma-flow-scene')].slice(2),reduced) : () => {};
  cleanup = () => {
    removeSceneHolds();
    cancelAnimationFrame(raf); stopHero(); removeMenus(); removeSceneScroll();
    scroller.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule);
  };
}
// Preserve MyClaw destinations and the existing iframe navigation behavior.
document.addEventListener('click', event => {
  const anchor = event.target.closest('a[href]');
  if (!anchor) return;
  const href = anchor.getAttribute('href');
  if (href === '/') {event.preventDefault(); root.querySelector('.overflow-y-auto')?.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});return;}
  // Local replica: send site-relative destinations to the live MyClaw pages.
  if (href && href.charAt(0) === '/' && href.charAt(1) !== '/' && !href.startsWith('/skydive-reference/')) {
    anchor.setAttribute('href', 'https://myclaw.ai' + href);
  }
  if(anchor.target==='_blank')anchor.rel='noopener noreferrer';
  else if(window.self!==window.top)anchor.target='_top';
});

boot().catch(error => {root.style.visibility='';root.textContent = error.message;});
