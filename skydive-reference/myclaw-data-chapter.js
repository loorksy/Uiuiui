import { DATA_LOGOS } from './assets/data-tools/logos.js';

import { DATA_SOURCE_GROUPS } from './myclaw-data-source-groups.js';

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
};


function brandEntry([key, name]) {
  const item = el('li', 'md-brand');
  const logo = DATA_LOGOS[key];
  const mark = el('span', 'md-mark');
  mark.dataset.brand = key;
  const image = el('img', 'md-logo');
  image.src = logo.src;
  image.alt = ''; // The adjacent name labels the logo without duplicate screen-reader output.
  image.width = 28;
  image.height = 28;
  image.loading = 'lazy';
  image.decoding = 'async';
  if (logo.darkSrc) {
    image.classList.add('md-logo-light');
    const dark = image.cloneNode();
    dark.src = logo.darkSrc;
    dark.className = 'md-logo md-logo-dark';
    mark.append(dark);
  }
  mark.append(image);
  const label = el('span', 'md-brand-name', name);
  const lines = {
    'Meta Ad Library': ['Meta', 'Ad Library'],
    'Google Ads Library': ['Google', 'Ads Library'],
    'TikTok Ads Library': ['TikTok', 'Ads Library'],
    'Yahoo Finance': ['Yahoo', 'Finance'],
    'Financial Datasets': ['Financial', 'Datasets'],
    'ScrapeCreators': ['Scrape', 'Creators'],
  }[name];
  if (lines) {
    label.setAttribute('aria-label', name);
    label.replaceChildren(...lines.map(line => {
      const part = el('span', 'md-name-line', line);
      part.setAttribute('aria-hidden', 'true');
      return part;
    }));
  }
  label.dir = 'ltr';
  item.append(mark, label);
  return item;
}

export function mountDataChapter(root) {
  const copy = JSON.parse(new URLSearchParams(location.hash.slice(1)).get('dataChapter') || 'null');
  const anchor = root.querySelector('#slack');
  if (!copy || !anchor || root.querySelector('#data-tools')) return;
  const sheet = el('link', '');
  sheet.rel = 'stylesheet';
  sheet.href = '/skydive-reference/myclaw-data-chapter.css?v=data-tools-v1';
  document.head.append(sheet);
  const section = el('section', 'md-chapter');
  section.id = 'data-tools';
  section.dir = new URLSearchParams(location.search).get('direction') === 'rtl' ? 'rtl' : 'ltr';
  section.setAttribute('aria-labelledby', 'data-tools-title');
  const stage = el('div', 'md-stage home-measure');
  const heading = el('header', 'md-heading home-chapter-copy');
  const title = el('h2', 'home-chapter-title', copy.title);
  title.id = 'data-tools-title';
  title.dataset.headingLevel = '2';
  heading.append(title, el('p', 'home-chapter-description', copy.description));
  const grid = el('div', 'md-grid');
  DATA_SOURCE_GROUPS.forEach(([key, brands]) => {
    const card = el('article', 'md-card');
    const label = el('h3', '', copy.categories[key]);
    label.id = `data-tools-${key}`;
    card.setAttribute('aria-labelledby', label.id);
    const list = el('ul', 'md-brands');
    brands.forEach(brand => list.append(brandEntry(brand)));
    card.append(label, list);
    grid.append(card);
  });
  stage.append(heading, grid);
  section.append(stage);
  anchor.after(section);
  // Use the current locale's longest label, including its padding and border.
  // Measure clones so the visible labels never briefly revert to uneven widths.
  const sizeLabels = () => {
    const widths = [...grid.querySelectorAll('.md-card > h3')].map(label => {
      const probe = label.cloneNode(true);
      probe.removeAttribute('id');
      probe.setAttribute('aria-hidden', 'true');
      probe.style.cssText = 'position:absolute;visibility:hidden;width:max-content;max-width:none;white-space:nowrap;pointer-events:none';
      label.parentElement.append(probe);
      const width = Math.ceil(probe.getBoundingClientRect().width) + 2;
      probe.remove();
      return width;
    });
    grid.style.setProperty('--md-category-width', `${Math.max(...widths)}px`);
  };
  sheet.addEventListener('load', sizeLabels);
  document.fonts.ready.then(sizeLabels);
}
