/* Lonora — interactive landing behaviour */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var state = { paused: false, sound: true, prov: 'codex' };
  var COLORS = ['violet', 'mint', 'amber', 'pink', 'sky', 'slate', 'magenta', 'teal', 'coral', 'silver'];
  var TILE_BG = [['#7b6cf6', '#4b3bd6'], ['#3ddc97', '#12916f'], ['#f6b13c', '#d27a07'], ['#f06fb4', '#b93380'], ['#4aa8ff', '#1f66d6'], ['#6b7280', '#33383f'], ['#e74f9a', '#9c1f62'], ['#1fb6ad', '#0d7b7a'], ['#ff7a4d', '#cf4a1c'], ['#cfd6e6', '#8a94ad']];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function blob(color, face, cls) { return '<i class="blob ' + (cls || '') + '" data-color="' + color + '" data-face="' + (face || 'flat') + '"></i>'; }
  function hydrate(root) {
    $$('.blob', root || document).forEach(function (b) {
      if (!b.querySelector('.eye')) b.insertAdjacentHTML('beforeend', '<span class="eye l"></span><span class="eye r"></span><span class="g"></span>');
    });
  }
  hydrate();
  /* random blinks */
  setInterval(function () {
    if (state.paused) return;
    var all = $$('.blob');
    if (!all.length) return;
    for (var i = 0; i < 5; i++) {
      var b = all[Math.floor(Math.random() * all.length)];
      (function (el) { el.classList.add('blink'); setTimeout(function () { el.classList.remove('blink'); }, 140); })(b);
    }
  }, 2600);

  /* toast */
  var toastT;
  function toast(msg) {
    var t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 2400);
  }
  /* tiny sound */
  var actx = null;
  function beep(freq, dur) {
    if (!state.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = 'sine'; o.frequency.value = freq || 440;
      g.gain.value = 0.035; o.connect(g); g.connect(actx.destination);
      o.start(); g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + (dur || 0.08));
      o.stop(actx.currentTime + (dur || 0.08) + 0.02);
    } catch (e) { /* audio not available */ }
  }
  function hop(el) { if (!el) return; el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); }

  /* Svix webhooks: send key events to the Node webhook server (POST /api/webhooks) */
  function trackWebhook(eventType, payload) {
    if (typeof fetch !== 'function') return;
    try {
      fetch('/api/webhooks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventType: eventType, customer: 'lonora-web', payload: payload || {} })
      }).catch(function () { });
    } catch (e) { /* static server without webhooks */ }
  }

  /* ============ NAV ============ */
  var nav = $('#nav'), burger = $('#burger'), mMenu = $('#mMenu');
  function closeMenus() {
    $$('.nav-pill .has-menu.open').forEach(function (li) { li.classList.remove('open'); var b = $('button', li); if (b) b.setAttribute('aria-expanded', 'false'); });
  }
  $$('.nav-pill .has-menu > button').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var li = btn.parentNode, isOpen = li.classList.contains('open');
      closeMenus();
      if (!isOpen) { li.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); beep(520, 0.05); }
    });
  });
  $$('.nav-pill .drop a').forEach(function (a) { a.addEventListener('click', closeMenus); });
  function closeMMenu() { if (mMenu) mMenu.classList.remove('open'); if (burger) burger.setAttribute('aria-expanded', 'false'); }
  if (burger) burger.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = mMenu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  $$('a', mMenu).forEach(function (a) { a.addEventListener('click', closeMMenu); });
  var dlSplit = $('#dlSplit'), dlArrow = $('#dlSplitArrow'), dlMain = dlSplit && $('.main', dlSplit);
  function closeSplit() { if (!dlSplit) return; dlSplit.classList.remove('open'); dlArrow.setAttribute('aria-expanded', 'false'); }
  if (dlArrow) dlArrow.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = !dlSplit.classList.contains('open'); closeSplit();
    if (open) { dlSplit.classList.add('open'); dlArrow.setAttribute('aria-expanded', 'true'); }
  });
  var PL_NAMES = { macos: 'macOS', windows: 'Windows', linux: 'Linux', iphone: 'iPhone', android: 'Android', chrome: 'Chrome' };
  if (dlMain) dlMain.addEventListener('click', function () { gotoDownload(dlMain.getAttribute('data-dl') || 'windows'); });
  $$('#dlSplitDrop a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var pl = a.getAttribute('data-dl');
      dlMain.setAttribute('data-dl', pl);
      dlMain.childNodes[dlMain.childNodes.length - 1].nodeValue = 'Download for ' + PL_NAMES[pl];
      closeSplit(); gotoDownload(pl);
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-pill')) closeMenus();
    if (!e.target.closest('#dlSplit')) closeSplit();
    if (!e.target.closest('#mMenu, #burger')) closeMMenu();
    if (!e.target.closest('.atmock')) { var ap = $('#atPop'); if (ap) ap.classList.remove('open'); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeMenus(); closeSplit(); closeMMenu(); closeCmp(); var ap = $('#atPop'); if (ap) ap.classList.remove('open'); }
  });
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 10);
    var light = false;
    $$('.lightzone').forEach(function (z) { var r = z.getBoundingClientRect(); if (r.top <= 44 && r.bottom > 44) light = true; });
    nav.classList.toggle('on-light', light);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ============ HERO APP WINDOW ============ */
  var CONVS = [
    {
      id: 'launch', title: 'launch', sub: 'Plan Friday’s launch with the team', time: '12:35', color: 'violet', tag: 'Codex',
      msgs: [
        { t: 'me', text: 'Plan Friday’s launch with the team: the banner, the launch post and the socials.' },
        { t: 'ai', color: 'violet', time: '12:35', text: 'Friday’s launch, split across the team.', step: 'Reading launch-brief.md' },
        { t: 'ai', color: 'mint', time: '12:36', text: 'Lonora is building the page and the banner now. The launch post is drafted.' }
      ],
      reply: 'On it — I’ll build the page first, then the banner and the socials, and hand each piece to a helper.'
    },
    {
      id: 'design', title: 'design', sub: 'PR #412 is ready: the pricing page', time: 'Dec 16', color: 'mint', tag: 'Claude',
      msgs: [
        { t: 'me', text: 'The pricing section is ready for review.' },
        { t: 'ai', color: 'mint', time: 'Dec 16', text: 'Opened PR #412 with screenshots. Tests pass.', step: '4 files changed' }
      ],
      reply: 'Pushed the fix to PR #412 and re-ran the tests — all green.'
    },
    {
      id: 'research', title: 'research', sub: 'Two competitors changed their pricing', time: 'Dec 16', color: 'sky', tag: 'Gemini',
      msgs: [
        { t: 'me', text: 'Check what changed on competitors’ pricing pages this week.' },
        { t: 'ai', color: 'sky', time: 'Dec 16', text: 'Two competitors changed their pricing: one raised the team tier, one added a free plan.', step: 'Compared 4 pages' }
      ],
      reply: 'I checked again — no new changes since this morning.'
    },
    {
      id: 'inbox', title: 'inbox', sub: 'Mentions of agent teams are…', time: 'Dec 16', color: 'amber', tag: 'Claude',
      msgs: [
        { t: 'ai', color: 'amber', time: 'Dec 16', text: 'Inbox sweep: 12 new mentions of agent teams. I drafted 3 replies for you to review.', step: 'Swept 48 threads' }
      ],
      reply: 'Noted — I’ll fold that into the next inbox sweep.'
    }
  ];
  var aw = { active: 'launch', list: $('#awList'), msgs: $('#awMsgs'), head: $('#awHeadBlob') };
  function awMsgHTML(m, color) {
    if (m.t === 'me') return '<div class="msg me"><div class="bubble">' + esc(m.text) + '</div></div>';
    return '<div class="msg ai">' + blob(m.color || color, 'happy', 'blob-sm') + '<div class="col"><div class="who">Lonora' + (m.time ? ' · ' + esc(m.time) : '') + '</div><div class="bubble">' + esc(m.text) + '</div>' + (m.step ? '<span class="step">' + esc(m.step) + '</span>' : '') + '</div></div>';
  }
  function renderAwList() {
    if (!aw.list) return;
    aw.list.innerHTML = '<div class="grp">Conversations <span>3 agents</span></div>' + CONVS.map(function (c, i) {
      return '<button class="aw-conv' + (c.id === aw.active ? ' on' : '') + '" type="button" data-conv="' + c.id + '">' + blob(c.color, 'happy', 'blob-md') +
        '<span class="tx"><span class="t">' + esc(c.title) + ' <small>Lonora</small><time>' + esc(c.time) + '</time></span><span class="p">' + esc(c.sub) + '</span></span></button>';
    }).join('');
    hydrate(aw.list);
  }
  function openAw(id) {
    var c = CONVS.filter(function (x) { return x.id === id; })[0]; if (!c) return;
    aw.active = id;
    renderAwList();
    if (aw.head) aw.head.setAttribute('data-color', c.color);
    $('#awTitle').textContent = c.title;
    $('#awStatus').textContent = 'Lonora · ' + c.tag + ' · persistent workspace';
    $('#awProviderTag').textContent = c.tag;
    aw.msgs.innerHTML = c.msgs.map(function (m) { return awMsgHTML(m, c.color); }).join('');
    hydrate(aw.msgs); aw.msgs.scrollTop = aw.msgs.scrollHeight;
  }
  if (aw.list) {
    renderAwList(); openAw('launch');
    aw.list.addEventListener('click', function (e) { var b = e.target.closest('[data-conv]'); if (b) { openAw(b.getAttribute('data-conv')); beep(540, 0.05); } });
    $('#awRail').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      $$('#awRail button').forEach(function (x) { x.classList.toggle('on', x === b); });
      var label = b.getAttribute('title');
      if (label && label !== 'Lonora' && label !== 'Chats') toast('Lonora · ' + label + ' is part of the desktop app');
    });
    $('#awForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = $('#awInput'), text = inp.value.trim(); if (!text) return;
      var c = CONVS.filter(function (x) { return x.id === aw.active; })[0];
      inp.value = '';
      c.msgs.push({ t: 'me', text: text }); c.sub = 'You: ' + text; c.time = 'now';
      trackWebhook('chat.message.sent', { surface: 'desktop-app', conversation: c.id, text: text });
      aw.msgs.insertAdjacentHTML('beforeend', awMsgHTML({ t: 'me', text: text }, c.color));
      hydrate(aw.msgs); aw.msgs.scrollTop = aw.msgs.scrollHeight;
      var typ = document.createElement('div'); typ.className = 'msg ai'; typ.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>'; aw.msgs.appendChild(typ); aw.msgs.scrollTop = aw.msgs.scrollHeight;
      beep(620, 0.05);
      setTimeout(function () {
        typ.remove();
        var reply = { t: 'ai', color: c.color, time: 'now', text: c.reply };
        c.msgs.push(reply);
        aw.msgs.insertAdjacentHTML('beforeend', awMsgHTML(reply, c.color)); hydrate(aw.msgs);
        aw.msgs.scrollTop = aw.msgs.scrollHeight;
        renderAwList(); beep(760, 0.07); hop($('#awHeadBlob'));
      }, 950);
    });
  }

  /* ============ MACHINE ============ */
  var PROV = {
    claude: { name: 'Claude', c: '#ff8a4c' }, codex: { name: 'Codex', c: '#f4f4f5' },
    gemini: { name: 'Gemini', c: '#b1a4ff' }, grok: { name: 'Grok', c: '#ff9ad5' }
  };
  var capTxt = $('#capTxt');
  function cap(html) { if (capTxt) capTxt.innerHTML = html; }
  var led = $('#ledCanvas'), lctx = led && led.getContext('2d');
  var ledMode = 'idle';
  function drawLed(now) {
    if (!lctx) return;
    var c = PROV[state.prov].c, CELL = 12, cells = [];
    lctx.clearRect(0, 0, 240, 132);
    function block(x0, y0, w, h) { for (var x = x0; x < x0 + w; x++) for (var y = y0; y < y0 + h; y++) cells.push([x, y]); }
    var bl = (now % 3600) < 140;
    if (!bl) { block(5, 3, 2, 3); block(13, 3, 2, 3); } else { block(5, 5, 2, 1); block(13, 5, 2, 1); }
    if (ledMode === 'talk') { var m = 1 + Math.round(Math.abs(Math.sin(now / 120)) * 2); block(8, 8 - (m > 2 ? 1 : 0), 4, m); }
    else block(8, 8, 4, 1);
    lctx.fillStyle = c; lctx.shadowColor = c; lctx.shadowBlur = 7;
    cells.forEach(function (p) { lctx.fillRect(p[0] * CELL + 2, p[1] * CELL + 2, CELL - 4, CELL - 4); });
  }
  setInterval(function () { if (!state.paused) drawLed(performance.now()); }, 60);

  function setProvider(p, silent) {
    if (!PROV[p]) return;
    state.prov = p;
    $$('#keys .key').forEach(function (k) { k.classList.toggle('on', k.getAttribute('data-prov') === p); });
    var nm = PROV[p].name;
    if ($('#ledProv')) $('#ledProv').textContent = nm;
    if ($('#ledDesc')) $('#ledDesc').textContent = ledMode === 'talk' ? 'Working in the current workspace.' : 'Idle. Running on ' + nm + '.';
    $$('.hero h1 .blob, .mc-logo .blob').forEach(hop);
    if (!silent) { cap('Press a key to switch providers. <b>' + nm + ' is driving Lonora — the workspace stays.</b>'); beep(420 + Object.keys(PROV).indexOf(p) * 90, 0.08); }
  }
  if ($('#keys')) {
    $$('#keys .key').forEach(function (k) { k.addEventListener('click', function () { setProvider(k.getAttribute('data-prov')); }); });
    document.addEventListener('keydown', function (e) {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.target && e.target.isContentEditable) return;
      var map = { '1': 'claude', '2': 'codex', '3': 'gemini', '4': 'grok' };
      if (map[e.key]) setProvider(map[e.key]);
    });
    setProvider('codex', true);
  }

  /* voice dial */
  var dial = $('#dial'), dialPtr = $('#dialPtr'), dialTicks = $('#dialTicks');
  function setVoice(v, silent) {
    v = Math.max(0, Math.min(10, Math.round(v)));
    dial.setAttribute('aria-valuenow', v);
    dialPtr.style.transform = 'rotate(' + (-135 + v * 27) + 'deg)';
    $('#voiceVal').textContent = v;
    $('#voiceLbl').textContent = v === 0 ? 'volume · muted' : 'volume · listening';
    dial.parentNode.parentNode.classList.toggle('quiet', v === 0);
    $$('i', dialTicks).forEach(function (t, i) { t.classList.toggle('on', i <= v); });
    if (!silent) beep(240 + v * 45, 0.05);
  }
  if (dial) {
    for (var ti = 0; ti <= 10; ti++) { var tick = document.createElement('i'); tick.style.setProperty('--a', (-135 + ti * 27) + 'deg'); dialTicks.appendChild(tick); }
    setVoice(4, true);
    var dragging = false;
    function fromEvent(e) {
      var r = dial.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var ang = Math.atan2(e.clientX - cx, -(e.clientY - cy)) * 180 / Math.PI;
      ang = Math.max(-135, Math.min(135, ang));
      setVoice((ang + 135) / 27);
    }
    dial.addEventListener('pointerdown', function (e) { dragging = true; try { dial.setPointerCapture(e.pointerId); } catch (err) { } fromEvent(e); e.preventDefault(); });
    dial.addEventListener('pointermove', function (e) { if (dragging) fromEvent(e); });
    dial.addEventListener('pointerup', function () { dragging = false; });
    dial.addEventListener('pointercancel', function () { dragging = false; });
    dial.addEventListener('keydown', function (e) {
      var cur = Number(dial.getAttribute('aria-valuenow'));
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') { setVoice(cur + 1); e.preventDefault(); }
      if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') { setVoice(cur - 1); e.preventDefault(); }
    });
    var vs = 0, vEl = $('#voiceTime');
    setInterval(function () { if (state.paused) return; vs++; vEl.textContent = Math.floor(vs / 60) + ':' + ('0' + (vs % 60)).slice(-2); }, 1000);
  }

  /* tasks */
  var tasks = $$('#tasks .task'), taskRunBtn = $('#taskRun'), taskRunning = false;
  function taskUpdate() {
    var n = tasks.filter(function (t) { return t.classList.contains('done'); }).length;
    $('#taskProg').textContent = n + '/' + tasks.length;
    $('#taskFootTxt').textContent = n === tasks.length ? 'All done · same workspace' : '3 steps · same workspace';
    if (!taskRunning) { ledMode = 'idle'; if ($('#ledDesc')) $('#ledDesc').textContent = 'Idle. Running on ' + PROV[state.prov].name + '.'; }
  }
  if (tasks.length) {
    tasks.forEach(function (t) {
      t.addEventListener('click', function () {
        t.classList.toggle('done'); taskUpdate(); beep(t.classList.contains('done') ? 800 : 480, 0.05);
        if (t.classList.contains('done')) hop($('.mc-logo .blob'));
      });
    });
    taskUpdate();
    taskRunBtn.addEventListener('click', function () {
      if (taskRunning) return;
      taskRunning = true; taskRunBtn.textContent = 'running…';
      tasks.forEach(function (t) { t.classList.remove('done'); });
      taskUpdate(); ledMode = 'talk';
      tasks.forEach(function (t, i) {
        setTimeout(function () {
          t.classList.add('done'); beep(700 + i * 90, 0.07); hop($('.mc-logo .blob'));
          if ($('#ledDesc')) $('#ledDesc').textContent = 'Working: ' + $('.lb', t).textContent;
          cap('Lonora is running <b>' + esc($('.lb', t).textContent) + '</b> on ' + esc($('.who', t).textContent) + '.');
          if (i === tasks.length - 1) { taskRunning = false; taskRunBtn.textContent = '▶ Run all'; taskUpdate(); cap('All three tasks finished. <b>Lonora kept the same workspace.</b>'); }
        }, 600 + i * 750);
      });
    });
  }

  /* sockets / cable */
  var cable = $('#cablePath'), SOCK_X = { codex: 53, claude: 160, gemini: 267 }, SOCK_C = { codex: '#6d5df6', claude: '#f0742a', gemini: '#b1a4ff' };
  function plug(sock, silent) {
    $$('#sockets .socket').forEach(function (s) { s.classList.toggle('on', s.getAttribute('data-sock') === sock); });
    if (cable) { var x = SOCK_X[sock]; cable.setAttribute('d', 'M53 0 C 53 30, ' + x + ' 8, ' + x + ' 30'); cable.style.stroke = SOCK_C[sock]; }
    if ($('#chanName')) $('#chanName').textContent = 'Lonora is wired to ' + PROV[sock].name;
    if (!silent) { beep(360, 0.08); cap('Cable moved. <b>Lonora is now plugged into ' + PROV[sock].name + '.</b>'); hop($('#sockets .socket.on .hole')); }
  }
  if ($('#sockets')) {
    $$('#sockets .socket').forEach(function (s) { s.addEventListener('click', function () { plug(s.getAttribute('data-sock')); }); });
    plug('codex', true);
  }

  /* routines */
  var rout = { on: true, secs: 7 * 60 + 58 };
  function routRender() {
    var clk = $('#routClock'); if (!clk) return;
    var s = rout.secs, mm = Math.floor(s / 60), ss = s % 60;
    clk.textContent = ('0' + mm).slice(-2) + ':' + ('0' + ss).slice(-2);
    $('#routState').textContent = rout.on ? 'on' : 'paused';
    $('#routDesc').textContent = !rout.on ? 'Paused · resumes when you turn it on.' : (s > 0 ? 'Next run: Monday at 9:00 · runs on this computer.' : 'Running now · posting the report…');
  }
  if ($('#routSw')) {
    routRender();
    setInterval(function () {
      if (state.paused || !rout.on || rout.secs <= 0) return;
      rout.secs--; routRender();
      if (rout.secs === 0) { cap('<b>Weekly report is running.</b> Lonora is posting it to #launch.'); rout.secs = 7 * 60 + 58; setTimeout(routRender, 2600); }
    }, 1000);
    $('#routSw').addEventListener('click', function () {
      rout.on = !rout.on;
      this.classList.toggle('on', rout.on); this.setAttribute('aria-checked', rout.on ? 'true' : 'false');
      routRender(); beep(rout.on ? 640 : 400, 0.06);
      cap(rout.on ? '<b>Routine on.</b> Next run: Monday at 9:00.' : '<b>Routine paused.</b> Turn it back on any time.');
    });
  }

  /* pause / sound */
  var mPause = $('#mPause'), mSound = $('#mSound');
  var ICON_PAUSE = '<svg viewBox="0 0 16 16" fill="currentColor"><rect x="3.5" y="3" width="3" height="10" rx="1"/><rect x="9.5" y="3" width="3" height="10" rx="1"/></svg>';
  var ICON_PLAY = '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M4.5 3l8 5-8 5z"/></svg>';
  if (mPause) mPause.addEventListener('click', function () {
    state.paused = !state.paused;
    document.body.classList.toggle('paused', state.paused);
    mPause.innerHTML = state.paused ? ICON_PLAY : ICON_PAUSE;
    mPause.setAttribute('aria-pressed', state.paused ? 'true' : 'false');
    mPause.setAttribute('aria-label', state.paused ? 'Resume animations' : 'Pause animations');
    cap(state.paused ? '<b>Paused.</b> Press play to let the machine move again.' : 'Press a key to switch providers. <b>Your agent keeps its work.</b>');
  });
  if (mSound) mSound.addEventListener('click', function () {
    state.sound = !state.sound;
    mSound.setAttribute('aria-pressed', state.sound ? 'true' : 'false');
    if (state.sound) beep(600, 0.06);
    toast(state.sound ? 'Sound effects on' : 'Sound effects off');
  });

  /* ============ WHAT LONORA DOES ============ */
  /* 1. team chat */
  var TEAM = [
    { human: true, who: 'Maya', time: '9:12', text: 'The sign-in test fails on Safari. Lonora, can you take it?' },
    { sys: 'Lonora gave the task to a helper' },
    { color: 'violet', who: 'Lonora', time: '9:26', text: 'Fixed in session.ts. Grace, can you review it?' },
    { color: 'mint', who: 'Lonora', time: '9:31', text: 'Looks good. I merged it.' },
    { color: 'violet', who: 'Lonora', time: '9:32', text: 'Thanks. I closed the issue.' }
  ];
  var teamRun = 0;
  function runTeam() {
    var box = $('#teamChat'); if (!box) return;
    var run = ++teamRun, timers = [];
    box.innerHTML = '';
    TEAM.forEach(function (m, i) {
      timers.push(setTimeout(function () {
        if (run !== teamRun) return;
        var html;
        if (m.sys) html = '<div class="crow" style="color:rgba(255,255,255,.45);padding-left:30px">↳ ' + esc(m.sys) + '</div>';
        else if (m.human) html = '<div class="crow me"><span class="av" style="background:#f2d6c8;color:#5a2e1a">M</span><div class="bd"><div class="hd"><b>' + esc(m.who) + '</b><span>' + esc(m.time) + '</span></div><div class="tx">' + esc(m.text) + '</div></div></div>';
        else html = '<div class="crow"><i class="blob blob-xs" data-color="' + m.color + '" data-face="happy"></i><div class="bd"><div class="hd"><b>' + esc(m.who) + '</b><span>' + esc(m.time) + '</span></div><div class="tx">' + esc(m.text) + '</div></div></div>';
        box.insertAdjacentHTML('beforeend', html); hydrate(box);
      }, 300 + i * 700));
    });
  }
  if ($('#teamChat')) {
    var teamObs = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { runTeam(); teamObs.disconnect(); } }); }, { threshold: 0.3 });
    teamObs.observe($('#teamChat'));
    $('#teamReplay').addEventListener('click', function () { runTeam(); beep(560, 0.05); });
  }

  /* 2. providers */
  var MQ = [['Claude', '#f0742a'], ['Codex', '#e9c7a8'], ['Gemini', '#8b7bf7'], ['Grok', '#e6e6ea'], ['OpenCode', '#3ddc97'], ['Cursor', '#9aa0ff'], ['Cline', '#ffb13c'], ['Muse Code', '#f06fb4'], ['Pi', '#4aa8ff'], ['Mercury', '#cfd6e6'], ['Ollama', '#e6e6ea'], ['LM Studio', '#7b6cf6']];
  if ($('#mq1')) {
    var mqHTML = MQ.concat(MQ).map(function (p) { return '<span class="pchip"><i style="background:' + p[1] + '"></i>' + p[0] + '</span>'; }).join('');
    $('#mq1').innerHTML = mqHTML; $('#mq2').innerHTML = mqHTML;
    var PCH = [['claude', 'Claude', '#f0742a'], ['codex', 'Codex', '#f4f4f5'], ['gemini', 'Gemini', '#8b7bf7'], ['grok', 'Grok', '#e6e6ea'], ['opencode', 'OpenCode', '#3ddc97'], ['ollama', 'Ollama', '#e6e6ea']];
    var chips = $('#provChips');
    chips.innerHTML = PCH.map(function (p, i) { return '<button class="chip chip-dark' + (i === 0 ? ' on' : '') + '" type="button" data-pch="' + p[0] + '"><i style="background:' + p[2] + ';border-radius:50%"></i>' + p[1] + '</button>'; }).join('');
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pch]'); if (!b) return;
      $$('[data-pch]', chips).forEach(function (x) { x.classList.toggle('on', x === b); });
      var nm = b.textContent.trim();
      $('#provNote').innerHTML = 'Lonora will use <b style="color:#fff">' + esc(nm) + '</b> with the plan you already have.';
      beep(500, 0.05);
    });
  }

  /* 3. stored */
  var storeSeg = $('#storeSeg');
  if (storeSeg) {
    storeSeg.addEventListener('click', function (e) {
      var b = e.target.closest('[data-store-mode]'); if (!b) return;
      $$('button', storeSeg).forEach(function (x) { x.classList.toggle('on', x === b); });
      var mode = b.getAttribute('data-store-mode');
      var txt = mode === 'computer' ? 'On this computer' : 'On your cloud VM';
      $$('[data-storeval]').forEach(function (v) { v.innerHTML = txt + ' <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.5l2.2 2.2L9.5 3.5"/></svg>'; });
      $('#storeCopy').textContent = mode === 'computer'
        ? 'Workspaces, conversations, files and browser data stay on the computer that runs Lonora, not on our servers.'
        : 'On a cloud VM, the same workspaces, conversations, files and browser data live on your own server — always on, 24/7.';
      beep(540, 0.05);
    });
    $$('.plist-row[data-store]').forEach(function (r) { r.addEventListener('click', function () { r.classList.toggle('on'); beep(480, 0.04); }); });
  }

  /* 4. workflows */
  var wfNodes = $$('#wf .wf-node');
  function wfReset() {
    wfNodes.forEach(function (n, i) { n.classList.remove('done', 'on'); n.querySelector('.stt').textContent = i === 0 ? 'scheduled' : 'queued'; });
    var ap = $('#wfApprove');
    ap.querySelector('small').textContent = 'Post the report?';
    ap.innerHTML = '<div><b>Approval</b><small>Post the report?</small></div><div class="acts"><button class="btn btn-xs btn-ghost" type="button" id="wfDismiss">Dismiss</button><button class="btn btn-xs btn-white" type="button" id="wfApproveBtn">Approve</button></div>';
    wfBind();
  }
  function wfBind() {
    var ap = $('#wfApprove');
    var ok = $('#wfApproveBtn', ap), no = $('#wfDismiss', ap);
    if (ok) ok.addEventListener('click', function () {
      ap.querySelector('small').textContent = 'Approved · posted to #launch';
      ap.querySelector('.acts').innerHTML = '<span style="font-size:12px;font-weight:650;color:#58e09b">✓ Approved</span>';
      trackWebhook('approval.resolved', { surface: 'desktop-app', decision: 'allow', title: 'Post the report?' });
      hop($('.mc-logo .blob')); beep(760, 0.08); toast('Report approved and posted to #launch');
    });
    if (no) no.addEventListener('click', function () {
      ap.querySelector('small').textContent = 'Dismissed · nothing was posted';
      ap.querySelector('.acts').innerHTML = '<span style="font-size:12px;font-weight:650;color:rgba(255,255,255,.55)">Dismissed</span>';
      trackWebhook('approval.resolved', { surface: 'desktop-app', decision: 'deny', title: 'Post the report?' });
      beep(380, 0.06);
    });
  }
  if ($('#wf')) {
    wfBind();
    wfNodes.forEach(function (n) { n.addEventListener('click', function () { n.classList.toggle('on'); }); });
    $('#wfRun').addEventListener('click', function () {
      wfReset(); ledMode = 'talk';
      var labels = ['triggered', 'done', 'done', 'done'];
      wfNodes.forEach(function (n, i) {
        setTimeout(function () {
          n.classList.add('done'); n.querySelector('.stt').textContent = labels[i]; beep(620 + i * 80, 0.06);
          if (i === wfNodes.length - 1) { ledMode = 'idle'; $('#wfApprove').classList.add('on'); }
        }, 450 + i * 650);
      });
    });
  }

  /* 5. multiplayer */
  if ($('#mpInvite')) {
    $('#mpInvite').addEventListener('click', function () {
      var pop = $('#invitePop'); pop.hidden = !pop.hidden; beep(540, 0.05);
      if (!pop.hidden) $('#inviteLink').select();
    });
    $('#inviteCopy').addEventListener('click', function () {
      var inp = $('#inviteLink');
      try { inp.select(); document.execCommand('copy'); } catch (e) { }
      if (navigator.clipboard) navigator.clipboard.writeText(inp.value).catch(function () { });
      toast('Invite link copied'); beep(700, 0.06);
      setTimeout(function () { $('#invitePop').hidden = true; }, 1300);
    });
  }

  /* 6. provider switch log */
  var PV = {
    codex: { color: 'violet', name: 'Codex', text: 'I read the billing code. Six tables use it. Move them to their own schema?' },
    claude: { color: 'amber', name: 'Claude Code', text: 'I continue from the billing migration. Next is its test.' },
    gemini: { color: 'sky', name: 'Gemini', text: 'Migration applied and tests pass. Workspace and history kept.' }
  };
  function pvAdd(p) {
    var d = PV[p], log = $('#pvLog');
    log.insertAdjacentHTML('beforeend', '<div class="pvmsg"><b><i style="background:' + (p === 'codex' ? '#a99bff' : p === 'claude' ? '#ff9a5c' : '#4aa8ff') + '"></i>' + d.name + ' · Lonora</b>' + esc(d.text) + '</div>');
    while (log.children.length > 3) log.removeChild(log.firstElementChild);
    var pb = $('#provBlob'); pb.setAttribute('data-color', d.color.value || d.color); hop(pb);
    $$('#provSeg button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-pv') === p); });
    beep(560, 0.06);
  }
  if ($('#provSeg')) {
    pvAdd('claude');
    $('#provSeg').addEventListener('click', function (e) { var b = e.target.closest('[data-pv]'); if (b) pvAdd(b.getAttribute('data-pv')); });
  }

  /* ============ TEAMS STACK ============ */
  var teamIdx = 0, teamsTimer = null, teamsHold = false;
  function setTeam(i) {
    teamIdx = (i + 4) % 4;
    $$('#teamsList button').forEach(function (b) {
      var on = Number(b.getAttribute('data-team')) === teamIdx;
      b.classList.toggle('on', on);
      var bar = b.querySelector('.bar i');
      bar.style.animation = 'none'; void bar.offsetWidth;
      if (on) bar.style.animation = '';
    });
    $$('#teamsStack .tcard').forEach(function (c) {
      var idx = Number(c.getAttribute('data-i'));
      c.setAttribute('data-pos', String((idx - teamIdx + 4) % 4));
    });
  }
  if ($('#teamsStack')) {
    setTeam(0);
    $$('#teamsList button').forEach(function (b) { b.addEventListener('click', function () { setTeam(Number(b.getAttribute('data-team'))); beep(520, 0.05); restartTeamsTimer(); }); });
    $$('#teamsStack .tcard').forEach(function (c) { c.addEventListener('click', function () { if (c.getAttribute('data-pos') === '0') return; setTeam(Number(c.getAttribute('data-i'))); restartTeamsTimer(); }); });
    function restartTeamsTimer() { clearInterval(teamsTimer); teamsTimer = setInterval(function () { if (!teamsHold && !state.paused && !document.hidden) setTeam(teamIdx + 1); }, 5000); }
    var stack = $('#teamsStack'), list = $('#teamsList');
    [stack, list].forEach(function (el) { el.addEventListener('mouseenter', function () { teamsHold = true; }); el.addEventListener('mouseleave', function () { teamsHold = false; }); });
    restartTeamsTimer();
  }

  /* ============ FAQ accordion ============ */
  $$('#faqList details').forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) $$('#faqList details').forEach(function (o) { if (o !== d && o.open) o.open = false; });
    });
  });

  /* ============ COMPARE ============ */
  var RIVALS = ['Grok Bot', 'Hermes Agent', 'Muse', 'OpenClaw', 'Claude Cowork', 'ChatGPT dots', 'Manus', 'Devin', 'Paperclip', 'Viktor', 'Instinct'];
  var RIVAL_INFO = [
    ['Cloud only', 'Single agent', 'Extra subscription', '$20 / mo'],
    ['Cloud only', 'Single agent', 'Extra subscription', 'Free + own server'],
    ['Cloud only', 'Team of agents', 'Extra subscription', '$30 / mo'],
    ['Self-hosted', 'Single agent', 'Bring your own key', '$0 + own server'],
    ['Cloud only', 'Single agent', 'Claude only', '$20 / mo'],
    ['Cloud only', 'Single agent', 'ChatGPT only', '$20 / mo'],
    ['Cloud only', 'Team of agents', 'Extra subscription', '$39 / mo'],
    ['Cloud only', 'Team of agents', 'Extra subscription', '$20 / mo'],
    ['Cloud only', 'Single agent', 'Extra subscription', '$15 / mo'],
    ['Cloud only', 'Single agent', 'Extra subscription', '$25 / mo'],
    ['Desktop app', 'Single agent', 'Extra subscription', '$20 / mo']
  ];
  var cmpGrid = $('#cmpGrid'), cmpModal = $('#cmpModal');
  if (cmpGrid) {
    cmpGrid.innerHTML = RIVALS.map(function (r, i) {
      return '<button class="cmp" type="button" data-c="' + i + '" data-rival="' + i + '"><span class="duo">' + blob('violet', 'happy') + '<span class="rr">×</span></span><span><b>Lonora vs ' + esc(r) + '</b><small>See the short comparison</small></span><span class="go">Compare →</span></button>';
    }).join('');
    hydrate(cmpGrid);
    cmpGrid.addEventListener('click', function (e) { var b = e.target.closest('[data-rival]'); if (b) openCmp(Number(b.getAttribute('data-rival'))); });
  }
  function openCmp(i) {
    var info = RIVAL_INFO[i], r = RIVALS[i];
    $('#cmpTitle').textContent = 'Lonora vs ' + r;
    $('#cmpTable').innerHTML = '<tr><td></td><td><b>Lonora</b></td><td><b>' + esc(r) + '</b></td></tr>' +
      '<tr><td>Runs on your computer</td><td class="yes">✓ Yes</td><td class="' + (info[0] === 'Cloud only' ? 'no' : '') + '">' + esc(info[0]) + '</td></tr>' +
      '<tr><td>Team of AI agents</td><td class="yes">✓ Yes</td><td class="' + (info[1] === 'Single agent' ? 'no' : '') + '">' + esc(info[1]) + '</td></tr>' +
      '<tr><td>Uses the AI plan you pay for</td><td class="yes">✓ Yes</td><td class="' + (/Extra|only/.test(info[2]) ? 'no' : '') + '">' + esc(info[2]) + '</td></tr>' +
      '<tr><td>Price for personal use</td><td class="yes">$0</td><td class="' + (info[3] === '$0 + own server' ? '' : 'no') + '">' + esc(info[3]) + '</td></tr>';
    cmpModal.classList.add('open');
    $('#cmpClose').focus();
  }
  function closeCmp() { if (cmpModal) cmpModal.classList.remove('open'); }
  if (cmpModal) {
    $('#cmpClose').addEventListener('click', closeCmp);
    cmpModal.addEventListener('click', function (e) { if (e.target === cmpModal) closeCmp(); });
  }

  /* ============ DOWNLOAD ============ */
  var DL_ICONS = { macos: '', windows: '', linux: '', iphone: '', android: '', chrome: '' };
  var DL_INFO = {
    macos: '<b>macOS 13 or newer</b> · Apple silicon and Intel. Open the <code>.dmg</code>, drag Lonora to Applications, then start it. Needs 4 GB RAM. Agents keep running while the Mac is awake.',
    windows: '<b>Windows 10 or newer</b> · x64. Run the installer and start <code>Lonora.exe</code>. Works with WSL if your tools live there. Needs 4 GB RAM.',
    linux: '<b>Linux x64</b> · AppImage. Make it executable: <code>chmod +x Lonora.AppImage</code> then run <code>./Lonora.AppImage</code>. Needs <code>libwebkit2gtk</code> on minimal systems.',
    iphone: '<b>iPhone · iOS 17 or newer</b>. Get Lonora on the App Store, then pair it with the computer or cloud VM that runs your agents. Approvals and replies arrive on your Lock Screen.',
    android: '<b>Android 10 or newer</b>. Get it on Google Play or install the APK. Pair it with the computer or cloud VM that runs your agents, then talk or type from anywhere.'
  };
  function setDlTab(pl) {
    if (pl === 'chrome') pl = 'windows';
    $$('#dlTabs button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-dltab') === pl); });
    $('#dlPanel').innerHTML = DL_INFO[pl] || '';
    $$('#dlGrid .dl-card').forEach(function (c) { c.classList.toggle('sel', c.getAttribute('data-pl') === pl); });
  }
  function gotoDownload(pl) {
    var target = $('#download'); if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setDlTab(pl || 'windows');
  }
  function fakeDownload(pl) {
    var names = PL_NAMES, nm = names[pl] || 'Lonora';
    var txt = 'Lonora for ' + nm + '\n====================\n\nThis is the interactive Lonora demo page.\nThe real installer for ' + nm + ' ships from the Lonora build pipeline.\n\nTry the live previews on the page: the agent machine, the phone chat, the avatar studio and the Lock Screen.\n';
    try {
      var b = new Blob([txt], { type: 'text/plain' }), a = document.createElement('a');
      a.href = URL.createObjectURL(b); a.download = 'Lonora-' + pl + '-README.txt';
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 600);
    } catch (e) { }
    toast('Download started — Lonora for ' + nm + ' (demo file)'); beep(680, 0.08);
  }
  if ($('#dlGrid')) {
    var DL_EMO = { macos: '🍎', windows: '🪟', linux: '🐧', iphone: '📱', android: '🤖', chrome: '🌐' };
    $$('#dlGrid .dl-card').forEach(function (c) { var ico = c.querySelector('.ico'); if (ico) ico.textContent = DL_EMO[c.getAttribute('data-pl')] || '⬇'; });
    setDlTab('macos');
    $('#dlTabs').addEventListener('click', function (e) { var b = e.target.closest('[data-dltab]'); if (b) { setDlTab(b.getAttribute('data-dltab')); beep(520, 0.04); } });
    $('#dlGrid').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-dlfile]'), card = e.target.closest('.dl-card');
      if (btn) { fakeDownload(btn.getAttribute('data-dlfile')); setDlTab(btn.getAttribute('data-dlfile')); }
      else if (card) { setDlTab(card.getAttribute('data-pl')); }
    });
  }
  /* ============ PHONE APP (Lonora Chat) ============ */
  var P_AGENTS = [
    { id: 'mint', face: 'happy', role: 'main' },
    { id: 'sky', face: 'flat', role: 'research' },
    { id: 'violet', face: 'wink', role: 'helpers' }
  ];
  var P_THREADS = [
    {
      id: 'lisbon', em: '✈️', pin: true, title: 'Lisbon weekend', preview: '4 flights under €180, carry-on.', time: '9:18 AM', dot: true,
      chat: [
        { t: 'ai', text: 'Held the Friday flight for €162 and the hotel in Príncipe Real.' },
        { t: 'me', text: 'Book the Friday 7:10 AM flight to Lisbon for €162?' },
        { t: 'appr', title: 'Book the Friday 7:10 AM flight to Lisbon for €162?', sub: 'TAP · Lisbon → 10:18 AM', allow: 'Allow', deny: 'Deny', allowText: 'Booked. Window seat, 7:10 AM Friday.', denyText: 'Skipped. I’ll keep watching the price.' }
      ],
      quick: ['Show seats', 'Check the hotel', 'What about bags?']
    },
    {
      id: 'dinner', em: '🍝', pin: true, title: 'Dinner ideas for the week', preview: 'Lemon orzo Tuesday, tray bake Thursday.', time: '9:02 AM',
      chat: [
        { t: 'me', text: 'Plan dinners for the week, something quick.' },
        { t: 'ai', text: 'Lemon orzo Tuesday, tray bake Thursday, and a soup for Friday. Shopping list is ready.' }
      ],
      quick: ['Add a shopping list', 'Swap Tuesday', 'Something faster']
    },
    {
      id: 'brief', em: '☀️', title: 'Morning brief', preview: 'A clear afternoon, and the beta ships Friday.', time: '7:30 AM',
      chat: [
        { t: 'work', text: 'Reading calendar and weather' },
        { t: 'ai', text: 'Three meetings today, and rain after 4 PM. The beta ships Friday.' }
      ],
      quick: ['Move the 3 PM', 'Add my run', 'Summarize inbox']
    },
    {
      id: 'herbs', em: '🪴', title: 'Balcony herbs', preview: 'Basil likes the morning sun. Pinch the tops weekly.', time: 'Yesterday',
      chat: [
        { t: 'me', text: 'Will basil do well on a south-facing balcony?' },
        { t: 'ai', text: 'Morning sun is ideal. Keep the soil damp and pinch the top leaves each week.' }
      ],
      quick: ['Set a watering reminder', 'Which herbs?']
    },
    {
      id: 'oct', em: '⚡️', title: 'October electricity bill', preview: 'Why did our bill jump in October?', time: 'Yesterday',
      chat: [
        { t: 'me', text: 'Why did our electricity bill jump in October?' },
        { t: 'work', text: 'Reading the October bill · 1m 30s' },
        { t: 'ai', text: 'Your October bill is €186.40, up 32% from September. A space heater added 210 kWh. Turning it off at night saves about €38 a month.' }
      ],
      quick: ['Set a reminder', 'Compare plans', 'Show the chart']
    },
    {
      id: 'invoices', em: '🧾', title: 'Invoices to PDF', preview: 'Merged 12 invoices into one file.', time: 'Mon',
      chat: [
        { t: 'me', text: 'Merge the October invoices into one PDF.' },
        { t: 'work', text: 'Merging 12 invoices' },
        { t: 'ai', text: 'Done. 12 invoices are in invoices-oct.pdf, €2,418 total. I saved it to your library.' }
      ],
      quick: ['Open the file', 'Split by client']
    },
    {
      id: 'launch', em: '🚀', title: 'Studio website launch', preview: 'Domain connected. Ready for your review.', time: '9:12 AM',
      chat: [
        { t: 'me', text: 'Is the new studio site ready?' },
        { t: 'ai', text: 'Domain connected. The staging site is ready for your review — the launch checklist is 4 of 5 done.' }
      ],
      quick: ['Open preview', 'Publish']
    }
  ];
  var P_NEW = { id: 'new', em: '✨', title: 'New chat', preview: '', time: 'now', chat: [{ t: 'ai', text: 'Hi, I’m Lonora. What can I do for you?' }], quick: ['Plan my day', 'Summarize my inbox', 'Draft a reply'] };
  var pState = { agent: 0, thread: null, view: 'chats', pinOnly: false, current: null };
  var pPhone = $('#mPhone');

  function pThreads() { return { new: P_NEW } && P_THREADS; }
  function pGetThread(id) { if (id === 'new') return P_NEW; return P_THREADS.filter(function (t) { return t.id === id; })[0]; }

  function renderPAgents() {
    var box = $('#pAgents'); if (!box) return;
    box.innerHTML = P_AGENTS.map(function (a, i) {
      return '<button class="agent-f' + (i === pState.agent ? ' on' : '') + '" type="button" data-agent="' + i + '" title="Lonora · ' + a.role + '">' + blob(a.id, a.face) + '<span>Lonora</span></button>';
    }).join('');
    hydrate(box);
  }
  function threadHTML(t) {
    return '<button class="thread" type="button" data-thread="' + t.id + '"><span class="em">' + t.em + '<i class="blob" data-color="mint" data-face="happy"></i></span><span class="tx"><span class="tt"><b>' + esc(t.title) + '</b><time>' + (t.dot ? '<span class="udot"></span>' : '') + esc(t.time) + '</time></span><span class="ss">' + esc(t.preview) + '</span></span></button>';
  }
  function renderPThreads() {
    var box = $('#pThreads'); if (!box) return;
    var pinned = P_THREADS.filter(function (t) { return t.pin; });
    var recent = P_THREADS.filter(function (t) { return !t.pin; });
    if (pState.pinOnly) box.innerHTML = pinned.map(threadHTML).join('');
    else box.innerHTML = '<div class="plabel">Pinned</div>' + pinned.map(threadHTML).join('') + '<div class="plabel">Recent</div>' + recent.map(threadHTML).join('');
    hydrate(box);
  }
  function pMsgHTML(m, i) {
    if (m.t === 'me') return '<div class="prow me"><div class="pbub">' + esc(m.text) + '</div></div>';
    if (m.t === 'work') return '<div class="prow ai"><div class="pwork"><span class="shim">' + esc(m.text) + '</span></div></div>';
    if (m.t === 'appr') {
      if (m.resolved) return '<div class="prow ai"><div class="papproval" style="border-color:#bfe9d2"><div class="pt">' + esc(m.title) + '</div><div class="ps" style="color:#0e9f5d;font-weight:650;margin-top:8px">✓ ' + esc(m.resolved) + '</div></div></div>';
      return '<div class="prow ai"><div class="papproval"><div class="pt">' + esc(m.title) + '</div><div class="ps">' + esc(m.sub || '') + '</div><div class="pa"><button type="button" data-pappr="deny" data-i="' + i + '">' + esc(m.deny || 'Deny') + '</button><button type="button" class="pri" data-pappr="allow" data-i="' + i + '">' + esc(m.allow || 'Allow') + '</button></div></div></div>';
    }
    return '<div class="prow ai"><div class="pbub">' + esc(m.text) + '</div></div>';
  }
  function renderPChat() {
    var th = pState.current; if (!th) return;
    $('#pMsgs').innerHTML = '<div style="text-align:center;font-size:10.5px;color:var(--pmut);font-weight:550;padding:4px 0 6px">Today 9:41</div>' + th.chat.map(pMsgHTML).join('');
    var q = $('#pQuick');
    q.innerHTML = (th.quick || []).map(function (x) { return '<button type="button">' + esc(x) + '</button>'; }).join('');
    $('#pCapBlob').setAttribute('data-color', P_AGENTS[pState.agent].id);
    $('#pCapBlob').setAttribute('data-face', P_AGENTS[pState.agent].face);
    var box = $('#pMsgs'); requestAnimationFrame(function () { box.scrollTop = box.scrollHeight; });
  }
  function openPThread(id) {
    var th = pGetThread(id); if (!th) return;
    pState.thread = id; pState.current = th;
    renderPChat(); pShow('chat'); beep(540, 0.05);
  }
  function pReply(th, text) {
    var t = text.toLowerCase();
    if (/seat/.test(t)) return 'Row 14 has a window seat free — I can hold it for you.';
    if (/bag|carry/.test(t)) return 'Carry-on is included on this fare. A checked bag is €28.';
    if (/hotel/.test(t)) return 'The hotel in Príncipe Real is held until Friday with free cancellation.';
    if (/price|cheap|cost/.test(t)) return 'Prices are steady this morning. I’ll ping you if the flight drops.';
    if (/chart/.test(t)) return 'Opened the usage chart: the heater is 62% of the increase.';
    if (th.id === 'oct') return 'I checked the meter data again — the space heater is still the biggest change.';
    if (/\?$/.test(text.trim())) return 'Good question — I checked, and everything is on track.';
    return 'Done — I’ve added that to this chat.';
  }
  function pSend(text) {
    var th = pState.current; if (!th || !text || !text.trim()) return;
    text = text.trim();
    th.chat.push({ t: 'me', text: text });
    trackWebhook('chat.message.sent', { surface: 'mobile-app', conversation: th.id, text: text });
    renderPChat(); beep(620, 0.05);
    var box = $('#pMsgs');
    var typ = document.createElement('div'); typ.className = 'prow ai'; typ.innerHTML = '<div class="pwork"><span class="shim">Thinking</span></div>';
    box.appendChild(typ); box.scrollTop = box.scrollHeight;
    setTimeout(function () {
      typ.remove();
      var reply = { t: 'ai', text: pReply(th, text) };
      th.chat.push(reply); renderPChat();
      hop($('#pCapBlob')); hop($('#pFab .blob')); beep(760, 0.07);
    }, 950);
  }
  function pShow(view) {
    pState.view = view;
    var map = { chats: 'pvChats', chat: 'pvChat', auto: 'pvAuto', set: 'pvSet' };
    Object.keys(map).forEach(function (k) { var el = $('#' + map[k]); if (el) el.hidden = (k !== view); });
    var tabKey = view === 'chat' ? 'chats' : view;
    $$('#pTabs .ptab').forEach(function (t) { t.classList.toggle('on', t.getAttribute('data-ptab') === tabKey); });
    if (view === 'chats') renderPThreads();
    moveHl();
  }
  function moveHl() {
    var bar = $('#pTabs .bar'), on = $('#pTabs .ptab.on'), hl = $('#pTabHl'); if (!bar || !on || !hl) return;
    var r = on.getBoundingClientRect(), br = bar.getBoundingClientRect();
    if (r.width) { hl.style.left = (r.left - br.left) + 'px'; hl.style.width = r.width + 'px'; }
  }
  /* phone automations + settings data */
  var P_AUTO = [
    { id: 'cleaning', em: '🏡', title: 'Bookings and cleaning', sub: 'Every day at 8:00 AM', on: true },
    { id: 'brief', em: '☀️', title: 'Morning brief', sub: 'Every weekday at 7:30 AM', on: true },
    { id: 'sweep', em: '📥', title: 'Inbox sweep', sub: 'Every weekday at 7:00 AM', on: true, fail: 'Last run failed. Gmail’s sign-in expired.' }
  ];
  function renderPAuto() {
    var box = $('#pAutoList'); if (!box) return;
    box.innerHTML = P_AUTO.map(function (a, i) {
      return '<div class="pauto' + (a.on ? '' : ' paused') + '" data-pauto="' + i + '"><span class="em">' + a.em + '</span><div class="tx"><b>' + esc(a.title) + '</b><small>' + esc(a.on ? a.sub : 'Paused · tap to resume') + '</small>' +
        (a.fail && a.on ? '<div class="state" style="display:flex;gap:5px;align-items:center;font-size:11px;color:#d92d20;font-weight:600;margin-top:5px">⚠ ' + esc(a.fail) + '</div><button class="fix" type="button" data-pafix="' + i + '">Ask Lonora to fix it</button>' : '') +
        '</div><span class="sw' + (a.on ? ' on' : '') + '" role="switch" aria-checked="' + (a.on ? 'true' : 'false') + '" tabindex="0" data-pasw="' + i + '"></span></div>';
    }).join('');
  }
  if (pPhone) {
    renderPAgents(); renderPThreads(); renderPAuto();
    pShow('chats');
    $('#pAgents').addEventListener('click', function (e) {
      var b = e.target.closest('[data-agent]'); if (!b) return;
      pState.agent = Number(b.getAttribute('data-agent')); renderPAgents();
      toast('Lonora · ' + P_AGENTS[pState.agent].role + ' agent selected'); beep(560, 0.05);
    });
    $('#pThreads').addEventListener('click', function (e) { var b = e.target.closest('[data-thread]'); if (b) openPThread(b.getAttribute('data-thread')); });
    $('#pBack').addEventListener('click', function () { pShow('chats'); });
    $('#pSearchBtn').addEventListener('click', function () {
      pState.pinOnly = !pState.pinOnly; renderPThreads();
      this.style.background = pState.pinOnly ? '#111' : ''; this.style.color = pState.pinOnly ? '#fff' : '';
      toast(pState.pinOnly ? 'Showing pinned chats' : 'Showing all chats');
    });
    $('#pNewBtn').addEventListener('click', function () { openPThread('new'); });
    $('#pFab').addEventListener('click', function () { openPThread('new'); hop($('#pFab .blob')); });
    $('#pInfo').addEventListener('click', function () { toast('Lonora · ' + P_AGENTS[pState.agent].role + ' agent · model: Claude'); });
    $('#pCap').addEventListener('click', function () { toast('Lonora · synced with your Mac'); hop($('#pCapBlob')); });
    $('#pForm').addEventListener('submit', function (e) { e.preventDefault(); var inp = $('#pInput'); pSend(inp.value); inp.value = ''; });
    $('#pQuick').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) pSend(b.textContent); });
    $('#pMsgs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-pappr]'); if (!b) return;
      var th = pState.current, m = th.chat[Number(b.getAttribute('data-i'))]; if (!m) return;
      m.resolved = b.getAttribute('data-pappr') === 'allow' ? m.allowText : m.denyText;
      trackWebhook('approval.resolved', { surface: 'mobile-app', decision: b.getAttribute('data-pappr') === 'allow' ? 'allow' : 'deny', title: m.title || '' });
      renderPChat(); beep(b.getAttribute('data-pappr') === 'allow' ? 780 : 400, 0.07);
      if (b.getAttribute('data-pappr') === 'allow') { hop($('#pCapBlob')); toast('Approved — Lonora is on it'); }
    });
    $$('#pTabs .ptab').forEach(function (t) {
      t.addEventListener('click', function () {
        var k = t.getAttribute('data-ptab'); pShow(k === 'chats' ? 'chats' : k); beep(520, 0.04); requestAnimationFrame(moveHl);
      });
    });
    $('#pThemeSeg').addEventListener('click', function (e) {
      var b = e.target.closest('[data-pth]'); if (!b) return;
      $$('button', this).forEach(function (x) { x.classList.toggle('on', x === b); });
      pPhone.setAttribute('data-theme', b.getAttribute('data-pth')); beep(520, 0.04);
    });
    $('#pLayoutSeg').addEventListener('click', function (e) {
      var b = e.target.closest('[data-play]'); if (!b) return;
      $$('button', this).forEach(function (x) { x.classList.toggle('on', x === b); });
      $('#pThreads').setAttribute('data-layout', b.getAttribute('data-play'));
    });
    $('#pPrevSeg').addEventListener('click', function (e) {
      var b = e.target.closest('[data-prev]'); if (!b) return;
      $$('button', this).forEach(function (x) { x.classList.toggle('on', x === b); });
      $('#pThreads').setAttribute('data-prev', b.getAttribute('data-prev'));
    });
    $$('[data-psw]').forEach(function (s) {
      s.addEventListener('click', function () { var on = s.classList.toggle('on'); s.setAttribute('aria-checked', on ? 'true' : 'false'); beep(on ? 640 : 400, 0.05); });
    });
    $('#pAutoNew').addEventListener('click', function () { toast('New automation — pick a trigger in the full app'); });
    $('#pAutoList').addEventListener('click', function (e) {
      var fix = e.target.closest('[data-pafix]');
      if (fix) {
        var a = P_AUTO[Number(fix.getAttribute('data-pafix'))];
        a.fail = null; renderPAuto(); toast('Lonora reconnected Gmail. Tomorrow’s sweep will run.'); beep(760, 0.07); return;
      }
      var sw = e.target.closest('[data-pasw]');
      if (sw) {
        var it = P_AUTO[Number(sw.getAttribute('data-pasw'))]; it.on = !it.on; renderPAuto();
        toast(it.on ? 'Automation resumed' : 'Automation paused'); beep(it.on ? 640 : 400, 0.05);
      }
    });
    window.addEventListener('resize', moveHl);
    window.addEventListener('load', function () { setTimeout(moveHl, 200); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(moveHl, 50); });
  }

  /* ============ MAC WINDOW ============ */
  var MAC_ITEMS = [
    { id: 'japan', pin: true, em: '✈️', title: 'Two weeks in Japan', sub: 'Trip budget · €240 to spare', time: 'Now' },
    { id: 'flight', pin: true, em: '✈️', title: 'Japan flight watch', sub: 'Checking our dates', time: 'Working' },
    { id: 'studio', em: '🚀', title: 'Studio website launch', sub: 'Domain connected. Ready for your review.', time: '9:12 AM' },
    { id: 'subs', em: '📊', title: 'Monthly subscriptions', sub: 'Two renewals worth a look', time: '9:00 AM' },
    { id: 'brief', em: '☀️', title: 'Morning brief', sub: 'A clear afternoon, and the beta ships Friday.', time: '7:30 AM' },
    { id: 'race', em: '🏃', title: 'Race weekend notes', sub: 'Your last three laps, compared', time: 'Yesterday' }
  ];
  var MAC_CHATS = {
    japan: { msgs: [{ me: 1, text: 'Where are we with Japan? Can you show me the budget?' }, { me: 0, text: 'Two weeks, three cities. We’re €240 under your budget, with flights and stays still estimated.' }], rich: true },
    flight: { msgs: [{ me: 1, text: 'Are the dates still the cheapest?' }, { me: 0, text: 'Watching 14–28 March. Prices dipped €32 this morning — I’ll hold if they drop again.' }] },
    studio: { msgs: [{ me: 1, text: 'Is the new site ready?' }, { me: 0, text: 'Domain connected. Ready for your review — the staging link is pinned.' }] },
    subs: { msgs: [{ me: 1, text: 'Anything renewing that I should check?' }, { me: 0, text: 'Two renewals worth a look: cloud storage (€59/yr) and a design tool (€96/yr).' }] },
    brief: { msgs: [{ me: 1, text: 'Morning brief' }, { me: 0, text: 'A clear afternoon, and the beta ships Friday. Three meetings before noon.' }] },
    race: { msgs: [{ me: 1, text: 'Compare my last three laps' }, { me: 0, text: '5:42, 5:38, 5:31. You’re fastest on the second half — 8 seconds gained since week one.' }] }
  };
  var macActive = 'japan';
  function renderMac() {
    var side = $('#macSide'), main = $('#macMain'); if (!side) return;
    var pinned = MAC_ITEMS.filter(function (i) { return i.pin; }), recent = MAC_ITEMS.filter(function (i) { return !i.pin; });
    side.innerHTML = '<div class="ttl">Chats</div>' + pinned.concat(recent).map(function (it) {
      return '<button class="mac-side-item' + (it.id === macActive ? ' on' : '') + '" type="button" data-mac="' + it.id + '"><span class="em">' + it.em + '</span><span class="tx"><span class="tt">' + esc(it.title) + '</span><span class="ss">' + esc(it.sub) + '</span></span><time>' + esc(it.time) + '</time></button>';
    }).join('');
    var c = MAC_CHATS[macActive], item = MAC_ITEMS.filter(function (i) { return i.id === macActive; })[0];
    var html = '<div class="chat-head">' + blob('mint', 'happy', 'blob-xs') + ' ' + esc(item.title) + '<span class="tag">' + (item.time === 'Working' ? 'Working' : 'Lonora') + '</span></div>';
    html += c.msgs.map(function (m) {
      if (m.me) return '<div class="prow me"><div class="pbub">' + esc(m.text) + '</div></div>';
      return '<div class="prow ai"><div class="pbub">' + esc(m.text) + '</div></div><div class="bub-who">' + blob('mint', 'flat') + ' Lonora</div>';
    }).join('');
    if (c.rich) {
      html += '<div class="rich-card"><div class="rc-top"><b>Japan · 14 days · per person</b><span>estimated</span></div><div class="amt">€2,560<small>of €2,800 · €240 to spare</small></div><div class="bars"><i style="--h:62%"></i><i style="--h:86%"></i><i style="--h:44%"></i><i style="--h:52%"></i></div><div class="rc-rows"><div>Flights <b>€780</b></div><div>Stays <b>€1,080</b></div><div>Rail <b>€320</b></div><div>Food <b>€380</b></div></div></div>';
      html += '<div class="chips-row"><span class="qchip ghost">Tokyo · 5 nights</span><span class="qchip ghost">Kyoto · 5 nights</span><span class="qchip ghost">Osaka · 3 nights</span></div>';
    }
    html += '<div class="aw2compose" style="margin:auto 0 0">＋ <span style="flex:1">Message Lonora</span><span class="arr">↑</span></div>';
    main.innerHTML = html; hydrate(main);
  }
  if ($('#macSide')) {
    renderMac();
    $('#macSide').addEventListener('click', function (e) { var b = e.target.closest('[data-mac]'); if (!b) return; macActive = b.getAttribute('data-mac'); renderMac(); beep(520, 0.04); });
  }

  /* ============ BENTO: topic faces ============ */
  var TOPIC = [
    { id: 'mint', face: 'happy', name: 'Lonora · main chat', msgs: [{ me: 0, text: 'Morning! Three meetings today, and rain after 4 PM.' }, { me: 0, text: 'The beta ships Friday. Want me to prepare the notes?' }] },
    { id: 'sky', face: 'flat', name: 'Lonora · Lisbon weekend', msgs: [{ me: 1, text: 'Find four flights to Lisbon under €180, carry-on.' }, { me: 0, text: 'Four found. The 7:10 AM Friday flight is €162 with a carry-on.' }] },
    { id: 'pink', face: 'wink', name: 'Lonora · dinner ideas', msgs: [{ me: 1, text: 'Plan dinners for the week.' }, { me: 0, text: 'Lemon orzo Tuesday, tray bake Thursday, soup on Friday.' }] }
  ];
  function renderTopic(i) {
    var t = TOPIC[i]; if (!t) return;
    $$('#topicFaces .face-btn').forEach(function (b, k) { b.classList.toggle('on', k === i); });
    $('#topicName').textContent = t.name;
    $('#topicChat').innerHTML = t.msgs.map(function (m) { return '<div class="prow ' + (m.me ? 'me' : 'ai') + '"><div class="pbub">' + esc(m.text) + '</div></div>'; }).join('');
  }
  if ($('#topicFaces')) {
    var tf = $('#topicFaces');
    tf.innerHTML = TOPIC.map(function (t, i) { return '<button class="face-btn' + (i === 0 ? ' on' : '') + '" type="button" data-topic="' + i + '" title="' + esc(t.name) + '">' + blob(t.id, t.face) + '</button>'; }).join('');
    hydrate(tf); renderTopic(0);
    tf.addEventListener('click', function (e) { var b = e.target.closest('[data-topic]'); if (!b) return; renderTopic(Number(b.getAttribute('data-topic'))); beep(540, 0.05); });
  }

  /* ============ BENTO: steps ============ */
  var stepsRun = 0, stepsVisible = false, stepsLoop = null;
  function runSteps() {
    var box = $('#stepsMock'); if (!box) return;
    var rows = $$('.srow', box), run = ++stepsRun;
    rows.forEach(function (r) { r.hidden = true; r.classList.remove('doing', 'done'); });
    $('#stepsTime').textContent = 'Working for 0m 01s · 1 step';
    rows[0].hidden = false; rows[0].classList.add('doing');
    setTimeout(function () { if (run !== stepsRun) return; rows[0].classList.remove('doing'); rows[0].classList.add('done'); rows[1].hidden = false; rows[1].classList.add('doing'); $('#stepsTime').textContent = 'Working for 0m 18s · 2 steps'; }, 1300);
    setTimeout(function () { if (run !== stepsRun) return; rows[1].classList.remove('doing'); rows[1].classList.add('done'); rows[2].hidden = false; rows[2].classList.add('doing'); $('#stepsTime').textContent = 'Working for 0m 42s · 3 steps'; }, 2800);
    setTimeout(function () {
      if (run !== stepsRun) return;
      rows[2].classList.remove('doing'); rows[2].classList.add('done'); rows[3].hidden = false; rows[3].classList.add('done');
      $('#stepsTime').textContent = 'Done · 3 steps · 1m 30s';
      clearTimeout(stepsLoop); stepsLoop = setTimeout(function () { if (stepsVisible && !state.paused) runSteps(); }, 4200);
    }, 4300);
  }
  if ($('#stepsMock')) {
    var sObs = new IntersectionObserver(function (es) { es.forEach(function (e) { stepsVisible = e.isIntersecting; if (stepsVisible) { clearTimeout(stepsLoop); runSteps(); } }); }, { threshold: 0.3 });
    sObs.observe($('#stepsMock'));
    $('#stepsReplay').addEventListener('click', function () { clearTimeout(stepsLoop); runSteps(); });
  }

  /* ============ BENTO: approvals ============ */
  if ($('#apprMock')) {
    $('#apprMock').addEventListener('click', function (e) {
      var appr = e.target.closest('.appr'); if (!appr) return;
      var b = e.target.closest('button'); if (!b || appr.classList.contains('done')) return;
      var res = appr.querySelector('.res span');
      if (appr.getAttribute('data-a') === '0') {
        res.textContent = b.getAttribute('data-act') === 'allow' ? 'Allowed. Lonora sent the request.' : 'Denied. Nothing was sent.';
      } else {
        res.textContent = b.textContent + ' seat selected.';
        appr.querySelectorAll('button').forEach(function (x) { x.style.background = ''; x.style.color = ''; });
        b.style.background = '#111'; b.style.color = '#fff';
      }
      appr.classList.add('done'); beep(b.classList.contains('pri') || appr.getAttribute('data-a') === '1' ? 760 : 400, 0.06);
    });
    $('#apprReset').addEventListener('click', function () {
      $$('#apprMock .appr').forEach(function (a) {
        a.classList.remove('done');
        a.querySelectorAll('.ab button').forEach(function (x) { x.style.background = ''; x.style.color = ''; });
      });
      beep(480, 0.05);
    });
  }

  /* ============ BENTO: rich replies ============ */
  var RICH = {
    diagram: '<svg viewBox="0 0 480 220" fill="none" font-family="Inter,sans-serif" font-size="11" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="8" y="14" width="118" height="40" rx="11" fill="#f4f4f6" stroke="#d6d6dc"/><text x="67" y="31" text-anchor="middle" fill="#111" font-weight="600" stroke="none" font-size="12">Fibre</text><text x="67" y="45" text-anchor="middle" fill="#8a8a90" stroke="none">1 Gbit/s</text>' +
      '<rect x="176" y="14" width="128" height="40" rx="11" fill="#f4f4f6" stroke="#d6d6dc"/><text x="240" y="31" text-anchor="middle" fill="#111" font-weight="600" stroke="none" font-size="12">Router</text><text x="240" y="45" text-anchor="middle" fill="#8a8a90" stroke="none">hallway</text>' +
      '<rect x="354" y="14" width="118" height="40" rx="11" fill="#f4f4f6" stroke="#d6d6dc"/><text x="413" y="31" text-anchor="middle" fill="#111" font-weight="600" stroke="none" font-size="12">Living room</text><text x="413" y="45" text-anchor="middle" fill="#8a8a90" stroke="none">node</text>' +
      '<rect x="176" y="96" width="96" height="36" rx="10" fill="#f4f4f6" stroke="#d6d6dc"/><text x="224" y="119" text-anchor="middle" fill="#111" font-weight="600" stroke="none" font-size="12">NAS</text>' +
      '<rect x="8" y="164" width="128" height="40" rx="11" fill="#f4f4f6" stroke="#d6d6dc"/><text x="72" y="181" text-anchor="middle" fill="#111" font-weight="600" stroke="none" font-size="12">Office node</text><text x="72" y="195" text-anchor="middle" fill="#8a8a90" stroke="none">wireless</text>' +
      '<rect x="176" y="164" width="112" height="40" rx="11" fill="#111" stroke="#111"/><text x="232" y="189" text-anchor="middle" fill="#fff" font-weight="600" stroke="none" font-size="12">Your Mac</text>' +
      '<rect x="354" y="164" width="80" height="40" rx="11" fill="#f4f4f6" stroke="#d6d6dc"/><text x="394" y="189" text-anchor="middle" fill="#111" font-weight="600" stroke="none" font-size="12">TV</text>' +
      '<path d="M126 34h50M304 34h50" stroke="#8f8f97" stroke-width="2"/><path d="M420 54v110" stroke="#8f8f97" stroke-width="2"/><path d="M240 54v42" stroke="#8f8f97" stroke-width="2"/>' +
      '<path d="M240 54v110h-104" stroke="#7b6cf6" stroke-width="2" stroke-dasharray="5 5"/><path d="M136 184h40" stroke="#8f8f97" stroke-width="2"/>' +
      '<text x="150" y="27" fill="#8a8a90" stroke="none" font-size="10" text-anchor="middle">cable</text><text x="330" y="27" fill="#8a8a90" stroke="none" font-size="10" text-anchor="middle">cable</text><text x="262" y="120" fill="#8a8a90" stroke="none" font-size="10">cable</text><text x="130" y="128" fill="#7b6cf6" stroke="none" font-size="10" text-anchor="middle">wireless</text>' +
      '</svg>',
    chart: '<svg viewBox="0 0 480 220" font-family="Inter,sans-serif">' +
      '<text x="12" y="18" font-size="12" font-weight="600" fill="#111">Speed by room</text><text x="468" y="18" font-size="11" fill="#8a8a90" text-anchor="end">Mbit/s</text>' +
      '<path d="M20 186h440M20 136h440M20 86h440M20 36h440" stroke="#e7e7ea" stroke-dasharray="3 4"/>' +
      '<g font-size="11" fill="#8a8a90" text-anchor="middle">' +
      '<rect x="42" y="83" width="54" height="103" rx="8" fill="#e4e1ff"/><text x="69" y="204">Living</text><text x="69" y="73" fill="#111" font-weight="600">94</text>' +
      '<rect x="128" y="108" width="54" height="78" rx="8" fill="#e4e1ff"/><text x="155" y="204">Kitchen</text><text x="155" y="98" fill="#111" font-weight="600">71</text>' +
      '<rect x="214" y="129" width="54" height="57" rx="8" fill="#e4e1ff"/><text x="241" y="204">Bedroom</text><text x="241" y="119" fill="#111" font-weight="600">52</text>' +
      '<rect x="300" y="60" width="54" height="126" rx="8" fill="#111"/><text x="327" y="204" fill="#111" font-weight="600">Office</text><text x="327" y="50" fill="#111" font-weight="700">118</text>' +
      '<rect x="386" y="117" width="54" height="69" rx="8" fill="#e4e1ff"/><text x="413" y="204">Hall</text><text x="413" y="107" fill="#111" font-weight="600">63</text></g></svg>',
    map: '<div class="mapcard"><svg viewBox="0 0 480 220" preserveAspectRatio="none" font-family="Inter,sans-serif"><rect width="480" height="220" fill="#e8efe6"/><path d="M0 62h480M0 150h480M110 0v220M270 0v220M390 0v220" stroke="#fff" stroke-width="12"/><path d="M0 106h480" stroke="#fff" stroke-width="5"/><rect x="130" y="12" width="118" height="38" rx="5" fill="#d5e3d4"/><rect x="288" y="164" width="80" height="42" rx="5" fill="#d5e3d4"/><rect x="24" y="166" width="70" height="38" rx="5" fill="#d5e3d4"/><rect x="20" y="22" width="70" height="28" rx="5" fill="#d5e3d4"/><circle cx="160" cy="96" r="20" fill="#111"/><text x="160" y="101" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">1</text><circle cx="318" cy="128" r="20" fill="#111"/><text x="318" y="133" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">2</text><circle cx="428" cy="86" r="20" fill="#111"/><text x="428" y="91" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">3</text></svg>' +
      '<div style="position:absolute;left:12px;top:12px;background:#fff;border-radius:11px;padding:7px 11px;font-size:11.5px;font-weight:600;box-shadow:0 4px 14px rgba(0,0,0,.12)">Sunday bakeries · 3 within 10 min</div>' +
      '<div style="position:absolute;left:12px;bottom:12px;display:flex;gap:6px;flex-wrap:wrap"><span class="qchip" style="font-size:11px;padding:5px 10px">1 Moinho</span><span class="qchip" style="font-size:11px;padding:5px 10px">2 Café Grão</span><span class="qchip" style="font-size:11px;padding:5px 10px">3 Copa</span></div></div>'
  };
  if ($('#richStage')) {
    function setRich(k) { $('#richStage').innerHTML = RICH[k] || RICH.diagram; beep(520, 0.04); }
    setRich('diagram');
    $('#richSeg').addEventListener('click', function (e) {
      var b = e.target.closest('[data-rich]'); if (!b) return;
      $$('button', this).forEach(function (x) { x.classList.toggle('on', x === b); });
      setRich(b.getAttribute('data-rich'));
    });
  }

  /* ============ BENTO: browser that waits ============ */
  var bState = { step: 0, code: '' };
  var KEYPAD = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', 'Go'];
  function renderBrowser() {
    var body = $('#bBody'); if (!body) return;
    var url = $('#bUrl'), tag = $('#bTag');
    if (bState.step === 0) {
      url.textContent = 'riversidetennis.club/login'; tag.textContent = 'waiting';
      body.innerHTML = '<h5>Riverside Tennis Club</h5><p>Member login</p><div class="bfld"><span>Member number</span><b>10482</b></div><div class="bfld"><span>Password</span><b>••••••••••</b></div><button class="btn btn-dark btn-block" type="button" data-bstep="1" style="margin-top:4px">Sign in</button><p style="text-align:center;font-size:11.5px">Lonora is using your browser · you keep the wheel</p>';
    } else if (bState.step === 1) {
      url.textContent = 'riversidetennis.club/login#code'; tag.textContent = 'you have the browser';
      var boxes = ''; for (var i = 0; i < 6; i++) boxes += '<i class="' + (bState.code[i] ? 'on' : '') + '">' + (bState.code[i] || '') + '</i>';
      body.innerHTML = '<h5>Check your phone</h5><p>We texted a 6-digit code to the number ending 0417. Type it here.</p><div class="bcode" aria-label="6-digit code">' + boxes + '</div><div class="keypad">' + KEYPAD.map(function (k) { return '<button type="button" data-bkey="' + k + '">' + k + '</button>'; }).join('') + '</div><p style="text-align:center;font-size:11px">From Messages · <b style="color:#111">482913</b></p>';
    } else if (bState.step === 2) {
      url.textContent = 'riversidetennis.club/courts'; tag.textContent = 'signed in';
      body.innerHTML = '<h5>You’re signed in</h5><p>Welcome back. Book a court from Courts.</p><div class="bfld"><span>Court 3 · Sat</span><b>10:00 – 11:00 AM</b></div><button class="btn btn-dark btn-block" type="button" data-bstep="3" style="margin-top:4px">Book court 3</button>';
    } else {
      url.textContent = 'riversidetennis.club/booked'; tag.textContent = 'done';
      body.innerHTML = '<div style="width:52px;height:52px;border-radius:50%;background:#e7f8ee;color:#0e9f5d;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;margin:0 auto">✓</div><h5 style="text-align:center">Done</h5><p style="text-align:center">Booked court 3, Saturday 10 to 11 AM. It’s in your calendar.</p><button class="btn btn-outline btn-block" type="button" data-bstep="0" style="margin-top:4px">↻ Run the demo again</button>';
    }
  }
  if ($('#bBody')) {
    renderBrowser();
    $('#bBody').addEventListener('click', function (e) {
      var st = e.target.closest('[data-bstep]'), key = e.target.closest('[data-bkey]');
      if (st) {
        bState.step = Number(st.getAttribute('data-bstep')); if (bState.step === 0) bState.code = '';
        renderBrowser(); beep(560, 0.05);
        if (bState.step === 3) toast('Lonora booked court 3 — Saturday 10 to 11 AM');
        return;
      }
      if (key) {
        var k = key.getAttribute('data-bkey');
        if (k === '⌫') bState.code = bState.code.slice(0, -1);
        else if (k === 'Go') { /* submit below */ }
        else if (bState.code.length < 6) bState.code += k;
        beep(480 + bState.code.length * 40, 0.04);
        if (bState.code.length === 6 || k === 'Go') {
          if (bState.code.length === 6) { setTimeout(function () { bState.step = 2; renderBrowser(); hop($('.blob[data-color="mint"]')); toast('Signed in. Lonora is booking the court.'); }, 260); return; }
        }
        renderBrowser();
      }
    });
    $('#bReset').addEventListener('click', function () { bState.step = 0; bState.code = ''; renderBrowser(); beep(480, 0.05); });
  }
  /* ============ AUTOMATIONS ============ */
  var AUTOS = [
    {
      id: 'cleaning', grp: 'Lake cabin', gem: '🏡', em: '🏡', title: 'Bookings and cleaning', sub: 'Every day at 8:00 AM', color: 'mint', state: 'on',
      msgs: [
        { t: 'lt', text: 'Wed Dec 9' },
        { t: 'me', text: 'Did Marco confirm Friday checkout?' },
        { t: 'ai', text: 'Yes, he’s out by 11:00 AM. I confirmed Ana for noon and sent the weekend door code.' },
        { t: 'lt', text: 'Today 8:00 AM' },
        { t: 'me', text: 'Every morning at 8, check Airbnb for new bookings and book Ana for checkouts.' },
        { t: 'work', text: 'Bookings and cleaning · 6s' },
        { t: 'ai', text: 'One new booking: Lena, 12 to 14 December. Ana is booked to clean on the 14th.' }
      ]
    },
    {
      id: 'brief', grp: 'Mornings', gem: '☀️', em: '☀️', title: 'Morning brief', sub: 'Every weekday at 7:30 AM', color: 'amber', state: 'on',
      msgs: [
        { t: 'lt', text: 'Today 7:30 AM' },
        { t: 'work', text: 'Morning brief · reading calendar and weather' },
        { t: 'ai', text: 'Three meetings today, and rain after 4 PM. The beta ships Friday.' }
      ]
    },
    {
      id: 'sweep', grp: 'Inbox', gem: '📥', em: '📥', title: 'Inbox sweep', sub: 'Every weekday at 7:00 AM', color: 'sky', state: 'on', fail: 'Last run failed. Gmail’s sign-in expired.',
      msgs: [
        { t: 'me', text: 'Did the inbox sweep run?' },
        { t: 'work', text: 'Inbox sweep · checking Gmail' },
        { t: 'ai', text: 'The sweep failed: Gmail’s sign-in expired. Want me to reconnect it?' }
      ]
    }
  ];
  var autosActive = 'cleaning';
  function autoById(id) { return AUTOS.filter(function (a) { return a.id === id; })[0]; }
  function renderAutoSide() {
    var side = $('#autoSide'); if (!side) return;
    var html = '', lastGrp = '';
    AUTOS.forEach(function (a) {
      if (a.grp !== lastGrp) {
        lastGrp = a.grp;
        html += '<div class="pg">' + a.gem + ' ' + esc(a.grp) + '<span class="nn">' + blob(a.color, 'happy') + '</span></div>';
      }
      html += '<button class="auto-item' + (a.id === autosActive ? ' on' : '') + (a.fail ? ' fail' : '') + (a.state === 'paused' ? ' paused' : '') + '" type="button" data-auto="' + a.id + '"><span class="em" style="background:' + (a.fail ? '#fde8e4' : '') + '">' + a.em + '</span><span class="tx"><b>' + esc(a.title) + '</b><small>' + esc(a.state === 'paused' ? 'Paused · tap to resume' : a.sub) + '</small>' +
        (a.fail ? '<span class="state">⚠ ' + esc(a.fail) + '</span><span class="fixbtn" data-afix="' + a.id + '" role="button" tabindex="0">Ask Lonora to fix it</span>' : '') +
        '</span><span class="x" data-apause="' + a.id + '" role="button" tabindex="0" title="Pause or resume">' + (a.state === 'paused' ? '▶' : '⏸') + '</span></button>';
    });
    side.innerHTML = html; hydrate(side);
  }
  function renderAutoChat() {
    var a = autoById(autosActive); if (!a) return;
    $('#aw2Title').textContent = a.title;
    $('#aw2Tag').textContent = a.state === 'paused' ? 'Paused' : a.sub;
    $('#aw2Blob').setAttribute('data-color', a.color);
    var box = $('#aw2Msgs');
    box.innerHTML = a.msgs.map(function (m) {
      if (m.t === 'lt') return '<div class="lt">' + esc(m.text) + '</div>';
      if (m.t === 'me') return '<div class="prow me"><div class="pbub">' + esc(m.text) + '</div></div>';
      if (m.t === 'work') return '<div class="prow ai"><div class="pwork"><span class="shim">' + esc(m.text) + '</span></div></div>';
      return '<div class="prow ai"><div class="pbub">' + esc(m.text) + '</div></div>';
    }).join('');
    box.scrollTop = box.scrollHeight;
  }
  if ($('#autoSide')) {
    renderAutoSide(); renderAutoChat();
    $('#autoSide').addEventListener('click', function (e) {
      var fix = e.target.closest('[data-afix]');
      if (fix) {
        var a = autoById(fix.getAttribute('data-afix'));
        a.fail = null; a.msgs.push({ t: 'ai', text: 'Fixed — Gmail is connected again. Tomorrow’s sweep will run at 7:00 AM.' });
        renderAutoSide(); renderAutoChat(); toast('Lonora fixed the automation'); beep(780, 0.08); return;
      }
      var pause = e.target.closest('[data-apause]');
      if (pause) {
        var b = autoById(pause.getAttribute('data-apause'));
        b.state = b.state === 'paused' ? 'on' : 'paused';
        renderAutoSide(); renderAutoChat(); toast(b.state === 'paused' ? 'Automation paused' : 'Automation resumed'); beep(b.state === 'paused' ? 400 : 640, 0.05); return;
      }
      var item = e.target.closest('[data-auto]');
      if (item) { autosActive = item.getAttribute('data-auto'); renderAutoSide(); renderAutoChat(); beep(520, 0.04); }
    });
    $('#aw2Form').addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = $('#aw2Input'), text = inp.value.trim(); if (!text) return;
      var a = autoById(autosActive); inp.value = '';
      a.msgs.push({ t: 'me', text: text }); renderAutoChat(); beep(620, 0.05);
      trackWebhook('chat.message.sent', { surface: 'automation', conversation: a.id, text: text });
      var typ = document.createElement('div'); typ.className = 'prow ai'; typ.innerHTML = '<div class="pwork"><span class="shim">Updating automation</span></div>';
      $('#aw2Msgs').appendChild(typ); $('#aw2Msgs').scrollTop = $('#aw2Msgs').scrollHeight;
      setTimeout(function () {
        typ.remove(); a.msgs.push({ t: 'ai', text: 'Got it — I’ll use that for “' + a.title + '” from the next run.' });
        renderAutoChat(); beep(760, 0.07);
      }, 900);
    });
  }

  /* ============ HOSTING ============ */
  $$('.host li').forEach(function (li) {
    li.addEventListener('click', function () {
      li.classList.toggle('on'); beep(li.classList.contains('on') ? 600 : 420, 0.05);
    });
  });

  /* ============ iPHONE CARDS ============ */
  var ipCards = $$('.ipcard');
  ipCards.forEach(function (card) {
    var shim = card.querySelector('.ip-work .shim'); if (shim) card.setAttribute('data-work', shim.textContent);
    card.addEventListener('click', function () { runIp(card); });
  });
  function runIp(card) {
    var work = card.querySelector('.ip-work'), res = card.querySelector('.ip-res'); if (!work || !res) return;
    clearTimeout(card._t); res.hidden = true; work.hidden = false;
    var shim = card.querySelector('.ip-work .shim'); if (shim) shim.textContent = card.getAttribute('data-work') || 'Working';
    card._t = setTimeout(function () { work.hidden = true; res.hidden = false; }, 1300);
  }
  if (ipCards.length) {
    var ipObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) runIp(e.target); });
    }, { threshold: 0.4 });
    ipCards.forEach(function (c) { ipObs.observe(c); });
    var ipRow = $('#ipRow'), ipStep = 276;
    $('#ipPrev').addEventListener('click', function () { ipRow.scrollBy({ left: -ipStep, behavior: 'smooth' }); });
    $('#ipNext').addEventListener('click', function () { ipRow.scrollBy({ left: ipStep, behavior: 'smooth' }); });
  }

  /* ============ LOCK SCREEN ============ */
  if ($('#lockNotifs')) {
    $('#lockNotifs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-lnact]'); if (!b) return;
      var n = b.closest('.lnotif'); if (n.classList.contains('resolved')) return;
      var act = b.getAttribute('data-lnact');
      n.classList.add('resolved');
      if (act === 'deny') n.querySelector('.done-tx').textContent = '✓ Denied. Nothing was booked.';
      if (act === 'move') n.querySelector('.done-tx').textContent = '✓ Moved. Your afternoon is clear.';
      beep(act === 'deny' ? 400 : 760, 0.07);
      toast(act === 'deny' ? 'Request denied' : 'Approved from the Lock Screen');
    });
    $('#lockReset').addEventListener('click', function () {
      $$('#lockNotifs .lnotif').forEach(function (n, i) {
        n.classList.remove('resolved'); n.style.animation = 'none'; void n.offsetWidth; n.style.animation = '';
        var tx = n.querySelector('.done-tx'); if (tx && tx.dataset.orig) tx.textContent = tx.dataset.orig;
      });
      $$('#lockNotifs .done-tx').forEach(function (t) { if (!t.dataset.orig) t.dataset.orig = t.textContent; });
      beep(500, 0.05);
    });
    $$('#lockNotifs .done-tx').forEach(function (t) { t.dataset.orig = t.textContent; });
  }

  /* ============ CALL ============ */
  var call = { active: true, secs: 0, muted: false, speaker: false, li: 0 };
  var CALL_LINES = [
    { at: 2, me: true, text: 'Book a table at Brasa for Thursday at eight.' },
    { at: 6, text: 'Let me check your calendar first.' },
    { at: 11, text: 'You’re free after seven. I’ll check Brasa and Nord for a table outside.' },
    { at: 16, text: 'Brasa has a table outside at eight. Shall I book it?' },
    { at: 22, text: 'You’re booked for two on Brasa’s terrace, Thursday at eight. It’s on your calendar.' }
  ];
  function callClock() {
    var c = $('#callState'); if (!c) return;
    var s = call.secs;
    c.textContent = (call.active ? (call.muted ? 'Muted' : 'Listening') : 'Call ended') + ' · ' + Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
  }
  function callStart() {
    call.active = true; call.secs = 0; call.li = 0;
    $('#callCap').innerHTML = '';
    $('#callAgain').hidden = true;
    var blobEl = $('#callBlob'); blobEl.setAttribute('data-face', 'flat'); blobEl.style.filter = '';
    callClock();
  }
  if ($('#callScreen')) {
    callStart();
    var callVisible = false, callObs = new IntersectionObserver(function (es) { es.forEach(function (e) { callVisible = e.isIntersecting; }); }, { threshold: 0.25 });
    callObs.observe($('#callScreen'));
    setInterval(function () {
      if (state.paused || !callVisible) return;
      if (call.active) {
        call.secs++;
        while (call.li < CALL_LINES.length && CALL_LINES[call.li].at <= call.secs) {
          var l = CALL_LINES[call.li++], capBox = $('#callCap');
          capBox.insertAdjacentHTML('beforeend', '<p' + (l.me ? ' class="me"' : '') + '>' + esc(l.text) + '</p>');
          while (capBox.children.length > 3) capBox.removeChild(capBox.firstElementChild);
          var cb = $('#callBlob');
          cb.setAttribute('data-face', l.me ? 'flat' : 'happy');
          if (!l.me) { hop(cb); beep(680, 0.05); } else beep(520, 0.05);
          if (call.li === CALL_LINES.length) { toast('Booked: Brasa’s terrace, Thursday at 8:00 PM'); }
        }
      }
      callClock();
    }, 1000);
    $('#callScreen').addEventListener('click', function (e) {
      var b = e.target.closest('[data-call]'); if (!b) return;
      var k = b.getAttribute('data-call');
      if (k === 'mute') { call.muted = !call.muted; b.classList.toggle('on', call.muted); $('#callScreen').classList.toggle('muted', call.muted); beep(call.muted ? 380 : 600, 0.05); callClock(); }
      if (k === 'speaker') { call.speaker = !call.speaker; b.classList.toggle('on', call.speaker); toast(call.speaker ? 'Speaker on' : 'Speaker off'); }
      if (k === 'end') {
        if (!call.active) return;
        call.active = false; callClock();
        $('#callAgain').hidden = false;
        $('#callBlob').setAttribute('data-face', 'flat'); $('#callBlob').style.filter = 'grayscale(1)';
        beep(300, 0.15); toast('Call ended');
      }
    });
    $('#callAgain').addEventListener('click', function () { callStart(); beep(640, 0.08); });
  }

  /* ============ CREW: share sheet ============ */
  if ($('#share')) {
    $('#shareTo').addEventListener('click', function (e) {
      var b = e.target.closest('[data-to]'); if (!b) return;
      $$('[data-to]', this).forEach(function (x) { x.classList.toggle('on', x === b); });
      $('#share').classList.remove('done'); beep(540, 0.04);
    });
    $('#shareSend').addEventListener('click', function () {
      var sel = $('#shareTo .on'); if (!sel) { toast('Pick an agent to send to'); return; }
      $('#share').classList.add('done'); toast('Link sent to Lonora · new chat'); beep(760, 0.07);
      setTimeout(function () { $('#share').classList.remove('done'); $$('#shareTo button').forEach(function (b) { b.classList.remove('on'); }); }, 2600);
    });
    $('#shareCancel').addEventListener('click', function () { $$('#shareTo button').forEach(function (b) { b.classList.remove('on'); }); $('#share').classList.remove('done'); beep(400, 0.05); });
  }

  /* ============ CREW: voice notes ============ */
  function fillBars(el, n) {
    if (!el) return;
    var h = ''; for (var i = 0; i < n; i++) h += '<i style="--h:' + (22 + Math.round(Math.sin(i * 1.7) * 30 + ((i * 37) % 23))) + '%"></i>';
    el.innerHTML = h;
  }
  function makePlayer(btn, barsEl, timeEl, totalSec) {
    if (!btn || !barsEl) return;
    var bars = $$('i', barsEl), idx = 0, tmr = null, playing = false;
    function paint() { bars.forEach(function (b, i) { b.classList.toggle('pl', i < idx); }); timeEl.textContent = '0:' + ('0' + Math.round(totalSec * idx / bars.length)).slice(-2); }
    function stop(reset) { playing = false; clearInterval(tmr); btn.textContent = '▶'; if (reset) { idx = 0; paint(); } }
    btn.addEventListener('click', function () {
      if (playing) { stop(false); return; }
      if (idx >= bars.length) idx = 0;
      playing = true; btn.textContent = 'II'; beep(620, 0.05);
      var sp = parseFloat($('#vnSpeed').textContent) || 1.25;
      tmr = setInterval(function () {
        if (state.paused) return;
        idx++; paint();
        if (idx >= bars.length) { stop(false); setTimeout(function () { stop(true); }, 500); }
      }, Math.max(70, 950 / sp));
    });
  }
  if ($('#vnote')) {
    fillBars($('#vnBars'), 26); fillBars($('#vnBars2'), 22);
    makePlayer($('#vnPlay'), $('#vnBars'), $('#vnTime'), 8);
    makePlayer($('#vnPlay2'), $('#vnBars2'), $('#vnTime2'), 9);
    $('#vnSpeed').addEventListener('click', function () {
      var seq = ['1×', '1.25×', '1.5×'], cur = this.textContent, i = seq.indexOf(cur);
      this.textContent = seq[(i + 1) % seq.length]; beep(560, 0.04);
    });
  }

  /* ============ CREW: library ============ */
  var LIB_CAP = [
    { t: 'Invoices to PDF', sub: 'Lonora · Oct · 12 pages', color: 'violet' },
    { t: 'Japan trip budget', sub: 'Lonora · sheet', color: 'amber' },
    { t: 'Hotel in Príncipe Real', sub: 'Lisbon weekend · photo', color: 'sky' },
    { t: 'Lake cabin door code', sub: 'Lonora · voice note', color: 'mint' },
    { t: 'Launch brief', sub: 'Lonora · doc', color: 'violet' },
    { t: 'Cleaning receipt', sub: 'Bookings and cleaning', color: 'teal' }
  ];
  if ($('#libGrid')) {
    $('#libGrid').addEventListener('click', function (e) {
      var b = e.target.closest('[data-lib]'); if (!b) return;
      $$('[data-lib]', this).forEach(function (x) { x.classList.toggle('on', x === b); });
      var c = LIB_CAP[Number(b.getAttribute('data-lib'))];
      $('#libCapTxt').textContent = c.t; $('#libCapSub').textContent = c.sub;
      $('#libCap .blob').setAttribute('data-color', c.color); hydrate($('#libCap'));
      hop($('#libCap .blob')); beep(540, 0.04);
    });
  }

  /* ============ CREW: @ mention ============ */
  var AT_OPTS = [{ id: 'mint', face: 'happy', role: 'main' }, { id: 'sky', face: 'flat', role: 'research' }, { id: 'pink', face: 'wink', role: 'helpers' }];
  function atSend() {
    var inp = $('#atInput'), text = inp.value.trim(); if (!text) return;
    inp.value = ''; $('#atPop').classList.remove('open');
    var box = $('#atChat');
    box.insertAdjacentHTML('beforeend', '<div class="prow me"><div class="pbub">' + esc(text) + '</div></div>');
    box.scrollTop = box.scrollHeight; beep(620, 0.05);
    var typ = document.createElement('div'); typ.className = 'prow ai'; typ.innerHTML = '<div class="pwork"><span class="shim">Lonora is reading</span></div>';
    box.appendChild(typ); box.scrollTop = box.scrollHeight;
    setTimeout(function () {
      typ.remove();
      box.insertAdjacentHTML('beforeend', '<div class="prow ai"><div class="pbub">' + (text.indexOf('@') >= 0 ? 'Lonora joined this chat and caught up on what it missed.' : 'On it — I’ll take care of that here.') + '</div></div>');
      box.scrollTop = box.scrollHeight; beep(760, 0.07);
      while (box.children.length > 5) box.removeChild(box.firstElementChild);
    }, 900);
  }
  if ($('#atInput')) {
    $('#atInput').addEventListener('focus', function () { $('#atPop').classList.add('open'); });
    $('#atInput').addEventListener('input', function () { $('#atPop').classList.add('open'); });
    $('#atInput').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); atSend(); } });
    $('#atSend').addEventListener('click', atSend);
    $('#atPop').addEventListener('click', function (e) {
      var b = e.target.closest('[data-at]'); if (!b) return;
      var inp = $('#atInput'); inp.value = inp.value.replace(/@\w*$/, '') + '@Lonora ';
      this.classList.remove('open'); inp.focus(); beep(560, 0.05);
    });
  }

  /* ============ CONNECTORS ============ */
  var CONN = [
    { name: 'This iPhone', sub: 'Calendar, Reminders, Health', icon: '📱' },
    { name: 'Google', sub: 'Gmail, Calendar and Drive', icon: 'G' },
    { name: 'Notion', sub: 'Pages, docs and databases', icon: 'N' }
  ];
  var connState = { mint: [2, 2, 1], sky: [2, 1, 0], violet: [1, 0, 0] };
  var connAgent = 'mint';
  function renderConn() {
    var faces = $('#connFaces'), rows = $('#connRows'); if (!faces) return;
    faces.innerHTML = P_AGENTS.map(function (a) {
      return '<button class="face-btn' + (a.id === connAgent ? ' on' : '') + '" type="button" data-cagent="' + a.id + '" title="Lonora · ' + a.role + '">' + blob(a.id, a.face) + '</button>';
    }).join('');
    var st = connState[connAgent];
    rows.innerHTML = CONN.map(function (c, i) {
      var v = st[i];
      return '<div class="connrow"><span class="ci">' + c.icon + '</span><div class="tx"><b>' + esc(c.name) + '</b><small>' + esc(c.sub) + '</small></div><div class="state3">' +
        [0, 1, 2].map(function (k) { return '<button type="button" data-crow="' + i + '" data-v="' + k + '" class="' + (v === k ? 'on' : '') + '" title="' + ['Never', 'Ask every time', 'Always allow'][k] + '" aria-label="' + ['Never', 'Ask every time', 'Always allow'][k] + '">' + ['✕', '✋', '✓'][k] + '</button>'; }).join('') +
        '</div></div>';
    }).join('');
    hydrate(faces);
  }
  if ($('#connFaces')) {
    renderConn();
    $('#connFaces').addEventListener('click', function (e) { var b = e.target.closest('[data-cagent]'); if (!b) return; connAgent = b.getAttribute('data-cagent'); renderConn(); beep(540, 0.04); });
    $('#connRows').addEventListener('click', function (e) {
      var b = e.target.closest('[data-crow]'); if (!b) return;
      var r = Number(b.getAttribute('data-crow'));
      connState[connAgent][r] = Number(b.getAttribute('data-v'));
      renderConn(); beep(600, 0.04);
      toast('Lonora · ' + CONN[r].name + ' → ' + ['Never', 'Ask every time', 'Always allow'][connState[connAgent][r]]);
    });
  }

  /* ============ AGENT STUDIO ============ */
  var studioBlob = $('#studioBlob');
  if (studioBlob && $('#swatches')) {
    $('#swatches').innerHTML = COLORS.map(function (c, i) {
      return '<button class="swatch' + (i === 0 ? ' on' : '') + '" type="button" data-color="' + c + '" data-swatch="' + c + '" aria-label="' + c + '" style="--c1:' + TILE_BG[i][0] + ';--c2:' + TILE_BG[i][1] + ';--c3:' + '#ffffff"></button>';
    }).join('');
    function segBind(id, target, src) {
      var seg = $(id); if (!seg) return;
      seg.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        $$('button', seg).forEach(function (x) { x.classList.toggle('on', x === b); });
        studioBlob.setAttribute(target, b.getAttribute(src || target)); hop(studioBlob); beep(520, 0.05);
      });
    }
    segBind('#shapeSeg', 'data-shape');
    segBind('#moodSeg', 'data-face', 'data-mood');
    segBind('#glassesSeg', 'data-glasses');
    $('#swatches').addEventListener('click', function (e) {
      var b = e.target.closest('[data-swatch]'); if (!b) return;
      $$('.swatch', this).forEach(function (x) { x.classList.toggle('on', x === b); });
      studioBlob.setAttribute('data-color', b.getAttribute('data-color')); hop(studioBlob); beep(560, 0.05);
    });
    studioBlob.addEventListener('click', function () { hop(studioBlob); beep(680, 0.06); });
    studioBlob.classList.add('breathe');
  }

  /* ============ CUSTOMIZER ============ */
  var MINI = [
    { em: '✈️', title: 'Lisbon weekend', sub: '4 flights under €180, carry-on.', color: 'mint' },
    { em: '🍝', title: 'Dinner ideas for the week', sub: 'Lemon orzo Tuesday, tray bake Thursday.', color: 'mint' },
    { em: '☀️', title: 'Morning brief', sub: 'A clear afternoon, and the beta ships Friday.', color: 'sky' },
    { em: '🪴', title: 'Balcony herbs', sub: 'Basil likes the morning sun.', color: 'violet' }
  ];
  var cust = { theme: 'system', layout: 'row', preview: 'oneline', icon: 'chat' };
  function applyCust() {
    var ms = $('#miniScreen'); if (!ms) return;
    var t = cust.theme === 'system' ? (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : cust.theme;
    ms.setAttribute('data-t', t);
    ms.setAttribute('data-layout', cust.layout);
    ms.setAttribute('data-preview', cust.preview);
    ms.setAttribute('data-icon', cust.icon);
  }
  if ($('#miniScreen')) {
    $('#miniList').innerHTML = MINI.map(function (m) {
      return '<div class="mrow"><span class="em"><span class="emj">' + m.em + '</span>' + blob(m.color, 'happy') + '</span><div class="tx"><b>' + esc(m.title) + '</b><small>' + esc(m.sub) + '</small></div></div>';
    }).join('');
    hydrate($('#miniList')); applyCust();
    [['#cTheme', 'theme'], ['#cLayout', 'layout'], ['#cPreview', 'preview'], ['#cIcon', 'icon']].forEach(function (pair) {
      var seg = $(pair[0]); if (!seg) return;
      seg.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        $$('button', seg).forEach(function (x) { x.classList.toggle('on', x === b); });
        cust[pair[1]] = b.getAttribute('data-v'); applyCust(); beep(520, 0.04);
      });
    });
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      if (mq.addEventListener) mq.addEventListener('change', applyCust);
    }
  }

  /* ============ MODELS ============ */
  if ($('#modelChips')) {
    $('#modelChips').addEventListener('click', function (e) {
      var b = e.target.closest('[data-model]'); if (!b) return;
      $$('[data-model]', this).forEach(function (x) { x.classList.toggle('on', x === b); });
      toast('New agents will use ' + b.textContent.trim()); beep(560, 0.05);
    });
  }

  /* ============ PRIVACY: what agents see ============ */
  var seeState = { location: true, calendar: true, health: false, reminders: true };
  function renderSee() {
    var on = Object.keys(seeState).filter(function (k) { return seeState[k]; });
    $('#seeTxt').textContent = on.length ? 'Lonora can see: ' + on.join(', ') + '.' : 'Nothing yet — Lonora will ask before it looks.';
  }
  if ($('#seeList')) {
    renderSee();
    $('#seeList').addEventListener('click', function (e) {
      var s = e.target.closest('[data-see]'); if (!s) return;
      var k = s.getAttribute('data-see');
      seeState[k] = !seeState[k];
      s.classList.toggle('on', seeState[k]); s.setAttribute('aria-checked', seeState[k] ? 'true' : 'false');
      renderSee(); beep(seeState[k] ? 640 : 400, 0.05);
    });
  }

  /* ============ INVITE ============ */
  if ($('#inviteForm')) {
    $('#inviteForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var email = $('#inviteEmail').value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { toast('Enter a valid email address'); $('#inviteEmail').focus(); return; }
      $('#ticket').classList.add('sent');
      $('#inviteOk').textContent = '✓ You’re on the list, ' + email + '. Check your inbox for the invite.';
      trackWebhook('beta.invite.requested', { email: email });
      beep(780, 0.09); hop($('.ticket .blob'));
    });
    $('#ticketArr').addEventListener('click', function () {
      if ($('#ticket').classList.contains('sent')) { toast('Invite already requested'); return; }
      $('#inviteEmail').focus(); $('#inviteEmail').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* ============ FOOTER TILES ============ */
  if ($('#ftRow')) {
    var faces = ['flat', 'happy', 'wink', 'sleepy', 'happy', 'flat', 'wink', 'sleepy', 'happy', 'wink'];
    var hp = '';
    for (var rep = 0; rep < 2; rep++) {
      TILE_BG.forEach(function (bg, i) {
        hp += '<div class="ftile" style="--t1:' + bg[0] + ';--t2:' + bg[1] + '">' + blob(COLORS[i], faces[i]) + '</div>';
      });
    }
    $('#ftRow').innerHTML = hp; hydrate($('#ftRow'));
  }

  /* close open at-pop when clicking elsewhere handled globally above */
})();
