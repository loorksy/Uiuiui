const assetRoot = '/skydive-reference/assets/one-memory/';
const el = (tag, className, text) => {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
};

function artwork(file, className, width, height) {
  const image = el('img', className);
  image.src = `${assetRoot}${file}.webp`;
  image.alt = '';
  image.width = width;
  image.height = height;
  image.loading = 'lazy';
  image.decoding = 'async';
  return image;
}

function earlierMoment(copy, index, illustration, agent) {
  const moment = el('li', `mn-moment mn-moment-${index + 1}`);
  moment.append(
    el('h3', 'mn-when', copy.stages[index]),
    el('p', 'mn-bubble', copy.prompts[index]),
    artwork(illustration, 'mn-object', 480, 400),
    artwork(agent, 'mn-agent', 160, 180),
  );
  return moment;
}

function hiringPoster(copy) {
  // A fictional output, not a live job listing or an actionable application link.
  const poster = el('div', 'mn-poster');
  const flourish = el('span', 'mn-flourish');
  flourish.setAttribute('aria-hidden', 'true');
  const details = el('p', 'mn-job-details');
  details.append(el('span', '', copy.remote), el('span', '', copy.timezones));
  const invitation = el('span', 'mn-job-invitation', copy.invitation);
  const arrow = el('span', 'mn-arrow', '↗');
  arrow.setAttribute('aria-hidden', 'true');
  invitation.append(arrow);
  poster.append(flourish, el('span', 'mn-job-eyebrow', copy.eyebrow), el('h4', 'mn-job-title', copy.role), details, invitation);
  return poster;
}

// Static illustrative conversations: no account, agent, memory or database requests.
export function mountMemoryChapter(root) {
  const copy = JSON.parse(new URLSearchParams(location.hash.slice(1)).get('memoryChapter') || 'null');
  const anchor = root.querySelector('#any-model');
  if (!copy || !anchor || root.querySelector('#one-memory')) return;
  const sheet = el('link', '');
  sheet.rel = 'stylesheet';
  sheet.href = '/skydive-reference/myclaw-memory-chapter.css?v=recruiting-4';
  document.head.append(sheet);
  const section = el('section', 'mn-chapter');
  section.id = 'one-memory';
  section.dir = new URLSearchParams(location.search).get('direction') === 'rtl' ? 'rtl' : 'ltr';
  const stage = el('div', 'mn-stage home-measure');
  const heading = el('div', 'mm-heading');
  heading.append(el('span', 'ma-chapter-pill', copy.label), el('h2', '', copy.title), el('p', '', copy.description));
  const figure = el('figure', 'mn-figure');
  const story = el('ol', 'mn-story');
  const outcome = el('li', 'mn-moment mn-outcome');
  const reply = el('div', 'mn-response');
  reply.append(artwork('finn', 'mn-agent', 160, 180), el('p', 'mn-bubble mn-answer', copy.reply));
  outcome.append(el('h3', 'mn-when', copy.stages[2]), el('p', 'mn-bubble', copy.prompts[2]), reply, hiringPoster(copy.job));
  story.append(earlierMoment(copy, 0, 'laptop-agents', 'nova'), earlierMoment(copy, 1, 'clocks', 'lena'), outcome);
  figure.append(story, el('figcaption', 'mn-caption', copy.caption));
  stage.append(heading, figure);
  section.append(stage);
  anchor.after(section);
  // Content stays visible without motion; a single gentle entrance on first view.
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    section.classList.add('mn-seen');
    observer.disconnect();
  }, { threshold: 0.2 });
  observer.observe(section);
}
