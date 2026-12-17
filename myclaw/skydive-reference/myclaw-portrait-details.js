import { heroVisibleCount } from './myclaw-avatar-library.js?v=home-v4-20261012';
// The static reference iframe uses the same DOM tooltip pattern as its tools chapter.
export function mountPortraitDetails(cards, identities, roles, runtimes) {
  const copy = JSON.parse(new URLSearchParams(location.hash.slice(1)).get('portraitDetails') || '{}');
  const style = document.createElement('style');
  style.textContent = `
    .ma-portrait-trigger{position:absolute;inset:0;width:100%;height:100%;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;pointer-events:auto}
    .ma-portrait-trigger:focus-visible{outline:2px solid var(--color-marketing-ink);outline-offset:5px}
    .ma-portrait-detail{position:fixed;z-index:1000;width:232px;max-width:calc(100vw - 24px);padding:16px;border:1px solid color-mix(in srgb,var(--color-marketing-ink) 9%,transparent);border-radius:18px;background:color-mix(in srgb,var(--color-marketing-ground) 94%,var(--color-marketing-ink));color:var(--color-marketing-ink);box-shadow:0 8px 16px color-mix(in srgb,var(--color-marketing-ground) 24%,transparent),0 24px 48px color-mix(in srgb,var(--color-marketing-ground) 60%,transparent);font-family:var(--font-sans);pointer-events:none;opacity:0;transform:translateY(6px) scale(.985);transform-origin:center bottom;transition:opacity .22s ease,transform .28s cubic-bezier(.22,1,.36,1)}
    .ma-portrait-detail[data-open="true"]{opacity:1;transform:translateY(0) scale(1);pointer-events:auto}
    .ma-portrait-detail[hidden]{display:none}
    .ma-portrait-detail .detail-header{display:flex;align-items:center;gap:10px}
    .ma-portrait-detail .detail-avatar{width:34px;height:34px;flex:none;border-radius:50%;background-size:cover;background-position:center}
    .ma-portrait-detail strong{display:block;font-size:14px;line-height:20px;font-weight:550;letter-spacing:-.015em}
    .ma-portrait-detail .detail-role{display:block;margin-top:1px;font-size:11px;line-height:15px;color:var(--color-marketing-caption)}
    .ma-portrait-detail p{margin:14px 0 16px;font-size:13px;line-height:1.6;letter-spacing:-.005em;color:color-mix(in srgb,var(--color-marketing-ink) 76%,var(--color-marketing-ground));text-wrap:pretty}
    .ma-portrait-detail footer{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:12px;border-top:1px solid color-mix(in srgb,var(--color-marketing-ink) 7%,transparent);font-size:10px;line-height:16px;color:var(--color-marketing-caption)}
    .ma-portrait-detail .detail-engine{display:flex;align-items:center;gap:6px;font-size:11px;color:color-mix(in srgb,var(--color-marketing-ink) 88%,var(--color-marketing-ground))}
    .ma-portrait-detail footer img{width:15px;height:15px;object-fit:contain;border-radius:3px}
    @media(prefers-reduced-motion:reduce){.ma-portrait-detail{transition:none;transform:none}}
    .ma-portrait-runtime{pointer-events:none!important}
  `;
  document.head.append(style);
  const tip = document.createElement('div');
  tip.lang = copy.locale || 'en'; tip.dir = copy.direction === 'rtl' ? 'rtl' : 'ltr';
  tip.className = 'ma-portrait-detail'; tip.id = 'ma-portrait-detail'; tip.role = 'tooltip'; tip.hidden = true;
  document.body.append(tip);
  let active = null, closeTimer = 0, hiddenTimer = 0;
  const hide = () => {
    if (!active) return;
    active.button.removeAttribute('aria-describedby'); delete active.card.dataset.detailActive; active = null;
    tip.dataset.open = 'false';
    clearTimeout(hiddenTimer);
    hiddenTimer = setTimeout(() => { tip.hidden = true; }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 280);
  };
  const deferHide = () => { clearTimeout(closeTimer); closeTimer = setTimeout(hide, 140); };
  const position = () => {
    if (!active) return;
    const rect = active.card.getBoundingClientRect();
    tip.style.left = `${Math.max(12, Math.min(innerWidth - tip.offsetWidth - 12, rect.left + rect.width / 2 - tip.offsetWidth / 2))}px`;
    tip.style.top = `${Math.max(12, rect.top - tip.offsetHeight - 14)}px`;
  };
  const triggers = identities.map((identity, i) => {
    const card = cards[i];
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'ma-portrait-trigger';
    button.setAttribute('aria-label', `${identity.name} · ${roles[identity.role]}`);
    card.append(button);
    const show = () => {
      clearTimeout(closeTimer); clearTimeout(hiddenTimer);
      if (active?.button === button) return;
      active?.button.removeAttribute('aria-describedby');
      if (active) delete active.card.dataset.detailActive;
      active = { card, button }; card.dataset.detailActive = 'true';
      const theme = getComputedStyle(card);
      ['--color-marketing-ink', '--color-marketing-ground', '--color-marketing-caption', '--font-sans'].forEach(token => tip.style.setProperty(token, theme.getPropertyValue(token)));
      const [runtime, src] = runtimes[i % runtimes.length];
      const name = document.createElement('strong'); name.textContent = identity.name;
      const role = document.createElement('span'); role.className = 'detail-role'; role.textContent = roles[identity.role];
      const header = document.createElement('div'); header.className = 'detail-header';
      const portrait = document.createElement('span'); portrait.className = 'detail-avatar'; portrait.style.backgroundImage = card.style.backgroundImage;
      const identityText = document.createElement('div'); identityText.append(name, role);
      header.append(portrait, identityText);
      const description = document.createElement('p'); description.textContent = copy.tasks?.[identity.role] || '';
      const footer = document.createElement('footer'); footer.append(document.createTextNode(copy.runtimePrefix || ''));
      const icon = document.createElement('img'); icon.src = src; icon.alt = '';
      const engine = document.createElement('span'); engine.className = 'detail-engine';
      engine.append(icon, document.createTextNode(runtime)); footer.append(engine);
      tip.replaceChildren(header, description, footer); tip.hidden = false;
      button.setAttribute('aria-describedby', tip.id); position();
      // Resolve the closed style before transitioning a newly displayed card.
      void tip.offsetWidth;
      tip.dataset.open = 'true';
    };
    button.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') show(); });
    button.addEventListener('pointerleave', deferHide);
    button.addEventListener('focus', show);
    button.addEventListener('blur', deferHide);
    button.addEventListener('click', show);
    return button;
  });
  tip.addEventListener('pointerenter', () => clearTimeout(closeTimer));
  tip.addEventListener('pointerleave', deferHide);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { clearTimeout(closeTimer); hide(); } });
  document.addEventListener('pointerdown', e => { if (!tip.contains(e.target) && !active?.button.contains(e.target)) hide(); });
  return progress => {
    const count = cards[0].parentElement.classList.contains("ma-mobile-team") ? 8 : heroVisibleCount(innerWidth, innerHeight);
    triggers.forEach((button, i) => {
      button.disabled = progress >= .015 || i >= count;
      button.style.pointerEvents = button.disabled ? 'none' : 'auto';
      // Hidden desktop-only portraits must not cover the mobile cast.
      cards[i].style.pointerEvents = button.disabled ? 'none' : 'auto';
    });
    if (progress >= .015) hide(); else position();
  };
}
