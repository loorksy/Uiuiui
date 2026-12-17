import {ditModels as models} from './myclaw-model-catalog.js?v=home-v4-20261012';
const el=(tag,cls,text)=>{const n=document.createElement(tag);n.className=cls;if(text)n.textContent=text;return n;};
const logo=src=>{const n=el('img','');n.src=src;n.alt='';return n;};

// Model catalog marquee; no task selection or model-routing demonstration.
export function mountModelChapter(root,reduced){
  const copy=JSON.parse(new URLSearchParams(location.hash.slice(1)).get('modelChapter')||new URLSearchParams(location.search).get('modelChapter')||'null');
  const anchor=root.querySelector('#any-agent-team')||root.querySelector('#any-agent');
  if(!copy||!anchor)return ()=>{};
  const sheet=el('link','');sheet.rel='stylesheet';sheet.href='/skydive-reference/myclaw-model-chapter.css?v=home-v4-20261012';document.head.append(sheet);
  const section=el('section','mm-chapter');section.id='any-model';
  const stage=el('div','mm-stage home-measure');
  const heading=el('div','mm-heading');
  const title=el('h2','');title.append(document.createTextNode(copy.title),el('br',''),document.createTextNode(` ${copy.titleSecond}`));
  heading.append(el('span','mm-label ma-chapter-pill',copy.label),title,el('p','',copy.description));
  const ribbon=el('div','mm-ribbon');
  const tracks=[];
  let rowCount=0;
  const renderRibbon=()=>{
    rowCount=4;
    ribbon.replaceChildren();tracks.length=0;
  const rows=Array.from({length:rowCount},(_,row)=>models.map((_,index)=>index).filter(index=>index%rowCount===row));
  rows.forEach((indices,i)=>{
    const row=el('div',`mm-ribbon-row mm-ribbon-row-${i}`);
    const track=el('div','mm-ribbon-track');
    const group=el('div','mm-ribbon-group');
    indices.forEach(index=>{
      const [name,src,mono]=models[index];
      const chip=el('span','mm-model-chip');chip.dataset.model=name;
      const image=src?logo(src):el('span','mm-model-monogram','S');
      image.setAttribute('aria-hidden','true');if(mono)image.className='mm-brand-mono';
      chip.append(image,el('span','',name));group.append(chip);
    });
    const duplicate=group.cloneNode(true);duplicate.setAttribute('aria-hidden','true');
    track.append(duplicate.cloneNode(true),group,duplicate);row.append(track);ribbon.append(row);tracks.push(track);
  });
  };
  renderRibbon();
  let lastWidth=0,lastHeight=0,lastReduced=null;
  let lastTime=performance.now();
  let geometryDirty=true;
  sheet.addEventListener('load',()=>{geometryDirty=true;});
  document.fonts?.ready.then(()=>{geometryDirty=true;});
  const motion=tracks.map(()=>({x:0,span:0,initialized:false}));
  let hovering=false;
  ribbon.addEventListener('pointerenter',()=>{hovering=true;});
  ribbon.addEventListener('pointerleave',()=>{hovering=false;});
  function measureTracks(){
    tracks.forEach((track,i)=>{
      const state=motion[i];
      const span=track.children[1].offsetLeft-track.children[0].offsetLeft;
      state.x=state.initialized&&state.span>0?state.x*span/state.span:-span;
      state.span=span;state.initialized=true;
    });
  }
  stage.append(heading,ribbon);section.append(stage);anchor.after(section);
  // Keep the next chapter in document flow so the model stage scrolls out first.
  const following=section.nextElementSibling;
  following?.classList.add('mm-following');
  if(following)following.style.marginTop='0';
  return ()=>{
    const now=performance.now(),dt=Math.min((now-lastTime)/1000,.05);lastTime=now;
    const resized=lastWidth!==innerWidth||lastHeight!==innerHeight||lastReduced!==reduced.matches||geometryDirty;
    if(resized){
      const layout=getComputedStyle(stage);
      const contentHeight=[heading,ribbon].reduce((height,node)=>{
        const style=getComputedStyle(node);
        return height+node.offsetHeight+parseFloat(style.marginTop)+parseFloat(style.marginBottom);
      },parseFloat(layout.paddingTop)+parseFloat(layout.paddingBottom));
      const stageHeight=Math.max(innerHeight,contentHeight);
      section.classList.toggle('mm-static',reduced.matches);
      stage.style.height=reduced.matches?'auto':`${stageHeight}px`;
      stage.style.top=reduced.matches?'0px':`${Math.min(0,innerHeight-stageHeight)}px`;
      section.style.height=reduced.matches?'auto':`${stageHeight+innerHeight}px`;
      measureTracks();
      lastWidth=innerWidth;lastHeight=innerHeight;lastReduced=reduced.matches;geometryDirty=false;
    }
    const rect=section.getBoundingClientRect();
    const visible=rect.top<innerHeight&&rect.bottom>0;
    if(!visible)return;
    tracks.forEach((track,i)=>{
      const state=motion[i];
      if(!reduced.matches&&!hovering){
        state.x+=(i%2===1?1:-1)*18*dt;
        if(state.span>0){while(state.x>-state.span)state.x-=state.span;while(state.x< -state.span*2)state.x+=state.span;}
      }
      track.style.transform=`translate3d(${state.x.toFixed(3)}px,0,0)`;
    });
  };
}
