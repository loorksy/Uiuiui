// Mobile-only composition; reuse the existing translated portrait triggers/details.
export function mountMobileHero(cards, headline, reduced) {
  const home = cards[0].parentElement;
  const cta = headline.querySelector('a');
  const row = document.createElement('div');
  row.className = 'ma-mobile-team';
  const style = document.createElement('style');
  style.textContent = `
    .ma-mobile-team{display:none}
    @media(max-width:767px){
      .myclaw-hero-copy .ma-mobile-team{display:flex;justify-content:center;align-items:center;direction:ltr;margin:24px auto 10px;isolation:isolate}
      .ma-mobile-team .ma-portrait-circle{position:relative!important;inset:auto!important;flex:0 0 clamp(44px,12vw,48px);width:clamp(44px,12vw,48px);height:clamp(44px,12vw,48px);margin:0 0 0 -12px;border:3px solid var(--color-marketing-ground);box-sizing:border-box;transform:none!important;opacity:1!important;overflow:visible!important;pointer-events:auto!important}
      .ma-mobile-team .ma-portrait-circle:first-child{margin-left:0}
      .ma-mobile-team .ma-portrait-identity,.ma-mobile-team .ma-portrait-runtime{display:none}
      .ma-mobile-team + div{margin-top:0!important}
      .ma-mobile-team .ma-portrait-trigger{inset:-3px;width:calc(100% + 6px);height:calc(100% + 6px)}
      .ma-mobile-team .ma-portrait-circle::after,.ma-mobile-team .ma-portrait-circle::before{content:'';position:absolute;inset:0;border-radius:50%;pointer-events:none;opacity:0}
      .ma-mobile-team .ma-portrait-circle::after{background:linear-gradient(105deg,transparent 20%,color-mix(in srgb,var(--color-marketing-ink) 85%,transparent) 48%,transparent 76%);clip-path:circle(50%);background-size:250% 100%;background-position:100% 0}
      .ma-mobile-team .ma-portrait-circle::before{background:var(--color-marketing-ink)}
      .ma-mobile-team.is-playing .ma-portrait-circle{animation:ma-team-lift 750ms ease-in-out both;animation-delay:calc(250ms + var(--team-index)*190ms)}
      .ma-mobile-team.is-playing .ma-portrait-circle::after{animation:ma-team-sweep 750ms ease-in-out both;animation-delay:calc(250ms + var(--team-index)*190ms)}
      .ma-mobile-team.is-playing .ma-portrait-circle::before{animation:ma-team-ready 850ms ease-in-out 2400ms both}
    }
    @keyframes ma-team-sweep{0%{opacity:0;background-position:100% 0}20%,80%{opacity:1}100%{opacity:0;background-position:0% 0}}
    @keyframes ma-team-lift{0%,100%{translate:0 0}45%{translate:0 -4px}}
    @keyframes ma-team-ready{0%,100%{opacity:0}40%{opacity:.38}}
    @media(prefers-reduced-motion:reduce){.ma-mobile-team.is-playing .ma-portrait-circle,.ma-mobile-team.is-playing .ma-portrait-circle::before,.ma-mobile-team.is-playing .ma-portrait-circle{animation:ma-team-lift 750ms ease-in-out both;animation-delay:calc(250ms + var(--team-index)*190ms)}
      .ma-mobile-team.is-playing .ma-portrait-circle::after{animation:none}}
  `;
  document.head.append(style);
  // CTA is inside its existing layout wrapper; keep that interaction untouched.
  let ctaBlock = cta;
  while (ctaBlock.parentElement !== headline) ctaBlock = ctaBlock.parentElement;
  ctaBlock.before(row);
  let mobile = false, played = false;
  const observer = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting || !mobile || played || reduced.matches) return;
    played = true;
    row.classList.add('is-playing');
  }, { threshold: 1 });
  observer.observe(row);
  return {
    sync(width) {
      const next = width < 768;
      if (next === mobile) return;
      mobile = next;
      if (mobile) cards.slice(0, 8).forEach((card, i) => {
        card.style.setProperty('--team-index', String(i));
        card.hidden = false;
        row.append(card);
      });
      else cards.forEach(card => home.append(card));
    },
    contains: card => card.parentElement === row,
    destroy() { observer.disconnect(); cards.forEach(card => home.append(card)); row.remove(); style.remove(); },
  };
}
