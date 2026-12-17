// Native disclosure semantics preserve keyboard access without another widget dependency.
export function mountFaq(root, copy) {
  const stories = root.querySelector('#customer-stories');
  if (!stories || !copy?.items?.length) return;
  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet'; sheet.href = '/skydive-reference/myclaw-faq.css?v=home-v4-20261012';
  document.head.append(sheet);
  const section = document.createElement('section');
  section.id = 'faq'; section.className = 'mf-faq';
  section.setAttribute('aria-labelledby', 'mf-title');
  const label = document.createElement('span'); label.className = 'mf-label'; label.textContent = copy.label;
  const title = document.createElement('h2'); title.id = 'mf-title'; title.textContent = copy.title;
  section.append(label, title);
  copy.items.forEach(item => {
    const detail = document.createElement('details'); detail.name = 'home-faq';
    const question = document.createElement('summary'); question.textContent = item.question;
    const answer = document.createElement('p'); answer.textContent = item.answer;
    detail.append(question, answer); section.append(detail);
  });
  stories.after(section);
}
