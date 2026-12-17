/* MyClaw home replica — shell behaviour (nav, menus, iframe bridge) */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var layer = $('#menu-layer');
  var app = $('#app');
  var nav = $('nav[data-marketing-nav]');
  var desktop = $('.Pp5XDa_desktop');
  var pill = $('#nav-pill');
  var rightGroup = $('#nav-right');
  var moreBtn = $('#nav-more');
  var productBtn = $('#nav-product');
  var agentsBtn = $('#nav-agents');
  var globeBtn = $('#nav-globe');
  var burger = $('#nav-burger');
  var compact = window.matchMedia('(max-width: 767px)');

  var templates = null;
  var loading = null;
  function loadTemplates() {
    if (templates) return Promise.resolve(templates);
    if (!loading) {
      loading = Promise.all([
        fetch('site-assets/menu-more.html').then(function (r) { return r.text(); }),
        fetch('site-assets/menu-mobile.html').then(function (r) { return r.text(); }),
        fetch('site-assets/menu-language.html').then(function (r) { return r.text(); })
      ]).then(function (parts) {
        templates = { more: parts[0], mobile: parts[1], lang: parts[2] };
        return templates;
      });
    }
    return loading;
  }

  /* ---------- primary nav overflow (Home / Product / More) ---------- */
  var measure = {
    home: $('.nav-measure [data-m="home"]'),
    product: $('.nav-measure [data-m="product"]'),
    agents: $('.nav-measure [data-m="agents"]'),
    more: $('.nav-measure [data-m="more"]')
  };
  function layoutNav() {
    if (!desktop) return;
    if (compact.matches) return;
    var gap = 22, pad = 36; /* .Pp5XDa_navContent padding: 18px each side */
    var wHome = measure.home.offsetWidth, wProduct = measure.product.offsetWidth,
      wAgents = measure.agents.offsetWidth, wMore = measure.more.offsetWidth;
    var avail = desktop.clientWidth;
    nav.style.setProperty('--marketing-nav-side-width', rightGroup.getBoundingClientRect().width + 'px');
    /* Primary links fit one by one: Home, Product, Agents, then More. */
    var total = pad + wHome + gap + wMore;
    var showProduct = (total + gap + wProduct + 4) <= avail;
    if (showProduct) total += gap + wProduct;
    var showAgents = showProduct && (total + gap + wAgents + 4) <= avail;
    if (productBtn) productBtn.style.display = showProduct ? '' : 'none';
    if (agentsBtn) agentsBtn.style.display = showAgents ? '' : 'none';
  }

  /* ---------- menus ---------- */
  var openState = null; /* { kind, btn, wrapper } */

  function closeMenus() {
    if (!openState) return;
    var s = openState;
    openState = null;
    if (s.wrapper && s.wrapper.parentNode) s.wrapper.parentNode.removeChild(s.wrapper);
    if (s.btn) s.btn.setAttribute('aria-expanded', 'false');
    if (burger) burger.setAttribute('aria-expanded', 'false');
    if (app) app.style.pointerEvents = '';
  }

  function place(wrapper, surface, x, y, mobile) {
    wrapper.style.transform = 'translate(' + Math.round(x) + 'px, ' + Math.round(y) + 'px)';
    var mh = Math.max(120, window.innerHeight - y - 16);
    surface.style.setProperty('--radix-popover-content-available-height', mh + 'px');
    surface.style.setProperty('--radix-popover-content-available-width', Math.max(160, window.innerWidth - 24) + 'px');
    if (mobile) {
      surface.style.width = Math.min(400, window.innerWidth - 24) + 'px';
      surface.style.maxHeight = mh + 'px';
    } else {
      surface.style.maxHeight = mh + 'px';
    }
  }

  function openMore(kind, btn) {
    if (openState && openState.kind === kind && openState.btn === btn) { closeMenus(); return; }
    closeMenus();
    loadTemplates().then(function (t) {
      var isCompact = compact.matches;
      var holder = document.createElement('div');
      holder.innerHTML = isCompact ? t.mobile : t.more;
      var wrapper = holder.firstElementChild;
      if (!wrapper) return;
      var surface = $('[data-marketing-menu="more"]', wrapper);
      if (!surface) return;
      layer.appendChild(wrapper);
      $$('details[open]', surface).forEach(function (d) { d.removeAttribute('open'); });
      if (!isCompact && (kind === 'product' || kind === 'agents')) {
        var tops = $$(':scope > details', surface);
        var target = tops[kind === 'product' ? 0 : 1];
        if (target) target.setAttribute('open', '');
      }
      var box = btn.getBoundingClientRect();
      var w = wrapper.offsetWidth || 400;
      var x, y;
      if (isCompact) {
        x = 12;
        y = Math.max(8, box.bottom + 8);
      } else {
        x = Math.max(12, Math.min(box.left, window.innerWidth - w - 24));
        y = box.bottom + 10;
      }
      place(wrapper, surface, x, y, isCompact);
      openState = { kind: kind, btn: btn, wrapper: wrapper, surface: surface };
      btn.setAttribute('aria-expanded', 'true');
      surface.focus({ preventScroll: true });
    });
  }

  function openLang() {
    if (openState && openState.kind === 'lang') { closeMenus(); return; }
    closeMenus();
    loadTemplates().then(function (t) {
      var holder = document.createElement('div');
      holder.innerHTML = t.lang;
      var wrapper = holder.firstElementChild;
      if (!wrapper) return;
      var menu = $('[role="menu"]', wrapper);
      if (!menu) return;
      layer.appendChild(wrapper);
      var box = globeBtn.getBoundingClientRect();
      var w = wrapper.offsetWidth || 170;
      var x = Math.max(12, Math.min(box.right - w + 6, window.innerWidth - w - 12));
      var y = box.bottom + 8;
      wrapper.style.transform = 'translate(' + Math.round(x) + 'px, ' + Math.round(y) + 'px)';
      openState = { kind: 'lang', btn: globeBtn, wrapper: wrapper, surface: menu };
      globeBtn.setAttribute('aria-expanded', 'true');
      wrapper.querySelectorAll('[data-radix-collection-item]').forEach(function (item) {
        item.setAttribute('tabindex', '0');
      });
    });
  }

  /* radio-like selection inside the language menu (visual only) */
  function selectLanguage(item) {
    var menu = item.closest('[role="menu"]');
    if (!menu) return;
    var check = $('svg', item);
    var svg = check ? check.cloneNode(true) : null;
    $$('[data-radix-collection-item]', menu).forEach(function (it) {
      it.removeAttribute('aria-current');
      it.style.background = '';
      var c = $('svg', it);
      if (c) c.remove();
    });
    item.setAttribute('aria-current', 'true');
    item.style.background = 'var(--bg-card)';
    if (svg) item.appendChild(svg);
    closeMenus();
  }

  /* ---------- events ---------- */
  if (moreBtn) moreBtn.addEventListener('click', function (e) { e.stopPropagation(); closeLangOnly(); openMore('more', moreBtn); });
  if (productBtn) productBtn.addEventListener('click', function (e) { e.stopPropagation(); closeLangOnly(); openMore('product', productBtn); });
  if (agentsBtn) agentsBtn.addEventListener('click', function (e) { e.stopPropagation(); closeLangOnly(); openMore('agents', agentsBtn); });
  if (globeBtn) globeBtn.addEventListener('click', function (e) { e.stopPropagation(); openLang(); });
  if (burger) burger.addEventListener('click', function (e) { e.stopPropagation(); openMore('more', burger); });

  function closeLangOnly() {
    if (openState && openState.kind === 'lang') closeMenus();
  }

  document.addEventListener('click', function (e) {
    if (!openState) return;
    if (openState.wrapper && openState.wrapper.contains(e.target)) {
      if (openState.kind === 'lang') {
        var item = e.target.closest('[data-radix-collection-item]');
        if (item) selectLanguage(item);
        return;
      }
      if (e.target.closest('summary')) return; /* let <details> toggle natively */
      if (e.target.closest('a')) return;        /* let links navigate */
      return;
    }
    if (e.target.closest('#nav-more, #nav-product, #nav-agents, #nav-globe, #nav-burger')) return;
    closeMenus();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openState) {
      var btn = openState.btn;
      closeMenus();
      if (btn) btn.focus();
    }
  });

  window.addEventListener('resize', function () {
    layoutNav();
    if (!openState) return;
    if (openState.kind === 'lang') {
      var box = globeBtn.getBoundingClientRect();
      var w = openState.wrapper.offsetWidth || 170;
      var x = Math.max(12, Math.min(box.right - w + 6, window.innerWidth - w - 12));
      var y = box.bottom + 8;
      openState.wrapper.style.transform = 'translate(' + Math.round(x) + 'px, ' + Math.round(y) + 'px)';
      return;
    }
    var surface = openState.surface;
    var btn = openState.btn;
    var b = btn.getBoundingClientRect();
    var isCompact = compact.matches;
    var ww = openState.wrapper.offsetWidth || 400;
    var px = isCompact ? 12 : Math.max(12, Math.min(b.left, window.innerWidth - ww - 24));
    var py = isCompact ? Math.max(8, b.bottom + 8) : b.bottom + 10;
    place(openState.wrapper, surface, px, py, isCompact);
  });

  if (window.ResizeObserver && desktop) new ResizeObserver(layoutNav).observe(desktop);

  /* ---------- links: Home / logo scroll the experience to the top ---------- */
  function toTop(e) {
    if (e) e.preventDefault();
    closeMenus();
    if (!app || !app.contentWindow) return;
    var doc;
    try { doc = app.contentDocument; } catch (err) { return; }
    if (!doc) return;
    var sc = doc.querySelector('.scrollbar-hidden') || doc.querySelector('.overflow-y-auto');
    if (sc) sc.scrollTo({ top: 0, behavior: 'smooth' });
  }
  var homeLink = $('#nav-home'), logo = $('#nav-logo');
  if (homeLink) homeLink.addEventListener('click', toTop);
  if (logo) logo.addEventListener('click', toTop);

  /* ---------- calls to action inside the experience ---------- */
  window.addEventListener('message', function (e) {
    if (e.origin !== window.location.origin) return;
    if (e.data && e.data.type === 'myclaw:create-agent') {
      window.open('https://myclaw.ai/login?signup_entry=home', '_blank', 'noopener');
    }
  });

  /* ---------- boot ---------- */
  layoutNav();
  loadTemplates().catch(function () {});
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutNav);
  window.addEventListener('load', function () { layoutNav(); setTimeout(layoutNav, 300); });
})();
