// Generated fictional persona portraits, not customer photos.
// Keep this mapping local to testimonials; agent avatars elsewhere stay unchanged.
const storyPortraits = [
  'james',
  'mia',
  'sarah',
  'alex',
  'omar',
  'luca',
];
const storyAvatar = index => `/skydive-reference/assets/story-people/${storyPortraits[index]}-v1.webp`;

const storyQuoteColors = ['pink', 'orange', 'red', 'blue', 'yellow', 'green'];

function quoteMark(text, index) {
  const mark = document.createElement('span');
  mark.className = 'myclaw-story-quote-mark';
  mark.textContent = text;
  // Soften the current template palette toward its theme-aware foreground.
  mark.style.color = `color-mix(in srgb, var(--color-skydive-${storyQuoteColors[index]}) 75%, var(--color-marketing-ink))`;
  return mark;
}

// Adapt content in place: preserve the reference layout, classes and carousel.
export function mountStories(root, copy) {
  const section = root.querySelector('.social-proof-section');
  if (!section || !copy?.items?.length) return;
  if (!document.querySelector('[data-myclaw-quote-style]')) {
    const style = document.createElement('style');
    style.dataset.myclawQuoteStyle = '';
    // Inline marks preserve the template's line height and fixed card geometry.
    style.textContent = '.social-proof-section .myclaw-story-quote-mark{font-family:var(--font-sans);font-size:1.5em;font-weight:400;line-height:0;vertical-align:-.12em;color:var(--color-skydive-red);padding-inline:0}';
    document.head.append(style);
  }
  section.id = 'customer-stories';
  section.querySelector('h2').textContent = copy.description;
  const featuredIndex = 1;
  const featured = copy.items[featuredIndex];
  const feature = section.children[1];
  const details = feature.children[1];
  // Keep the original desktop/mobile portrait slots and their dimensions.
  feature.querySelectorAll('img').forEach(image => {
    image.src = storyAvatar(featuredIndex);
    image.alt = '';
  });
  details.querySelector('svg')?.remove();
  const attribution = featured.attribution.split(' · ');
  const cite = details.querySelector('cite');
  cite.textContent = copy.previewNames[featuredIndex];
  cite.nextElementSibling.textContent = attribution[0];
  const quote = details.querySelector('blockquote');
  quote.replaceChildren(quoteMark(copy.quoteOpen, featuredIndex), document.createTextNode(copy.quotes[featuredIndex]), quoteMark(copy.quoteClose, featuredIndex));
  const context = details.lastElementChild;
  const rows = [...context.children];
  rows[0].remove();
  const secondLine = rows[1].querySelector('span').cloneNode(false);
  secondLine.textContent = attribution[1] || '';
  rows[1].replaceChildren(secondLine);
  const carousel = section.querySelector('.social-proof-carousel');
  carousel.setAttribute('aria-label', copy.moreLabel);
  const items = copy.items.map((item, index) => ({...item, index, previewName: copy.previewNames[index], avatar: storyAvatar(index)})).filter((_, index) => index !== featuredIndex);
  carousel.querySelectorAll('ul').forEach(list => {
    const template = list.firstElementChild.cloneNode(true);
    list.replaceChildren(...items.map(item => {
      const card = template.cloneNode(true);
      // Source mobile ordering differs from desktop; translated cases use
      // source order consistently while retaining all size/spacing classes.
      [...card.classList].filter(name => name.includes(':order-')).forEach(name => card.classList.remove(name));
      const image = card.querySelector('img');
      image.src = item.avatar;
      image.alt = '';
      const name = card.querySelector('cite');
      name.textContent = item.previewName;
      name.nextElementSibling.textContent = item.attribution;
      card.querySelector('blockquote').replaceChildren(quoteMark(copy.quoteOpen, item.index), document.createTextNode(copy.quotes[item.index]), quoteMark(copy.quoteClose, item.index));
      return card;
    }));
  });
}
