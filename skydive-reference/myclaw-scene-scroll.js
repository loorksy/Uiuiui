// Native document flow. No snapping, wheel/touch interception or scroll writes.
export function mountSceneScroll(root, scroller, hero, channels) {
  const overview = root.querySelector('[data-myclaw-overview]');
  if (!overview) return () => {};
  const originalParent = overview.parentElement, originalNext = overview.nextSibling;
  const staticCopy = originalParent.parentElement === hero && originalParent !== hero.firstElementChild;
  const parentNext = originalParent.nextSibling;
  const section = document.createElement('section');
  section.id = 'five-a-overview';
  section.className = 'ma-flow-scene ma-flow-overview';
  section.append(overview);
  if (staticCopy) originalParent.remove();
  hero.parentElement.after(section);
  overview.inert = false;
  hero.dataset.sceneFlow = 'true';
  const scenes = [hero,section,root.querySelector('#any-agent'),root.querySelector('#any-agent-team'),
    root.querySelector('#any-model'),root.querySelector('#anytime'),root.querySelector('#cloud-computer'),root.querySelector('#cloud-hardware'),
    channels,root.querySelector('#any-task'),root.querySelector('#tools')].filter(Boolean);
  scenes.forEach(scene => scene.classList.add('ma-flow-scene'));
  scroller.classList.add('ma-native-scenes');
  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet';sheet.href = '/skydive-reference/myclaw-scene-scroll.css?v=home-v4-20261012';
  document.head.append(sheet);
  return () => {
    scroller.classList.remove('ma-native-scenes');
    scenes.forEach(scene => scene.classList.remove('ma-flow-scene'));
    delete hero.dataset.sceneFlow;
    if (staticCopy) hero.insertBefore(originalParent,parentNext);
    originalParent.insertBefore(overview,originalNext);
    section.remove();sheet.remove();
  };
}
