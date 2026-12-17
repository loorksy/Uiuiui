import { mountPortraitDetails } from './myclaw-portrait-details.js?v=home-v4-20261012';
import { heroIdentities } from './myclaw-avatar-library.js?v=home-v4-20261012';
const agents = [
  ['OpenClaw', '../openclaw-mascot.svg'],
  ['Hermes Agent', '../providers/hermes-agent.webp'],
  ['Pi', '../providers/pi.svg'],
  ['Claude Code', '../providers/claude-code.svg'],
  ['Codex', '../providers/codex-color.svg'],
  ['DeepSeek Harness', '../providers/deepseek-harness.svg'],
];

// Keep identity details separate from the existing arc and scatter transforms.
export function mountPortraitFlips(cards) {
  if (new URLSearchParams(location.search).get('brand') !== 'myclaw') return () => {};
  const roles = JSON.parse(new URLSearchParams(location.hash.slice(1)).get('portraitRoles') || '[]');
  const details = [];
  const updateDetails = mountPortraitDetails(cards, heroIdentities, roles, agents);
  const style = document.createElement('style');
  style.textContent = `
    .ma-portrait-circle{width:calc(var(--s)*.85);height:calc(var(--s)*.85);border-radius:50%;background-position:center;background-size:cover;}
    .ma-portrait-identity{position:absolute;top:100%;left:50%;width:var(--ma-portrait-caption-width,88px);margin-top:11px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center;font-family:var(--font-sans);pointer-events:none;line-height:1.4}
    .ma-portrait-name{font-size:13px;font-weight:500;color:var(--color-marketing-ink)}
    .ma-portrait-role{font-size:11px;font-weight:400;color:var(--color-marketing-caption);overflow-wrap:anywhere;max-width:100%;text-wrap:balance}
    .ma-portrait-runtime{position:absolute;right:-2px;bottom:-2px;width:20px;height:20px;display:grid;place-items:center;border:3px solid var(--color-marketing-ground);border-radius:50%;background:var(--color-marketing-ground);box-sizing:content-box;pointer-events:auto}
    .ma-portrait-runtime img{width:18px;height:18px;object-fit:contain;border-radius:5px}
    @media(max-width:640px){.ma-portrait-identity{margin-top:10px;gap:1px}.ma-portrait-name{font-size:11px}.ma-portrait-role{font-size:10px}.ma-portrait-runtime{width:17px;height:17px;border-width:2px;right:-2px;bottom:-2px}.ma-portrait-runtime img{width:15px;height:15px}}
  `;
  document.head.append(style);
  cards.forEach((card, i) => {
    card.classList.add('ma-portrait-circle');
    const identity = heroIdentities[i];
    if (!identity || !roles[identity.role]) {
      // Decorative scatter portraits overlap the hero cast even at opacity 0.
      // Keep them in the animation without intercepting hover or touch.
      card.style.pointerEvents = 'none';
      return;
    }
    const [runtime, src] = agents[i % agents.length];
    const badge = document.createElement('span');
    badge.className = 'ma-portrait-runtime';
    badge.title = runtime;
    const image = document.createElement('img');
    image.src = src; image.alt = runtime;
    badge.append(image);
    const caption = document.createElement('div');
    caption.className = 'ma-portrait-identity';
    caption.lang = new URLSearchParams(location.search).get('locale') || 'en';
    const person = document.createElement('span');
    person.className = 'ma-portrait-name'; person.textContent = identity.name;
    const role = document.createElement('span');
    role.className = 'ma-portrait-role'; role.textContent = roles[identity.role];
    caption.append(person, role);
    card.append(badge, caption);
    card.style.overflow = 'visible';
    details.push(badge, caption);
  });
  return (_seconds, progress) => {
    updateDetails(progress);
    const opacity = String(Math.max(0, 1 - progress / .08));
    details.forEach(detail => {
      detail.style.opacity = opacity;
      if (detail.classList.contains('ma-portrait-runtime')) detail.style.pointerEvents = progress < .08 ? 'auto' : 'none';
    });
  };
}
