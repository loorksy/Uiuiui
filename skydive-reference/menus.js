export function setupMenus(root) {
  const compactMenu = matchMedia('(max-width: 991px)');
  let open = null, panel = null, menus = null, closeTimer=0;
  const cancelClose=()=>clearTimeout(closeTimer);
  const delayedClose=()=>{cancelClose();closeTimer=setTimeout(close,140);};
  const position=()=>{
    if(!panel||compactMenu.matches||!open)return;
    const wrapper=panel.firstElementChild,box=open.getBoundingClientRect();
    const x=Math.max(12,Math.min(box.left,innerWidth-wrapper.offsetWidth-24));
    wrapper.style.transform=`translate(${x}px, ${box.bottom+14}px)`;
    wrapper.style.setProperty('--radix-popper-anchor-width',`${box.width}px`);
    wrapper.style.setProperty('--radix-popper-anchor-height',`${box.height}px`);
  };
  const close = () => {
    cancelClose();
    if(panel){
      const leaving=panel,content=leaving.querySelector('[data-state="open"]');
      if(content){content.dataset.state='closed';leaving.style.pointerEvents='none';setTimeout(()=>leaving.remove(),180);}else leaving.remove();
    }
    panel = null; root.inert = false;
    open?.setAttribute('aria-expanded', 'false'); open = null;
  };
  function show(key) {
    if(compactMenu.matches&&panel){
      const template=document.createElement('template');template.innerHTML=menus[key];
      const next=template.content.querySelector('[role="dialog"]'),live=panel.querySelector('[role="dialog"]');
      live.children[1].replaceWith(next.children[1].cloneNode(true));
      const panes=live.children[2].children,nextPanes=next.children[2].children;
      panes[1].innerHTML=nextPanes[1].innerHTML;
      [...panes].forEach((pane,i)=>{pane.className=nextPanes[i].className;pane.inert=nextPanes[i].hasAttribute('inert');});
      live.querySelector('button')?.focus();return;
    }
    panel?.remove(); panel = document.createElement('div');
    panel.innerHTML = menus[key];
    panel.querySelectorAll('[style]').forEach(el => {
      if (el.style.opacity) el.style.opacity = '1';
    });
    document.body.append(panel); position();
    if (compactMenu.matches) {root.inert = true; panel.querySelector('button')?.focus();}
  }
  const activate=async button=>{
    cancelClose();if(open===button)return;
    close();open=button;button.setAttribute('aria-expanded','true');
    menus ||= await fetch('/skydive-reference/menus.json').then(r=>r.json());
    if(open===button)show(compactMenu.matches?'mobile':button.textContent.trim().toLowerCase());
  };
  const enter=event=>{
    if(compactMenu.matches||event.pointerType==='touch')return;
    const button=event.target.closest('nav button');
    if(button)void activate(button);else if(panel?.contains(event.target))cancelClose();
  };
  const leave=event=>{
    if(compactMenu.matches)return;
    if(open?.contains(event.target)||panel?.contains(event.target)){
      if(open?.contains(event.relatedTarget)||panel?.contains(event.relatedTarget))return;
      delayedClose();
    }
  };
  const click = async event => {
    const action = event.target.closest('button');
    if (panel?.contains(event.target)) {
      const label = action?.getAttribute('aria-label') || '';
      if (label === 'Close menu') {const prior = open; close(); prior?.focus();}
      else if (label.startsWith('Back to menu')) show('mobile');
      else if (action?.textContent.trim() === 'Product') show('mobileProduct');
      else if (action?.textContent.trim() === 'Solutions') show('mobileSolutions');
      return;
    }
    const button = event.target.closest('nav button');
    if (!button) {close(); return;}
    if(button===open){if(compactMenu.matches)close();return;}
    await activate(button);
  };
  const keydown = event => {
    if (event.key === 'Escape') {const prior = open; close(); if(compactMenu.matches)prior?.focus();}
    if (event.key === 'Tab' && panel && compactMenu.matches) {
      const items = [...panel.querySelectorAll('a[href],button')].filter(el=>!el.closest('[inert]'));
      const first = items[0], last = items.at(-1);
      if (event.shiftKey && document.activeElement === first) {event.preventDefault();last?.focus();}
      if (!event.shiftKey && document.activeElement === last) {event.preventDefault();first?.focus();}
    }
  };
  const resize=()=>{if(open&&compactMenu.matches!==root.inert)close();else position();};
  window.addEventListener('resize',resize);
  document.addEventListener('pointerover',enter);document.addEventListener('pointerout',leave);
  document.addEventListener('focusin',enter);document.addEventListener('focusout',leave);
  document.addEventListener('click', click); document.addEventListener('keydown', keydown);
  return () => {close();window.removeEventListener('resize',resize);document.removeEventListener('pointerover',enter);document.removeEventListener('pointerout',leave);document.removeEventListener('focusin',enter);document.removeEventListener('focusout',leave); document.removeEventListener('click', click); document.removeEventListener('keydown', keydown);};
}
