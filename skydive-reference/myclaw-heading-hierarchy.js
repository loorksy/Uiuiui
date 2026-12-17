// Keep heading semantics independent from the cloned animation scenes.
export function alignHeadingHierarchy(root) {
  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet';
  sheet.href = '/skydive-reference/myclaw-heading-hierarchy.css?v=home-v4-20261012';
  document.head.append(sheet);

  function heading(node, level, id, parentId) {
    if (!node) return;
    const title = document.createElement(level);
    for (const attribute of node.attributes) title.setAttribute(attribute.name, attribute.value);
    title.replaceChildren(...node.childNodes);
    title.id = id;
    title.classList.add('home-chapter-title');
    title.dataset.headingLevel = level;
    node.replaceWith(title);
    title.parentElement.classList.add("home-chapter-copy");
    title.parentElement.querySelector("p")?.classList.add("home-chapter-description");
    title.closest('section')?.setAttribute('aria-labelledby', [parentId, id].filter(Boolean).join(' '));
  }

  for (const [sectionId, active, level, parentId] of [
    ['any-agent', 0, 'h2', null],
    ['any-agent-team', 1, 'h2', null],
  ]) {
    const section = root.querySelector(`#${sectionId}`);
    section?.querySelectorAll('.ma-chapter-heading h2').forEach((node, index) => {
      if (index === active) heading(node, level, `${sectionId}-title`, parentId);
      else {
        const inactive = document.createElement('div');
        inactive.className = node.className;
        inactive.textContent = node.textContent;
        inactive.setAttribute('aria-hidden', 'true');
        node.replaceWith(inactive);
      }
    });
  }
  heading(root.querySelector('#any-model .mm-heading h2'), 'h2', 'any-model-title');
  heading(root.querySelector('#one-memory .mm-heading h2'), 'h2', 'one-memory-title');
  heading(root.querySelector('#anytime-title'), 'h2', 'anytime-title');
  heading(root.querySelector('#cloud-computer-title'), 'h2', 'cloud-computer-title');
  const phone = root.querySelector('[aria-label="Phone lock screen"]');
  const anywhere = phone?.closest('section');
  if (anywhere) {
    anywhere.id = 'anywhere';
    heading(anywhere.querySelector('h3'), 'h2', 'anywhere-title');
  }
  heading(root.querySelector('#tools .mw-tools-heading h2'), 'h2', 'tools-title');
  heading(root.querySelector('#any-task .mk-heading h2'), 'h2', 'any-task-title');
  // Tools is an independent chapter after all five A chapters.
  const tools = root.querySelector('#tools');
  const task = root.querySelector('#any-task');
  if (tools && task) task.after(tools);
}
