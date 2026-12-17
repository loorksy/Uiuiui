const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  node.className = cls;
  if (text) node.textContent = text;
  return node;
};

// Decorative application contents reuse localized copy from the surrounding story.
function previewIcon(kind) {
  const icon = el('span', 'mh-item-icon mh-item-icon-' + kind);
  const paths = kind === 'folder'
    ? '<path d="M3 8a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>'
    : '<path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v5h4M9 12h6M9 15h6M9 18h4"/>';
  icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">' + paths + '</svg>';
  return icon;
}

function browserGlyph(paths) {
  const icon = el('span', 'mh-browser-glyph');
  icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  return icon;
}

function createAppPreview(name, copy, hardware) {
  const panel = el('div', 'mh-preview mh-preview-' + name);
  const bar = el('div', 'mh-preview-bar');
  const dots = el('span', 'mh-window-dots');
  dots.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 3; i++) dots.append(el('i', ''));
  const titles = { browser: 'google.com/search?q=MyClaw', files: copy.folder, terminal: `${hardware.terminal.label} — ~/workspace` };
  bar.append(dots, el('span', '', titles[name]));
  const body = el('div', 'mh-preview-body');
  if (name === 'browser') {
    const searchUi = hardware.searchUi;
    const chrome = el('div', 'mh-browser-navigation');
    chrome.append(browserGlyph('<path d="m14 6-6 6 6 6"/>'), browserGlyph('<path d="m10 6 6 6-6 6"/>'), browserGlyph('<path d="M20 7v5h-5M20 12a8 8 0 1 0-2 5"/>'));
    const address = el('div', 'mh-browser-address');
    address.append(browserGlyph('<path d="M5 8h14M5 16h14"/><circle cx="9" cy="8" r="2"/><circle cx="15" cy="16" r="2"/>'), el('span', '', 'google.com/search?q=MyClaw'), browserGlyph('<path d="m12 3 3 6 6 1-4.5 4.5 1 6L12 18l-5.5 2.5 1-6L3 10l6-1Z"/>'));
    chrome.append(address, el('span', 'mh-browser-menu', '⋮'));
    const browserTab = bar.lastChild;
    browserTab.className = 'mh-browser-tab';
    browserTab.textContent = '';
    const googleIcon = el('span', 'mh-browser-tab-icon', 'G');
    browserTab.append(googleIcon, el('span', 'mh-browser-tab-title', 'MyClaw - Google'), el('span', 'mh-browser-tab-close', '×'));
    bar.append(el('span', 'mh-browser-new-tab', '+'));
    const search = el('div', 'mh-search-header');
    const wordmark = el('div', 'mh-google', 'Google');
    const field = el('div', 'mh-search-field');
    field.append(el('span', 'mh-search-query', 'MyClaw'), el('span', 'mh-search-clear', '×'), browserGlyph('<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3"/>'), browserGlyph('<path d="M8 4H5a1 1 0 0 0-1 1v3m12-4h3a1 1 0 0 1 1 1v3M4 16v3a1 1 0 0 0 1 1h3m8 0h3a1 1 0 0 0 1-1v-3"/><circle cx="12" cy="12" r="4"/>'), browserGlyph('<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>'));
    search.append(wordmark, field, el('span', 'mh-google-account', 'M'));
    const tabs = el('div', 'mh-search-tabs');
    searchUi.tabs.forEach((label, i) => tabs.append(el('span', i === 0 ? 'is-current' : '', label)));
    const results = el('div', 'mh-search-results');
    const source = el('div', 'mh-search-source');
    const favicon = el('span', 'mh-search-favicon');
    const mascot = el('img', '');
    mascot.src = '/brand/wink-v20261116/myclaw-mark.svg';
    mascot.alt = '';
    favicon.append(mascot);
    const sourceInfo = el('div', 'mh-search-source-info');
    sourceInfo.append(el('span', '', 'MyClaw'), el('small', '', 'https://myclaw.ai'));
    source.append(favicon, sourceInfo, el('span', 'mh-search-source-menu', '⋮'));
    results.append(source, el('h3', '', 'MyClaw — ' + searchUi.title), el('p', '', searchUi.description));
    const links = el('div', 'mh-search-sitelinks');
    ['OpenClaw', 'Hermes Agent', 'Claude Code', 'Codex'].forEach(title => links.append(el('span', '', title)));
    results.append(links);
    const second = el('div', 'mh-search-secondary');
    const githubSource = el('div', 'mh-search-source');
    const githubIcon = el('span', 'mh-search-favicon');
    const githubImage = el('img', '');
    githubImage.src = 'https://bucket.myclaw.ai/app-logos/openai-plugins/github.png';
    githubImage.alt = '';
    githubIcon.append(githubImage);
    const githubInfo = el('div', 'mh-search-source-info');
    githubInfo.append(el('span', '', 'GitHub'), el('small', '', 'https://github.com › openclaw › openclaw'));
    githubSource.append(githubIcon, githubInfo, el('span', 'mh-search-source-menu', '⋮'));
    second.append(githubSource, el('h3', '', 'openclaw / openclaw'), el('p', '', 'README.md · TypeScript · MIT'));
    body.append(chrome, search, tabs, results, second);
  } else if (name === 'files') {
    const sidebar = el('div', 'mh-folder-sidebar');
    [copy.apps[2], copy.apps[1], 'workspace'].forEach((title, index) => {
      const item = el('div', index === 0 ? 'is-selected' : '');
      item.append(previewIcon('folder'), el('span', '', title));
      sidebar.append(item);
    });
    const workspace = el('div', 'mh-folder-main');
    const tools = el('div', 'mh-folder-toolbar');
    tools.append(el('span', '', '‹  ›'), el('strong', '', copy.folder), el('span', '', '⊞  ≡'));
    const grid = el('div', 'mh-folder-grid');
    [['research', 'folder'], ['assets', 'folder'], ['exports', 'folder'], ['briefing.pdf', 'document'], ['pricing.csv', 'document'], ['sources.md', 'document']].forEach(([file, kind]) => {
      const item = el('div', 'mh-folder-item' + (file === 'research' ? ' is-selected' : ''));
      item.append(previewIcon(kind), el('span', '', file));
      grid.append(item);
    });
    workspace.append(tools, grid, el('div', 'mh-folder-path', '~/workspace / research'));
    body.append(sidebar, workspace);
  } else {
    ['~/workspace $ python research.py', '✓ browser.connect()               0.4s', `✓ pricing.csv     → ${hardware.terminal.records}`, `✓ sources.md      → ${hardware.terminal.references}`, `✓ briefing.pdf    → ${hardware.terminal.exported}`, '', '~/workspace $'].forEach((line, i) => {
      const row = el('div', 'mh-terminal-line', line || ' ');
      row.style.setProperty('--line', i);
      body.append(row);
    });
  }
  panel.append(bar, body);
  return panel;
}

// A separate scene in the cloud-computer story; capacities come from shared plans.
export function createHardwareScene(copy, label, desktopCopy) {
  if (!copy?.specs) return null;
  const section = el('section', 'mh-chapter');
  section.id = 'cloud-hardware';
  section.setAttribute('aria-labelledby', 'cloud-hardware-title');
  const stage = el('div', 'mh-stage home-measure');
  const heading = el('div', 'mm-heading mh-heading');
  const title = el('h2', '', copy.title);
  title.id = 'cloud-hardware-title';
  heading.append(el('span', 'mm-label ma-chapter-pill', label), title, el('p', '', copy.description));
  const board = el('div', 'mh-board');
  const desktop = el('div', 'mh-desktop');
  const toolbar = el('div', 'mh-toolbar');
  const cloud = el('span', 'mh-cloud');
  cloud.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 18h10a4 4 0 0 0 1-7.87A6 6 0 0 0 6.2 8.5 4.8 4.8 0 0 0 7 18Z"/></svg>';
  const status = el('span', 'mh-status', desktopCopy.running);
  toolbar.append(cloud, el('span', 'mh-window-title', 'MyClaw · ' + desktopCopy.label), status);
  const screen = el('div', 'mh-screen');
  const wallpaper = el('img', 'mh-wallpaper');
  wallpaper.src = '/skydive-reference/assets/myclaw-ultra-lake-minimal.webp';
  wallpaper.alt = '';wallpaper.loading = 'lazy';wallpaper.decoding = 'async';
  const identity = el('div', 'mh-identity');
  identity.append(el('strong', '', 'MyClaw'), el('span', '', copy.workspaceLabel));
  const dock = el('div', 'mh-dock');
  const previews = el('div', 'mh-previews');
  const appButtons = [];
  const appPanels = [];
  let autoTimer;
  let manuallySelected = false;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const selectApp = index => {
    screen.dataset.app = symbols[index][0];
    appButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    appPanels.forEach((panel, i) => { panel.classList.toggle('is-open', i === index); panel.setAttribute('aria-hidden', String(i !== index)); });
  };
  const symbols = [
    ['browser', '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/>'],
    ['files', '<path d="M3 7a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9H3Z"/>'],
    ['terminal', '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m7 8 4 4-4 4m6 0h4"/>']
  ];
  symbols.forEach(([name, paths], index) => {
    const app = el('button', 'mh-app mh-app-' + name);
    app.type = 'button';
    app.setAttribute('aria-label', [desktopCopy.apps[0], desktopCopy.apps[2], copy.terminal.label][index]);
    app.setAttribute('aria-pressed', 'false');
    app.addEventListener('click', () => { manuallySelected = true; clearInterval(autoTimer); selectApp(index); });
    appButtons.push(app);
    const panel = createAppPreview(name, desktopCopy, copy);
    panel.setAttribute('aria-hidden', 'true');
    appPanels.push(panel);
    previews.append(panel);
    app.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + paths + '</svg>';
    dock.append(app);
  });
  const cursor = el('span', 'mh-cursor');
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = '<svg viewBox="0 0 20 24" fill="currentColor"><path d="M2 1v19l5-5 4 8 3-1-4-8h7Z"/></svg>';
  const canvas = el('div', 'mh-desktop-canvas');
  canvas.append(identity, previews);
  screen.append(wallpaper, canvas, dock, cursor);desktop.append(toolbar, screen);
  // Scale the illustrated desktop as one surface, preserving application proportions.
  const resizeDesktop = new ResizeObserver(([entry]) => {
    screen.style.setProperty('--mh-desktop-scale', entry.contentRect.width / 800);
  });
  resizeDesktop.observe(screen);
  const metrics = el('dl', 'mh-metrics');
  const formatter = new Intl.NumberFormat(document.documentElement.lang || 'en');
  const values = [copy.specs.vcpu, copy.specs.ram, copy.specs.storage];
  // Lucide hardware symbols, matching the project icon set.
  const metricSymbols = [
    '<path d="M12 20v2"/><path d="M12 2v2"/><path d="M17 20v2"/><path d="M17 2v2"/><path d="M2 12h2"/><path d="M2 17h2"/><path d="M2 7h2"/><path d="M20 12h2"/><path d="M20 17h2"/><path d="M20 7h2"/><path d="M7 20v2"/><path d="M7 2v2"/><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/>',
    '<path d="M12 12v-2"/><path d="M12 18v-2"/><path d="M16 12v-2"/><path d="M16 18v-2"/><path d="M2 11h1.5"/><path d="M20 18v-2"/><path d="M20.5 11H22"/><path d="M4 18v-2"/><path d="M8 12v-2"/><path d="M8 18v-2"/><rect x="2" y="6" width="20" height="10" rx="2"/>',
    '<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>'
  ];
  copy.metrics.forEach((metric, i) => {
    const item = el('div', 'mh-metric');
    item.style.setProperty('--mh-order', i);
    const metricLabel = el('dt', 'mh-label');
    const icon = el('span', 'mh-metric-icon');
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + metricSymbols[i] + '</svg>';
    metricLabel.append(icon, el('span', '', metric.label));
    item.append(metricLabel);
    const value = el('dd', 'mh-value');
    value.append(el('span', 'mh-up-to', copy.upTo), el('strong', '', formatter.format(values[i])), el('span', 'mh-unit', metric.unit));
    item.append(value);
    metrics.append(item);
  });
  const content = el('div', 'mh-content');
  content.append(heading, metrics);
  board.append(content, desktop);
  stage.append(board);
  section.append(stage);
  let activeIndex = -1;
  const advance = () => { activeIndex = (activeIndex + 1) % symbols.length; selectApp(activeIndex); };
  const stopAuto = () => clearInterval(autoTimer);
  const startAuto = () => {
    stopAuto();
    if (activeIndex < 0) advance();
    if (!reduceMotion.matches && !manuallySelected) autoTimer = setInterval(advance, 5000);
  };
  reduceMotion.addEventListener('change', () => { if (reduceMotion.matches) stopAuto(); });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.some(entry => entry.isIntersecting);
      board.classList.toggle('mh-active', visible);
      if (visible) { board.classList.add('mh-entered'); startAuto(); } else stopAuto();
    }, { threshold: 0.3 });
    observer.observe(board);
  }
  return section;
}
