// A short native sticky runway for animation scenes that fit the viewport.
// Long scenes, the opening and overview retain ordinary document flow.
export function mountSceneHolds(scroller,scenes,reduced){
  const refresh=()=>{
    const height=scroller.clientHeight;
    scenes.forEach(scene=>{
      const stage=scene.firstElementChild;
      if(!stage)return;
      const stageHeight=stage.getBoundingClientRect().height;
      const fits=scroller.clientWidth>=768&&!reduced.matches&&stageHeight>0&&stageHeight<=height+2;
      scene.classList.toggle('ma-pinned-scene',fits);
      const value=`${Math.max(height,stageHeight)}px`;
      if(scene.style.getPropertyValue('--ma-stage-height')!==value)scene.style.setProperty('--ma-stage-height',value);
    });
  };
  const observer=new ResizeObserver(refresh);
  scenes.forEach(scene=>{if(scene.firstElementChild)observer.observe(scene.firstElementChild);});
  observer.observe(scroller);
  reduced.addEventListener('change',refresh);refresh();
  return ()=>{
    observer.disconnect();reduced.removeEventListener('change',refresh);
    scenes.forEach(scene=>{scene.classList.remove('ma-pinned-scene');scene.style.removeProperty('--ma-stage-height');});
  };
}
