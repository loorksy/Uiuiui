const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/agent-machine-painter-MlBIt0cH.js","assets/app-logo-shape-CCoH5iO5.js","assets/provider-logo-shape-1qgHe_32.js","assets/landing-content-BnSA2ZaR.js","assets/compare-TArtVBlM.js","assets/site-metadata-uVVks2YG.js","assets/landing-links-CmLApbSx.js","assets/rival-mark-shapes-Cs66uAFy.js","assets/agent-machine-Cbi3miAJ.js","assets/AgentAvatar-Dh903Owh.js","assets/AgentAvatar-DfyhqzsV.js","assets/web-Cu6A-EXL.js","assets/utils-BQIQzfXC.js","assets/bloub-avatar-qthjJ2KD.js","assets/ipc-CjWv6iZr.js","assets/runtime-values-DsYdUoN6.js","assets/plugin-links-CSt5Ybii.js","assets/validation-CUJHNXrp.js","assets/agent-template-links-Cw8J651v.js","assets/credit-media-DAFeWUHH.js","assets/chat-chart-DBObheNV.js","assets/plush-1nZWdWSB.js","assets/document-rendering-cXCBex-5.js","assets/on-screen-BdP4ypXh.js"])))=>i.map(i=>d[i]);
import{Hn as e,Un as t,ca as n,fa as r}from"./xOPaXELf-CeL8871j.js";import{$ as i,C as a,D as o,J as s,N as c,R as l,S as u,T as d,U as f,V as p,_ as m,a as h,c as g,ct as _,dt as v,f as y,g as b,j as x,k as S,l as C,mt as w,o as T,p as E,s as D,st as O,u as k,v as A,w as j,x as M,y as N}from"./web-Cu6A-EXL.js";import{t as P}from"./link-BmtudRaa.js";import{J as F,W as I,Y as L,a as R,at as z,ct as B,it as V,s as H,t as U}from"./SiteHeader-CNAOjCwP.js";import{t as W}from"./useMatch-BUppr4Yi.js";import{t as ee}from"./preload-helper-BLdHbfdN.js";import"./referral-CAq7icCA.js";import{t as G}from"./src-cSr3roFm.js";import{t as K}from"./PlatformLogo-I5wA6x4F.js";import{t as q}from"./ProviderLogo-Cz_pvkWB.js";import{a as J,l as te}from"./utils-BQIQzfXC.js";import{i as Y,r as ne,t as re}from"./landing-links-CmLApbSx.js";import{t as ie}from"./compare-TArtVBlM.js";import{n as ae,t as X}from"./download-platforms-LS9RqQVt.js";import{n as oe}from"./text-slots-DHG5nzRF.js";import{t as se}from"./_home-7RuxsLaR.js";import{n as ce,r as le}from"./analytics-BJGgkXZa.js";import{a as ue,c as de,d as fe,f as Z,g as Q,h as pe,i as me,l as he,m as ge,o as _e,p as ve,r as ye,s as be,t as xe,u as Se}from"./landing-content-BnSA2ZaR.js";import{f as Ce}from"./license-CF_RBscF.js";import{n as we,t as Te}from"./mobile-apps-C0oPK_VE.js";import{a as Ee,c as De,i as Oe,l as ke,n as Ae,o as je,r as Me,s as Ne,t as Pe,u as Fe}from"./agent-machine-Cbi3miAJ.js";import{t as Ie}from"./android-apk-I_o33tFs.js";import{t as Le}from"./ContentCallToAction-BvOVDJTp.js";import{n as Re,r as ze,t as Be}from"./HeroDownloadSelector-Dc51EZzj.js";import{t as Ve}from"./RivalMark-yMGUH3jB.js";import{n as He}from"./landing-preview-messages-dixt7Vo7.js";import{t as Ue}from"./LandingGlow-CJktDMnG.js";import{m as We}from"./src-pXh4fadm.js";import{t as Ge}from"./money-DxPptWAU.js";import{n as Ke}from"./OrderForm-DHHuyuqF.js";function qe(e,t,n,r){let i=t.getBoundingClientRect();return[(e.clientX-i.left)*n/i.width,(e.clientY-i.top)*r/i.height]}function Je([e,t],[n,r]){return Math.hypot(e-n,t-r)}function Ye(e,t,n){let r=null,i=n?35:8;for(let a of Ae.toReversed()){let o=e.cables[a];if(!o)continue;let s=!n&&o===e.hover?3:0,c=Math.min(Je(t,Pe(e,o,`top`)),Je(t,Pe(e,o,`bottom`)))-43;for(let e of o.path)c=Math.min(c,Je(t,e)-18);if(c<=s)return o;c-s<i&&(r=o,i=c-s)}return r}function Xe({state:e,draw:t,click:n,connect:r,playing:i,defer:a,syncTasks:o,syncTime:s}){let c=null,l=(e,t,n,r)=>{e.setPointerCapture(t.pointerId),e.style.cursor=`grabbing`,c={id:t.pointerId,element:e,start:[t.clientX,t.clientY],move:n,end:r,dragged:!1},a()},u=e=>{c&&e.pointerId===c.id&&(Je(c.start,[e.clientX,e.clientY])>=4&&(c.dragged=!0),c.move(e,c.dragged))},d=e=>{let n=c;n&&(c=null,n.element.hasPointerCapture(n.id)&&n.element.releasePointerCapture(n.id),n.element.style.cursor=``,n.end(e,n.dragged),a(),t())},f=e=>{e.pointerId===c?.id&&(u(e),d(!1))},p=e=>{e&&e.pointerId!==c?.id||d(!0)},m=e=>{e.key===`Escape`&&p()},h=r=>{let i=Math.max(0,Math.min(100,Math.round(r)))/100;e.level!==i&&(Math.floor(i*12)!==Math.floor(e.level*12)&&n(300+i*600),e.level=i,t())},g=n=>{if(c||!n.isPrimary||n.button!==0)return;let r=n.currentTarget,i=r.querySelector(`input`);if(!i)return;let a=e=>qe(e,r,260,260),[o,s]=a(n),u=e.level*100,d=Math.hypot(o-130,s-130),f=d<48,p=s>211&&Math.abs(o-130)>84,m=Math.atan2(o-130,130-s),g=d>94&&!p?Math.max(0,Math.min(100,50+m*100/4.8)):u,_=t=>{h(t),i.value=String(Math.round(e.level*100))};e.dialing=!0,l(r,n,(e,t)=>{if(!t)return;let[n,r]=a(e);if(f)_(u+(n-o+s-r)/2);else{if(Math.hypot(n-130,r-130)<24)return;let e=Math.atan2(n-130,130-r),t=e-m;m=e,g=Math.min(100,Math.max(0,g+Math.atan2(Math.sin(t),Math.cos(t))*100/4.8)),_(g)}},(t,n)=>{e.dialing=!1,t?_(u):!n&&!f&&_(p?u+(o<130?-5:5):50+m*100/4.8)}),t()},_=t=>{t.settling=i()?{start:e.seconds,top:Pe(e,t,`top`),bottom:Pe(e,t,`bottom`)}:null},v=(t,n,i)=>{let a=e.cables.find(e=>e[n]===i);a&&a!==t&&(_(a),a[n]=t[n],t[n]=i,r(t))},y=(e,t=1)=>{c||(_(e),v(e,`bottom`,(e.bottom+t+3)%3))},b=n=>{e.hover!==n&&(e.hover=n,t())},x=r=>{if(c||!r.isPrimary||r.button!==0)return;let i=r.currentTarget,a=e=>qe(e,i,637,414),o=a(r),s=Ye(e,o,r.pointerType===`touch`);if(!s)return;let u=o[1]<222?`top`:`bottom`;e.hover=null,e.drag={cable:s,row:u,point:Pe(e,s,u),target:null},l(i,r,(r,i)=>{let o=e.drag;if(!o||!i)return;let[s,c]=a(r),l=Math.max(0,Math.min(2,Math.round((s-102)/216.5))),u=Math.abs(c-222)<16?o.row:c<222?`top`:`bottom`,d=De(u,l),f=Je([s,c],d),p=f<92&&s>=0&&s<=637&&c>=0&&c<=414?l:null;p!==null&&(o.target!==p||o.row!==u)&&n(390),p!==null&&(o.row=u),o.target=p;let m=p===null?0:Math.max(0,1-f/65);o.point=[Math.max(36,Math.min(601,s+(d[0]-s)*m)),Math.max(90,Math.min(342,c+(d[1]-c)*m))],t()},(t,n)=>{let r=e.drag;n&&_(s),e.drag=null,r&&!t&&(n?r.target!==null&&v(s,r.row,r.target):y(s))}),t()},S=t=>{c||t.pointerType===`touch`||t.buttons||(b(Ye(e,qe(t,t.currentTarget,637,414),!1)),t.currentTarget.style.cursor=e.hover?`grab`:`default`)},C=n=>{let r=Ee(e);e.pull=null;let a=(-n%e.tasks.length+e.tasks.length)%e.tasks.length;e.tasks=[...e.tasks.slice(a),...e.tasks.slice(0,a)],e.feedAt=e.seconds,e.feed=i()?r-n:0,o(),t()},w=()=>{e.printAt=1/0;let t=e.tasks.findIndex(t=>t.agent===e.current.agent);if(t<0)return;let n=e.tasks[t];n?.checked&&(n.changedAt=e.seconds+(i()?.1:-1)),C(t===2?1:-t)},T=r=>{let s=e.tasks[r];s&&(e.printAt=1/0,e.tasks[r]={...s,checked:!s.checked,changedAt:e.seconds-+!i()},s.checked?(e.smileAt=-10,e.partyAt=-10):(e.smileAt=e.seconds,e.tasks.every(e=>e.checked)&&(e.partyAt=e.seconds)),n(s.checked?340:1040),o(),a(),t())},E=(r,i)=>{if(c||!r.isPrimary||r.button!==0)return;let a=r.currentTarget,o=a.getBoundingClientRect().height,s=Ee(e);e.pull=s;let u=e.printAt;e.printAt=1/0;let d=r.clientY;l(a,r,(r,i)=>{if(!i)return;let a=s+(r.clientY-d)/o;Math.round(a)!==Math.round(e.pull??0)&&n(610),e.pull=a,t()},(t,n)=>{let r=e.pull??0;if(!n&&!t){let e=(i-Math.round(r)%3+3)%3;T(e)}t&&(e.printAt=u),C(t?0:Math.round(r))}),t()},D=t=>{c||(e.printAt=1/0,n(610),C(t),a())},O=(n,r=!1)=>{n!==e.minutes&&(e.before=e.minutes,e.minutes=n,e.flipAt=e.seconds-(r||!i()?1:0),s(),t())},k=(t,r,i=!1)=>{let a=t===`hour`?24:60,o=(r%a+a)%a-Me(e.minutes,t);e.advanceAt=1/0,o&&(O(e.minutes+o*(t===`hour`?60:1),i),n(t===`hour`?420:570))},A=(n,r)=>{if(c||!n.isPrimary||n.button!==0)return;let i=n.currentTarget,a=i.getBoundingClientRect(),o=n.clientY,s=Me(e.minutes,r),u=e.advanceAt;e.advanceAt=1/0,e.adjusting=r,l(i,n,(e,t)=>{if(!t)return;let n=Math.round((o-e.clientY)/Math.max(12,a.height/6));k(r,s+n,!0)},(t,n)=>{e.adjusting=null,t?(k(r,s,!0),e.advanceAt=u):n||k(r,s+(o<a.top+a.height*.55?1:-1))}),t()},j=r=>{e.switchFrom=ke(e),e.switchDrag=null,e.switchedAt=e.seconds-+!i(),r!==e.routine&&(e.routine=r,e.advanceAt=1/0,n(r?940:280),s()),t()};return{paper:E,toggleTask:T,roll:D,print:w,clock:A,setField:k,slideRoutine:(n,r)=>{if(c||!n.isPrimary||n.button!==0)return;let i=n.currentTarget,a=i.getBoundingClientRect().width*r,o=ke(e),s=n.clientX;l(i,n,(n,r)=>{r&&(e.switchDrag=Math.max(0,Math.min(1,o+(n.clientX-s)/a)),t())},(t,n)=>{j(t?e.routine:n?(e.switchDrag??o)>=.5:!e.routine)})},toggleRoutine:()=>j(!e.routine),tick:t=>{!t&&e.seconds>=e.printAt&&e.pull===null&&w(),e.seconds>=e.advanceAt&&(O(e.minutes===480?478:e.minutes+1),e.advanceAt=e.seconds+3)},busy:()=>c!==null,dial:g,patch:x,move:u,release:f,cancel:p,cancelOnEscape:m,cycle:y,hoverPatch:S,hoverClock:(e,t)=>{!c&&e.pointerType!==`touch`&&b(t)},leave:()=>b(null),setLevel:h}}var Ze=S(`<section class="landing-section landing-machine"aria-labelledby=machine-title id=machine><div class=landing-section-inner><header class="landing-section-heading machine-heading"><h2 id=machine-title></h2><p id=machine-guide></p></header><div class=machine-case><div class=machine-stage><canvas role=img aria-labelledby=machine-title aria-describedby=machine-guide></canvas><!$><!/></div><!$><!/>`),Qe=S(`<button type=button class=machine-hit>`),$e=S(`<div class=machine-dial><input type=range min=0 max=100 value=61>`),et=S(`<div class=machine-patch>`),tt=S(`<button type=button class="machine-hit machine-routine">`),nt=S(`<button type=button class="machine-hit machine-key">`),rt=S(`<button type=button class="machine-hit machine-task">`),it=S(`<button type=button class="machine-hit machine-plug">`),at=S(`<div class=machine-time><input type=range min=0 aria-orientation=vertical>`),ot=S(`<div class=machine-toolbar><div class=machine-status aria-atomic=true></div><div class=machine-controls><button type=button></button><button type=button>`),st=S(`<bdi class=machine-agent>`),ct=S(`<bdi>`);function lt(e,t,n=0,r=0,i=1,a=1){return{left:`${(t.x+n*t.width)/e.width*100}%`,top:`${(t.y+r*t.height)/e.height*100}%`,width:`${i*t.width/e.width*100}%`,height:`${a*t.height/e.height*100}%`}}function ut(){let e=ze();return p(l,{keyed:!0,get when(){return e().machine},children:e=>p(dt,{text:e})})}function dt(i){let l=()=>i.text,[f,g]=s(Fe),[v,S]=s(!0),[C,w]=s(!0),[T,D]=s(!1),[O,P]=s(!1),F=je.map((e,t)=>({top:t,bottom:(t+1)%3,path:[],settling:null})),I=e=>{let t=F.find(t=>je[t.top]===e);if(!t)throw RangeError(`Missing connection`);return t},L={seconds:0,level:.61,cables:F,drag:null,hover:null,dialing:!1,dialFocus:!1,held:null,keyAt:-.33,gaze:null,pressedAt:-.33,smileAt:-10,partyAt:-10,tasks:je.toReversed().map(e=>({...Oe(l(),I(e)),checked:!0,changedAt:-1})),pull:null,feed:0,feedAt:-1,printAt:.77,routine:!0,switchedAt:-1,switchFrom:1,switchDrag:null,minutes:478,before:478,flipAt:-1,advanceAt:2.12,adjusting:null,current:Oe(l(),I(`Claude`))},[R,z]=s(L.tasks.slice()),[B,V]=s(L.minutes),[H,U]=s(L.routine),[W,G]=s(L.current),K=()=>je.map(e=>Oe(l(),I(e))),[q,J]=s(K()),te,Y,ne=-1,re=!1,ie=!1,ae=0,X=2.67,se,ce=()=>{},le=()=>{ae&&cancelAnimationFrame(ae),ae=0,se?.(f(),v())},ue=()=>{ae||=requestAnimationFrame(le)},de=e=>{if(window.AudioContext&&C())try{Y??=new AudioContext;let t=Y.currentTime,n=Y.createOscillator(),r=Y.createGain();n.type=`triangle`,n.frequency.setValueAtTime(e,t),n.frequency.exponentialRampToValueAtTime(70,t+.041),r.gain.setValueAtTime(.055,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.055),n.connect(r).connect(Y.destination),n.start(t),n.stop(t+.06)}catch{w(!1)}},fe=(e,t=!1,n=!1)=>{L.smileAt=-10,L.partyAt=-10,L.current=Oe(l(),I(e)),G(L.current),L.pressedAt=L.seconds-(v()?.085:2.4),L.keyAt=t?-1:L.pressedAt,L.printAt=L.seconds+1.02,v()||Q.print(),X=L.seconds+(n?3:9),n||(de(t?480:830),le())},Z=()=>{X=L.seconds+9},Q=Xe({state:L,draw:ue,click:de,playing:v,defer:Z,syncTasks:()=>z(L.tasks.slice()),syncTime:()=>{V(L.minutes),U(L.routine)},connect:e=>{let t=K();J(t),L.tasks=L.tasks.map(e=>({...e,...t.find(t=>t.agent===e.agent)})),z(L.tasks.slice()),fe(Oe(l(),e).provider,!0)}}),pe=e=>{L.held!==e&&(L.held=e,ue())},me=e=>{if(!e){Q.cancel();for(let e of F)e.settling=null;L.keyAt=-1,L.feed=0,L.flipAt=-1,L.switchedAt=-1;for(let e of L.tasks)e.changedAt=-1}S(e),ce()},he=()=>{let e=performance.now();e-ne<550&&ne>=0?L.partyAt=L.seconds:(L.partyAt=-10,L.smileAt=L.seconds),ne=e,Z(),de(1300),le()};_(()=>{let e=te;if(!e)return;let t=window.matchMedia(`(prefers-reduced-motion: reduce)`),n=!1,r=!1,i=0,a=0,o=e=>{if(i=0,n&&!document.hidden&&se){if(!v())le();else{if(!a||Q.busy()||ae||e-a>=32){if(L.seconds+=a?Math.min(.1,(e-a)/1e3):0,a=e,Q.tick(ie),L.seconds>=X&&!Q.busy()&&!L.held){let e=je.indexOf(L.current.provider);fe(je[(e+1)%3]??`Claude`,!1,!0)}le()}i=requestAnimationFrame(o)}}};ce=()=>{cancelAnimationFrame(i),a=0,n&&!document.hidden&&se&&(i=requestAnimationFrame(o))};let s=()=>me(!t.matches);s();let c=()=>{let t=e.clientWidth,n=t<690?Ne:Fe,r=Math.min(n.width,Math.round(t*window.devicePixelRatio));n!==f()&&Q.cancel(),g(n),e.width=r,e.height=Math.round(r*n.height/n.width),se?.(n,v())},u=new ResizeObserver(c);u.observe(e);let d=new IntersectionObserver(([t])=>{n=t?.isIntersecting??!1,n&&!re&&(re=!0,ee(async()=>{let{createMachinePainter:e}=await import(`./agent-machine-painter-MlBIt0cH.js`);return{createMachinePainter:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8])).then(({createMachinePainter:t})=>{r||(se=t(e,L,l()),c(),P(!0),ce())}).catch(()=>{D(!0)})),ce()});d.observe(e);let p=()=>{Q.cancel(),Q.leave(),pe(null)};window.addEventListener(`blur`,p),window.addEventListener(`keydown`,Q.cancelOnEscape),t.addEventListener(`change`,s),document.addEventListener(`visibilitychange`,ce);let m=t=>{if(!v()||t.pointerType!==`mouse`)return;let n=e.getBoundingClientRect(),r=f(),i=r.screen,a=(t.clientX-n.left)/n.width*r.width,o=(t.clientY-n.top)/n.height*r.height,s=e=>Math.max(-1,Math.min(1,e));L.gaze={x:s((a-i.x)/i.width*2-1),y:s((o-i.y)/i.height*2-1)}},h=()=>{L.gaze=null},_=e.parentElement;return _?.addEventListener(`pointermove`,m),_?.addEventListener(`pointerleave`,h),()=>{r=!0,u.disconnect(),d.disconnect(),window.removeEventListener(`blur`,p),window.removeEventListener(`keydown`,Q.cancelOnEscape),cancelAnimationFrame(ae),t.removeEventListener(`change`,s),document.removeEventListener(`visibilitychange`,ce),_?.removeEventListener(`pointermove`,m),_?.removeEventListener(`pointerleave`,h),cancelAnimationFrame(i),Y?.close()}});var ge=y(Ze),_e=ge.firstChild.firstChild,ve=_e.firstChild,ye=ve.nextSibling,be=_e.nextSibling,xe=be.firstChild,Se=xe.firstChild,Ce=Se.nextSibling,[we,Te]=E(Ce.nextSibling),Ee=xe.nextSibling,[De,ke]=E(Ee.nextSibling);b(ve,u(()=>l().title)),b(ye,u(()=>l().description));var Ae=te;return typeof Ae==`function`||Array.isArray(Ae)?N(()=>Ae,Se):te=Se,b(xe,u((()=>{var e=m(()=>!!O());return()=>e()?[p(c,{each:je,children:(e,t)=>(()=>{var n=y(nt);return n._$$click=()=>fe(e),n._$$pointerup=()=>pe(null),n.addEventListener(`pointercancel`,()=>pe(null)),n.addEventListener(`pointerleave`,()=>pe(null)),n._$$pointerdown=t=>{t.button===0&&t.isPrimary&&pe(e)},a(n,`aria-label`,e),k(()=>({e:W().provider===e?`true`:`false`,t:A(lt(f(),f().keys,(32+272*t())/868,25/332,260/868,262/332))}),({e,t},r)=>{e!==r?.e&&a(n,`aria-pressed`,e),o(n,t,r?.t)}),M(),n})()}),(()=>{var e=y(Qe);return e._$$click=he,k(()=>({e:l().face,t:A(lt(f(),f().screen))}),({e:t,t:n},r)=>{t!==r?.e&&a(e,`aria-label`,t),o(e,n,r?.t)}),M(),e})(),(()=>{var e=y($e),t=e.firstChild;return h(e,`lostpointercapture`,Q.cancel),h(e,`pointercancel`,Q.cancel),h(e,`pointerup`,Q.release,!0),h(e,`pointermove`,Q.move,!0),h(e,`pointerdown`,Q.dial,!0),t._$$input=e=>{Q.setLevel(e.currentTarget.valueAsNumber),Z()},t.addEventListener(`blur`,()=>{L.dialFocus=!1,ue()}),t.addEventListener(`focus`,()=>{L.dialFocus=!0,ue()}),k(()=>({e:A(lt(f(),f().speaker,51/362,356/634,260/362,260/634)),t:l().voice}),({e:n,t:r},i)=>{o(e,n,i?.e),r!==i?.t&&a(t,`aria-label`,r)}),M(),e})(),p(c,{each:[0,1,2],children:e=>(()=>{var t=y(rt);return t._$$keydown=e=>{(e.key===`ArrowUp`||e.key===`ArrowDown`)&&(e.preventDefault(),Q.roll(e.key===`ArrowUp`?-1:1))},t._$$click=t=>{t.detail===0&&Q.toggleTask(e)},h(t,`lostpointercapture`,Q.cancel),h(t,`pointercancel`,Q.cancel),h(t,`pointerup`,Q.release,!0),h(t,`pointermove`,Q.move,!0),t._$$pointerdown=t=>Q.paper(t,e),t.addEventListener(`blur`,()=>{ie=!1}),t.addEventListener(`focus`,()=>{ie=!0}),a(t,`data-row`,e),k(()=>({e:A(lt(f(),f().printer,72/660,(123+e*70)/414,516/660,70/414)),t:`${R()[e]?.provider} · ${R()[e]?.task}`,a:R()[e]?.checked?`true`:`false`}),({e,t:n,a:r},i)=>{o(t,e,i?.e),n!==i?.t&&a(t,`aria-label`,n),r!==i?.a&&a(t,`aria-pressed`,r)}),M(),t})()}),(()=>{var e=y(et);return h(e,`lostpointercapture`,Q.cancel),h(e,`pointercancel`,Q.cancel),h(e,`pointerup`,Q.release,!0),h(e,`pointerleave`,Q.leave),e._$$pointermove=e=>{Q.move(e),Q.hoverPatch(e)},h(e,`pointerdown`,Q.patch,!0),b(e,p(c,{each:je,children:(e,t)=>(()=>{var n=y(it);return n._$$keydown=t=>{(t.key===`ArrowLeft`||t.key===`ArrowRight`)&&(t.preventDefault(),Q.cycle(I(e),t.key===`ArrowLeft`?-1:1))},n._$$click=t=>{t.detail===0&&Q.cycle(I(e))},k(()=>({e:`${(102+216.5*t())/637*100}%`,t:`${l().patch} · ${e} → ${q()[t()]?.agent}`}),({e,t},r)=>{e!==r?.e&&d(n,`left`,e),t!==r?.t&&a(n,`aria-label`,t)}),M(),n})()})),k(()=>A(lt(f(),f().patch)),(t,n)=>{o(e,t,n)}),M(),e})(),(()=>{var e=y(tt);return e._$$click=e=>{e.detail===0&&Q.toggleRoutine()},h(e,`lostpointercapture`,Q.cancel),h(e,`pointercancel`,Q.cancel),h(e,`pointerup`,Q.release,!0),h(e,`pointermove`,Q.move,!0),e._$$pointerdown=e=>Q.slideRoutine(e,f().header?40/571:44/445),h(e,`pointerleave`,Q.leave),e.addEventListener(`pointerenter`,e=>Q.hoverClock(e,`routine`)),k(()=>({e:l().morning,t:H()?`true`:`false`,a:A(f().header?lt(f(),f().clock,0,0,1,98/414):lt(f(),f().clock,0,0,445/1012,1))}),({e:t,t:n,a:r},i)=>{t!==i?.e&&a(e,`aria-label`,t),n!==i?.t&&a(e,`aria-pressed`,n),o(e,r,i?.a)}),M(),e})(),p(c,{each:[`hour`,`minute`],children:e=>(()=>{var t=y(at),n=t.firstChild;return h(t,`lostpointercapture`,Q.cancel),h(t,`pointercancel`,Q.cancel),h(t,`pointerup`,Q.release,!0),h(t,`pointermove`,Q.move,!0),t._$$pointerdown=t=>Q.clock(t,e),h(t,`pointerleave`,Q.leave),t.addEventListener(`pointerenter`,t=>Q.hoverClock(t,e)),n._$$input=t=>Q.setField(e,t.currentTarget.valueAsNumber),a(n,`max`,e===`hour`?23:59),k(()=>({e:A(lt(f(),f().clock,((f().header?0:430)+(e===`hour`?27:286))/f().clock.width,(f().header?98:53)/f().clock.height,258/f().clock.width,210/f().clock.height)),t:Me(B(),e),a:l()[e],o:x()}),({e,t:r,a:i,o:s},c)=>{o(t,e,c?.e),r===c?.t&&s||j(n,`value`,r),i!==c?.a&&a(n,`aria-label`,i)}),M(),t})()})]:void 0})()),we,Te),b(be,u((()=>{var i=m(()=>!!O());return()=>i()?(()=>{var i=y(ot),o=i.firstChild,s=o.nextSibling.firstChild,c=s.nextSibling;return b(o,u(()=>oe(W().status,{agent:(()=>{var e=y(st);return b(e,u(()=>W().agent)),e})(),provider:(()=>{var e=y(ct);return b(e,u(()=>W().provider)),e})()}))),s._$$click=()=>{w(!C())},b(s,u((()=>{var n=m(()=>!!C());return()=>n()?p(e,{class:`machine-icon`}):p(t,{class:`machine-icon`})})())),c._$$click=()=>me(!v()),b(c,u((()=>{var e=m(()=>!!v());return()=>e()?p(n,{class:`machine-icon`}):p(r,{class:`machine-icon`})})())),k(()=>({e:v()?`off`:`polite`,t:l().sound,a:C()?`true`:`false`,o:l().sound,i:v()?l().pause:l().play,n:v()?l().pause:l().play}),({e,t,a:n,o:r,i,n:l},u)=>{e!==u?.e&&a(o,`aria-live`,e),t!==u?.t&&a(s,`aria-label`,t),n!==u?.a&&a(s,`aria-pressed`,n),r!==u?.o&&a(s,`title`,r),i!==u?.i&&a(c,`aria-label`,i),l!==u?.n&&a(c,`title`,l)}),M(),i})():void 0})()),De,ke),k(()=>({e:T(),t:O()?`true`:`false`}),({e,t},n)=>{e!==n?.e&&a(ge,`hidden`,e),t!==n?.t&&a(be,`data-ready`,t)}),ge}C([`click`,`pointerdown`,`pointermove`,`pointerup`,`input`,`keydown`]);var ft=S(`<div class=landing-download-card-top><!$><!/><span class=landing-download-status>`),pt=S(`<div class=landing-download-card-copy><h3></h3><p></p><!$><!/>`),mt=S(`<span class=landing-download-action><!$><!/><!$><!/>`),ht=S(`<div class=landing-download-actions>`),gt=S(`<section id=download class=landing-download aria-labelledby=download-title><div class=landing-download-inner><header class=landing-download-heading><h2 id=download-title></h2><p></p></header><div class=landing-download-grid><div class=landing-download-card data-download-platform=macos data-state=available></div><a class=landing-download-card data-download-platform=windows data-state=available></a><a class=landing-download-card data-download-platform=linux data-state=available></a></div><div class="landing-download-grid landing-download-grid-mobile"><!$><!/><a class=landing-download-card target=_blank data-state=available></a></div><p class=landing-download-pages><!$><!/><!$><!/><span class=landing-download-pages-mobile>`),_t=S(`<a class="landing-download-action landing-download-card-link"><!$><!/><!$><!/>`),vt=S(`<a class="landing-download-action landing-download-action-alternate"><!$><!/><!$><!/>`),yt=S(`<div class=landing-download-card data-state=available>`),bt=S(`<a class="landing-download-action landing-download-card-link"target=_blank><!$><!/><!$><!/>`),xt=S(`<a class=landing-download-card target=_blank data-state=available>`);function St(e){return[(()=>{var t=y(ft),n=t.firstChild,[r,i]=E(n.nextSibling),a=r.nextSibling;return b(t,p(K,{get platform(){return e.platform},class:`landing-download-platform-logo`}),r,i),b(a,u(()=>e.status)),t})(),(()=>{var t=y(pt),n=t.firstChild,r=n.nextSibling,i=r.nextSibling,[a,o]=E(i.nextSibling);return b(n,u(()=>e.title)),b(r,u(()=>e.description)),b(t,p(l,{get when(){return e.actions},get fallback(){return p(l,{get when(){return e.action},get children(){var t=y(mt),n=t.firstChild,[r,i]=E(n.nextSibling),a=r.nextSibling,[o,s]=E(a.nextSibling);return b(t,u(()=>e.action),r,i),b(t,p(z,{name:`arrow-up-right`,class:`landing-download-arrow`}),o,s),t}})},children:e=>(()=>{var t=y(ht);return b(t,u(()=>e())),t})()}),a,o),t})()]}function Ct(){let e,t=L(()=>e),n=()=>t()?`true`:`false`,r=ze(),i=()=>r().download,o=X.macos,s=X.windows,l=X.linux;var d=y(gt),f=d.firstChild.firstChild,m=f.firstChild,h=m.nextSibling,g=f.nextSibling,_=g.firstChild,v=_.nextSibling,x=v.nextSibling,S=g.nextSibling,C=S.firstChild,[T,O]=E(C.nextSibling),A=T.nextSibling,j=S.nextSibling,M=j.firstChild,[F,I]=E(M.nextSibling),R=F.nextSibling,[B,V]=E(R.nextSibling),H=B.nextSibling,U=w(),W=e;return typeof W==`function`||Array.isArray(W)?N(()=>W,d):e=d,b(m,u(()=>i().title)),b(h,u(()=>i().description)),b(_,p(St,{platform:`macos`,get status(){return i().available},get title(){return o.label},get description(){return o.description},get actions(){return[(()=>{var e=y(_t),t=e.firstChild,[n,r]=E(t.nextSibling),s=n.nextSibling,[c,l]=E(s.nextSibling),d=w();return b(e,u(()=>i().desktop.macos),n,r),b(e,p(z,{name:`arrow-up-right`,class:`landing-download-arrow`}),c,l),k(()=>o.href,t=>{a(e,`href`,t),D(e,d)}),e})(),(()=>{var e=y(vt),t=e.firstChild,[n,r]=E(t.nextSibling),o=n.nextSibling,[s,c]=E(o.nextSibling),l=w();return b(e,u(()=>i().intelMac),n,r),b(e,p(z,{name:`download`,class:`landing-download-action-icon`}),s,c),k(()=>ne.macos,t=>{a(e,`href`,t),D(e,l)}),e})()]}})),b(v,p(St,{platform:`windows`,get status(){return i().available},get title(){return s.label},get description(){return s.description},get action(){return i().desktop.windows}})),b(x,p(St,{platform:`linux`,get status(){return i().available},get title(){return l.label},get description(){return l.description},get action(){return i().desktop.linux}})),b(S,p(c,{each:we,children:e=>{let t=Te[e];if(e===`android`&&Ie)return(()=>{var r=y(yt);return a(r,`data-download-platform`,e),b(r,p(St,{platform:e,get status(){return i().available},get title(){return t.label},get description(){return i().phone[e].description},get actions(){return[(()=>{var n=y(bt),r=n.firstChild,[o,s]=E(r.nextSibling),c=o.nextSibling,[l,d]=E(c.nextSibling),f=w();return a(n,`rel`,re),b(n,u(()=>i().phone[e].action),o,s),b(n,p(z,{name:`arrow-up-right`,class:`landing-download-arrow`}),l,d),k(()=>t.href,e=>{a(n,`href`,e),D(n,f)}),n})(),(()=>{var e=y(vt),t=e.firstChild,[n,r]=E(t.nextSibling),o=n.nextSibling,[s,c]=E(o.nextSibling);return a(e,`href`,Y),D(e),b(e,u(()=>i().apk),n,r),b(e,p(z,{name:`download`,class:`landing-download-action-icon`}),s,c),e})()]}})),k(()=>n(),e=>{a(r,`data-revealed`,e)}),r})();var r=y(xt),o=w();return a(r,`rel`,re),a(r,`data-download-platform`,e),b(r,p(St,{platform:e,get status(){return i().available},get title(){return t.label},get description(){return i().phone[e].description},get action(){return i().phone[e].action}})),k(()=>({e:t.href,t:n()}),({e,t},n)=>{e!==n?.e&&a(r,`href`,e),t!==n?.t&&a(r,`data-revealed`,t),D(r,o)}),r}}),T,O),a(A,`rel`,re),b(A,p(St,{get platform(){return le.id},get status(){return i().available},get title(){return le.label},get description(){return i().chrome.description},get action(){return i().chrome.action}})),b(j,u(()=>i().pages),F,I),b(j,p(c,{each:ae,children:e=>p(P,{to:`/download/$platform`,params:{platform:e},get children(){return X[e].label}})}),B,V),b(H,p(c,{each:we,children:e=>p(P,{to:`/download/$platform`,params:{platform:e},get children(){return Te[e].label}})})),k(()=>({e:n(),t:n(),a:s.href,o:n(),i:l.href,n:n(),s:le.href,h:le.id,r:n()}),({e,t,a:n,o:r,i,n:o,s,h:c,r:l},u)=>{e!==u?.e&&a(f,`data-revealed`,e),t!==u?.t&&a(_,`data-revealed`,t),n!==u?.a&&a(v,`href`,n),r!==u?.o&&a(v,`data-revealed`,r),i!==u?.i&&a(x,`href`,i),o!==u?.n&&a(x,`data-revealed`,o),s!==u?.s&&a(A,`href`,s),c!==u?.h&&a(A,`data-download-platform`,c),l!==u?.r&&a(A,`data-revealed`,l),D(v,U),D(x,U),D(A,U)}),d}var wt=S(`<section class="landing-section landing-faq"aria-labelledby=faq-title><div class=landing-section-inner><div class=landing-faq-layout><header class="landing-section-heading landing-faq-heading"><h2 id=faq-title></h2><p></p><!$><!/></header><div class=landing-faq-body><div class=compare-faq-list></div></div></div><nav class=landing-compare-links aria-labelledby=landing-compare-title><h3 id=landing-compare-title></h3><ul>`),Tt=S(`<details class=compare-faq-item><summary class=compare-faq-question><!$><!/><!$><!/></summary><p class=compare-faq-answer><!$><!/><!$><!/>`),Et=S(`<a target=_blank>`),Dt=S(`<span class=landing-compare-art aria-hidden=true><!$><!/><span class=landing-compare-marks><!$><!/><!$><!/>`),Ot=S(`<span class=landing-compare-label>`),kt=S(`<li>`);function At(){let e,t=L(()=>e),n=ze(),r=F(),i=()=>n().faq;var o=y(wt),s=o.firstChild.firstChild,f=s.firstChild,h=f.firstChild,g=h.nextSibling,_=g.nextSibling,[v,x]=E(_.nextSibling),S=f.nextSibling.firstChild,C=s.nextSibling.firstChild,O=C.nextSibling,A=e;return typeof A==`function`||Array.isArray(A)?N(()=>A,o):e=o,b(h,u(()=>i().title)),b(g,u(()=>i().description)),b(f,p(P,{class:`landing-faq-contact`,get to(){return r(`/contact`)},get children(){return[m(()=>i().contact),p(z,{name:`arrow-right`,class:`landing-faq-contact-icon`})]}}),v,x),b(S,p(c,{get each(){return i().questions},children:(e,t)=>(()=>{var n=y(Tt),r=n.firstChild,i=r.firstChild,[o,s]=E(i.nextSibling),c=o.nextSibling,[f,m]=E(c.nextSibling),h=r.nextSibling,g=h.firstChild,[_,v]=E(g.nextSibling),x=_.nextSibling,[S,C]=E(x.nextSibling);return b(r,u(()=>e.question),o,s),b(r,p(z,{name:`chevron-down`,class:`compare-faq-chevron`}),f,m),b(h,u(()=>e.answer),_,v),b(h,p(l,{get when(){return e.link},children:e=>[` `,(()=>{var t=y(Et),n=w();return a(t,`rel`,re),b(t,u(()=>e().label)),k(()=>e().href,e=>{a(t,`href`,e),D(t,n)}),t})()]}),S,C),k(()=>t(),e=>{d(n,`--landing-index`,e)}),n})()})),b(C,u(()=>i().compare)),b(O,p(c,{each:ye,children:(e,t)=>{let n;var r=y(kt);return b(r,p(P,{ref(e){var t=n;typeof t==`function`||Array.isArray(t)?T(t,e):n=e},to:`/compare/$slug`,get params(){return{slug:e.slug}},get children(){return[(()=>{var t=y(Dt),r=t.firstChild,[i,a]=E(r.nextSibling),o=i.nextSibling,s=o.firstChild,[c,l]=E(s.nextSibling),u=c.nextSibling,[d,f]=E(u.nextSibling);return b(t,p(R,{get title(){return e.title},get art(){return{collection:ie,slug:e.slug,shape:`card`}},mode:`hover`,hoverTarget:()=>n}),i,a),b(o,p(G,{variant:`production`,class:`landing-compare-mark`}),c,l),b(o,p(Ve,{get name(){return e.mark},class:`landing-compare-mark landing-compare-mark-rival`}),d,f),t})(),(()=>{var t=y(Ot);return b(t,u(()=>e.label)),t})(),p(z,{name:`arrow-right`,class:`landing-compare-arrow`})]}})),k(()=>t(),e=>{d(r,`--landing-index`,e)}),r}})),k(()=>t()?`true`:`false`,e=>{a(o,`data-revealed`,e)}),o}var jt=300,Mt=640,Nt=19;function Pt(e){if(e===`trigger`)return{column:0,lane:null};if(e===`approval`)return{column:3,lane:null};let t=pe.find(t=>t.id===e);return{column:t?.column??1,lane:t?.lane??null}}var Ft=e=>e===null?50:25+e*50;function It(){let e=[{id:`trigger`,runMs:jt},...pe,{id:`approval`,runMs:Mt}],t=new Map;for(let n of e){let e=Q.filter(([,e])=>e===n.id).map(([e])=>{let n=t.get(e);return n?n.startMs+n.runMs+240:0});t.set(n.id,{startMs:Math.max(0,...e),runMs:n.runMs})}return t}var Lt=It();function Rt(e){return Lt.get(e)??{startMs:0,runMs:0}}var zt=e=>Math.round(e*100)/100;function Bt(e,t){let n=Pt(e),r=Pt(t),i=n.column*27+Nt,a=r.column*27,o=Ft(n.lane),s=Ft(r.lane),c=zt((i+a)/2),l=(n.column+.5)*25,u=(r.column+.5)*25,d=zt((l+u)/2),f=Rt(e);return{key:`${e}-${t}`,startMs:f.startMs+f.runMs,wide:`M${i} ${o}C${c} ${o} ${c} ${s} ${a} ${s}`,tall:`M${o} ${l}C${o} ${d} ${s} ${d} ${s} ${u}`}}var Vt=Q.map(([e,t])=>Bt(e,t)),Ht=S(`<span><svg class=landing-face-art viewBox="0 0 40 40"aria-hidden=true><!$><!/><path class=landing-face-shirt d="M5 42C5 33.4 11 29.6 20 29.6S35 33.4 35 42Z"></path><path class=landing-face-skin d="M17.2 23h5.6v7.4c0 1.6-5.6 1.6-5.6 0Z"></path><path class=landing-face-shade d="M17.2 24.6c1.8 1.3 3.8 1.3 5.6 0v1.8c-1.8 1-3.8 1-5.6 0Z"></path><circle class=landing-face-skin cx=12.5 cy=19.2 r=1.9></circle><circle class=landing-face-skin cx=27.5 cy=19.2 r=1.9></circle><ellipse class=landing-face-skin cx=20 cy=18 rx=7.6 ry=8.3></ellipse><!$><!/><path class=landing-face-brow d="M15.4 16q1.5-.9 3 0M21.6 16q1.5-.9 3 0"></path><ellipse class=landing-face-ink cx=16.9 cy=18.7 rx=0.95 ry=1.15></ellipse><ellipse class=landing-face-ink cx=23.1 cy=18.7 rx=0.95 ry=1.15></ellipse><circle class=landing-face-blush cx=15.2 cy=21.4 r=1.4></circle><circle class=landing-face-blush cx=24.8 cy=21.4 r=1.4></circle><!$><!/><!$><!/><path class=landing-face-mouth d="M18.3 22.5h3.4c-.3 1.4-3.1 1.4-3.4 0Z">`),Ut=S(`<svg><path class=landing-face-hair></svg>`,2),Wt=S(`<svg><circle class=landing-face-freckle r=0.35></svg>`,2),Gt=S(`<svg><g class=landing-face-glasses><circle cx=16.9 cy=18.7 r=2.3></circle><circle cx=23.1 cy=18.7 r=2.3></circle><path d="M19.2 18.5q.8-.5 1.6 0"></svg>`,2),Kt=(e,t,n)=>`M${e-n} ${t}a${n} ${n} 0 1 0 ${2*n} 0a${n} ${n} 0 1 0 ${-2*n} 0Z`,qt={long:[`M12.2 18C11.9 10.9 15.5 7.9 20 7.9S28.1 10.9 27.8 18C27.1 14.6 25.3 12.5 22.2 11.9C20.4 14.4 16.4 16.3 12.2 18Z`],short:[`M12.1 17.2C11.5 10.4 15.1 7.2 20.2 7.2C25 7.2 28.6 10 27.9 17.2C27.3 14.4 26 12.9 24 12.6C21 13.9 16.7 13.6 14.3 12.8C13.1 13.9 12.4 15.4 12.1 17.2Z`],curly:[`M12.6 15.4C13.2 11 16.1 9.2 20 9.2S26.8 11 27.4 15.4C25.4 13.4 23 12.6 20 12.6S14.6 13.4 12.6 15.4Z`,[Kt(12.9,15.6,2.5),Kt(13.7,11.7,2.8),Kt(16.7,8.9,3),Kt(20.2,7.9,3.2),Kt(23.8,8.9,3),Kt(26.6,11.7,2.8),Kt(27.1,15.6,2.5)].join(``)]},Jt={long:`M10.6 19.5C10.3 9.8 14.7 6.6 20 6.6S29.7 9.8 29.4 19.5V32C27.4 33.6 12.6 33.6 10.6 32Z`,short:null,curly:null},Yt=[[15,20.7],[16.1,21.3],[15.3,21.9],[25,20.7],[23.9,21.3],[24.7,21.9]];function Xt(e){var t=y(Ht),n=t.firstChild,r=n.firstChild,[i,o]=E(r.nextSibling),s=i.nextSibling.nextSibling.nextSibling.nextSibling.nextSibling.nextSibling.nextSibling,[d,f]=E(s.nextSibling),h=d.nextSibling.nextSibling.nextSibling.nextSibling.nextSibling.nextSibling,[_,v]=E(h.nextSibling),x=_.nextSibling,[S,C]=E(x.nextSibling);return b(n,p(l,{get when(){return Jt[e.person.hair]},children:e=>(()=>{var t=y(Ut);return k(()=>e(),e=>{a(t,`d`,e)}),t})()}),i,o),b(n,p(c,{get each(){return qt[e.person.hair]},children:e=>(()=>{var t=y(Ut);return a(t,`d`,e),t})()}),d,f),b(n,u((()=>{var t=m(()=>e.person.detail===`freckles`);return()=>t()?p(c,{each:Yt,children:e=>(()=>{var t=y(Wt);return k(()=>({e:e[0],t:e[1]}),({e,t:n},r)=>{e!==r?.e&&a(t,`cx`,e),n!==r?.t&&a(t,`cy`,n)}),t})()}):void 0})()),_,v),b(n,u((()=>{var t=m(()=>e.person.detail===`glasses`);return()=>t()?y(Gt):void 0})()),S,C),k(()=>({e:`${e.class} landing-face`,t:e.person.id}),({e,t:n},r)=>{g(t,e,r?.e),n!==r?.t&&a(t,`data-person`,n)}),t}var Zt=S(`<span>`),Qt=S(`<span class=landing-team-copy><span class=landing-team-meta><span class=landing-team-name></span><span class=landing-team-time></span></span><span class=landing-team-text>`),$t=S(`<span class=landing-workflow-status><span class=landing-workflow-spinner></span><!$><!/>`),en=S(`<svg viewBox="0 0 100 100"preserveAspectRatio=none aria-hidden=true>`),tn=S(`<svg><g><path class=landing-workflow-edge></path><path class=landing-workflow-edge-run></svg>`,2),nn=S(`<span class=landing-persist-meta><!$><!/><!$><!/><span class=landing-team-time>`),rn=S(`<span class=landing-team-text>`),an=S(`<div class="landing-window landing-team-window"><div class=landing-window-bar><span class=landing-team-channel><span class=landing-team-hash>#</span><!$><!/></span><span class=landing-team-stack></span></div><ul class=landing-team><!$><!/><li class=landing-team-next><span class=landing-team-typing><span></span><span></span><span></span></span><span class="landing-team-message landing-team-reply">`),on=S(`<li class=landing-team-message>`),sn=S(`<li class=landing-team-system>`),cn=S(`<div class=landing-marquee>`),ln=S(`<div class=landing-marquee-row><ul class=landing-marquee-track>`),un=S(`<li class=landing-provider-pill><!$><!/><!$><!/>`),dn=S(`<div class="landing-window landing-local-window"><div class=landing-window-bar><span class=landing-local-title></span><!$><!/></div><ul class=landing-local-files>`),fn=S(`<li><!$><!/><!$><!/>`),pn=S(`<div class="landing-window landing-team-window landing-multiplayer-window"><div class=landing-window-bar><span class=landing-team-channel><span class=landing-team-hash>#</span><!$><!/></span><span class=landing-team-stack><!$><!/><span class=landing-multiplayer-joined></span><!$><!/></span><span class=landing-multiplayer-invite><!$><!/><!$><!/></span></div><ul class=landing-team>`),mn=S(`<div class=landing-workflow><!$><!/><!$><!/><ol class=landing-workflow-steps><li class=landing-workflow-node data-step=trigger><span class=landing-workflow-card><span class=landing-workflow-head><span class=landing-workflow-badge></span><span class=landing-workflow-title></span><!$><!/></span><span class=landing-workflow-text></span></span></li><!$><!/><li class=landing-workflow-node data-step=approval><span class=landing-workflow-card><span class=landing-workflow-head><span class=landing-workflow-badge></span><span class=landing-workflow-title></span><!$><!/></span><span class=landing-workflow-text></span><span class=landing-workflow-decision><span class=landing-workflow-approve></span><span class=landing-workflow-approved><!$><!/><!$><!/>`),hn=S(`<li class=landing-workflow-node><span class=landing-workflow-card><span class=landing-workflow-head><!$><!/><span class=landing-workflow-title></span><!$><!/><!$><!/></span><span class=landing-workflow-text>`),gn=S(`<div class="landing-window landing-persist-window"><div class=landing-window-bar><!$><!/><span class=landing-team-name></span><span class=landing-persist-select><span class=landing-persist-swap></span><!$><!/></span></div><ul class=landing-persist-thread><li class=landing-persist-reply></li><li class=landing-persist-request></li><li class=landing-persist-reply></li><li class=landing-persist-later><ul><li class=landing-team-system></li><li class=landing-persist-reply>`),_n=S(`<span class=landing-persist-provider><!$><!/><!$><!/>`),vn=S(`<section class="landing-section landing-features"aria-labelledby=features-title><svg class=landing-paint-servers aria-hidden=true><linearGradient id=landing-gemini-gradient x1=0 y1=0 x2=1 y2=1><stop offset=0 stop-color=#439ddf></stop><stop offset=0.52 stop-color=#4f87ed></stop><stop offset=0.78 stop-color=#9476c5></stop><stop offset=0.89 stop-color=#bc688e></stop><stop offset=1 stop-color=#d6645d></stop></linearGradient></svg><div class=landing-section-inner><header class=landing-section-heading><h2 id=features-title></h2><p></p></header><ul class=landing-features-grid>`),yn=S(`<li class=landing-feature><div class=landing-feature-visual aria-hidden=true></div><div class=landing-feature-copy><h3></h3><p>`),bn=i(()=>ee(()=>import(`./AgentAvatar-Dh903Owh.js`).then(e=>({default:e.AgentAvatar})),__vite__mapDeps([9,10,11,12,13,14,15,16,17,18,19,20,21,22,23]))),xn=[Se,[...Se].reverse()];function Sn(e){return e?`true`:void 0}var Cn=new Set([`team`,`multiplayer`,`workflows`,`persist`]);function wn(){let e,t=L(()=>e),n=ze(),r=()=>n().features,i=()=>n().picture,[l,f]=s(!1);_(()=>{f(!0)});let h=(e,t)=>m(()=>m(()=>!!l())()?p(bn,{get seed(){return e.avatarSeed},get hue(){return e.avatarHue},motion:`hover`,class:`landing-team-avatar landing-team-avatar-${t}`}):(()=>{var e=y(Zt);return k(()=>`landing-team-avatar landing-team-avatar-${t}`,(t,n)=>{g(e,t,n)}),e})()),v=(e,t)=>p(Xt,{person:e,class:`landing-team-avatar landing-team-avatar-${t}`}),x=(e,t,n,r)=>[e,(()=>{var e=y(Qt),i=e.firstChild,a=i.firstChild,o=a.nextSibling,s=i.nextSibling;return b(a,t),b(o,n),b(s,r),e})()],S=(e,t)=>x(h(e.from,`large`),e.from.name,e.time,t),C=(e,t)=>x(e.kind===`person`?v(e.from,`large`):h(e.from,`large`),e.from.name,e.time,t),w=(e,t)=>{let n=Rt(e);return{"--landing-workflow-column":t+1,"--landing-workflow-start":`${n.startMs}ms`,"--landing-workflow-run":`${n.runMs}ms`}},T=()=>(()=>{var e=y($t),t=e.firstChild.nextSibling,[n,r]=E(t.nextSibling);return b(e,p(z,{name:`check`,class:`landing-workflow-done`}),n,r),e})(),D=e=>(()=>{var t=y(en);return b(t,p(c,{each:Vt,children:t=>(()=>{var n=y(tn),r=n.firstChild,i=r.nextSibling;return k(()=>({e:`${t.startMs}ms`,t:t[e],a:t[e]}),({e,t,a:o},s)=>{e!==s?.e&&d(n,`--landing-workflow-start`,e),t!==s?.t&&a(r,`d`,t),o!==s?.a&&a(i,`d`,o)}),n})()})),k(()=>`landing-workflow-edges landing-workflow-edges-${e}`,(e,n)=>{g(t,e,n)}),t})(),O=(e,t)=>[(()=>{var t=y(nn),n=t.firstChild,[r,i]=E(n.nextSibling),a=r.nextSibling,[o,s]=E(a.nextSibling),c=o.nextSibling;return b(t,p(q,{get provider(){return e.from.provider},class:`landing-persist-logo`}),r,i),b(t,u(()=>e.from.name),o,s),b(c,u(()=>e.time)),t})(),(()=>{var e=y(rn);return b(e,t),e})()],j={team:()=>(()=>{var e=y(an),t=e.firstChild,n=t.firstChild,r=n.firstChild.nextSibling,[a,o]=E(r.nextSibling),s=n.nextSibling,l=t.nextSibling,d=l.firstChild,[f,g]=E(d.nextSibling),_=f.nextSibling.firstChild.nextSibling;return b(n,u(()=>i().channel),a,o),b(s,p(c,{each:fe,children:e=>h(e,`small`)})),b(l,p(c,{each:ge,children:(e,t)=>[(()=>{var n=y(on);return b(n,u(()=>S(e,i().team.messages[t()]??``))),n})(),m(()=>m(()=>t()===0)()?(()=>{var e=y(sn);return b(e,u(()=>i().team.handoff)),e})():void 0)]}),f,g),b(_,u(()=>S(ve,i().team.reply))),e})(),providers:()=>(()=>{var e=y(cn);return b(e,p(c,{each:xn,children:(e,t)=>(()=>{var n=y(ln),r=n.firstChild;return b(r,p(c,{get each(){return[...e,...e]},children:(t,n)=>(()=>{var r=y(un),i=r.firstChild,[o,s]=E(i.nextSibling),c=o.nextSibling,[l,d]=E(c.nextSibling);return b(r,p(q,{get provider(){return t.provider},class:`landing-provider-pill-logo`}),o,s),b(r,u(()=>t.name),l,d),k(()=>({e:t.provider,t:Sn(n()>=e.length)}),({e,t},n)=>{e!==n?.e&&a(r,`data-provider`,e),t!==n?.t&&a(r,`aria-hidden`,t)}),r})()})),k(()=>Sn(t()>0),e=>{a(n,`aria-hidden`,e)}),n})()})),e})(),local:()=>(()=>{var e=y(dn),t=e.firstChild,n=t.firstChild,r=n.nextSibling,[a,o]=E(r.nextSibling),s=t.nextSibling;return b(n,u(()=>i().local.title)),b(t,p(z,{name:`lock`,class:`landing-lock`}),a,o),b(s,p(c,{get each(){return i().local.items},children:e=>(()=>{var t=y(fn),n=t.firstChild,[r,i]=E(n.nextSibling),a=r.nextSibling,[o,s]=E(a.nextSibling);return b(t,p(z,{name:`folder`,class:`landing-local-folder`}),r,i),b(t,e,o,s),t})()})),e})(),multiplayer:()=>(()=>{var e=y(pn),t=e.firstChild,n=t.firstChild,r=n.firstChild.nextSibling,[a,o]=E(r.nextSibling),s=n.nextSibling,l=s.firstChild,[d,f]=E(l.nextSibling),m=d.nextSibling,g=m.nextSibling,[_,x]=E(g.nextSibling),S=s.nextSibling,w=S.firstChild,[T,D]=E(w.nextSibling),O=T.nextSibling,[k,A]=E(O.nextSibling),j=t.nextSibling;return b(n,u(()=>i().channel),a,o),b(s,p(c,{each:be,children:e=>v(e,`small`)}),d,f),b(m,u(()=>v(_e,`small`))),b(s,p(c,{each:ue,children:e=>h(e,`small`)}),_,x),b(S,p(z,{name:`user-plus`,class:`landing-multiplayer-invite-icon`}),T,D),b(S,u(()=>i().multiplayer.invite),k,A),b(j,p(c,{each:de,children:(e,t)=>(()=>{var n=y(on);return b(n,u(()=>C(e,i().multiplayer.messages[t()]??``))),n})()})),e})(),workflows:()=>(()=>{var e=y(mn),t=e.firstChild,[n,r]=E(t.nextSibling),s=n.nextSibling,[l,f]=E(s.nextSibling),m=l.nextSibling,g=m.firstChild,_=g.firstChild.firstChild,v=_.firstChild,x=v.nextSibling,S=x.nextSibling,[C,O]=E(S.nextSibling),j=_.nextSibling,M=g.nextSibling,[N,P]=E(M.nextSibling),F=N.nextSibling,I=F.firstChild.firstChild,L=I.firstChild,R=L.nextSibling,B=R.nextSibling,[V,H]=E(B.nextSibling),U=I.nextSibling,W=U.nextSibling.firstChild,ee=W.nextSibling,G=ee.firstChild,[K,J]=E(G.nextSibling),te=K.nextSibling,[Y,ne]=E(te.nextSibling);return d(e,`--landing-workflow-edge`,`240ms`),b(e,u(()=>D(`wide`)),n,r),b(e,u(()=>D(`tall`)),l,f),b(v,p(z,{name:`zap`,class:`landing-workflow-icon`})),b(x,u(()=>i().workflows.trigger)),b(_,u(()=>T()),C,O),b(j,u(()=>i().workflows.schedule)),b(m,p(c,{each:pe,children:e=>(()=>{var t=y(hn),n=t.firstChild.firstChild,r=n.firstChild,[s,c]=E(r.nextSibling),l=s.nextSibling,d=l.nextSibling,[f,m]=E(d.nextSibling),g=f.nextSibling,[_,v]=E(g.nextSibling),x=n.nextSibling;return b(n,u(()=>h(e.teammate,`small`)),s,c),b(l,u(()=>e.teammate.name)),b(n,p(q,{get provider(){return e.provider},class:`landing-workflow-provider`}),f,m),b(n,u(()=>T()),_,v),b(x,u(()=>i().workflows[e.id])),k(()=>({e:e.lane,t:A(w(e.id,e.column))}),({e,t:n},r)=>{e!==r?.e&&a(t,`data-lane`,e),o(t,n,r?.t)}),t})()}),N,P),b(L,p(z,{name:`user-check`,class:`landing-workflow-icon`})),b(R,u(()=>i().workflows.approval)),b(I,u(()=>T()),V,H),b(U,u(()=>i().workflows.question)),b(W,u(()=>i().workflows.approve)),b(ee,p(z,{name:`check`,class:`landing-workflow-icon`}),K,J),b(ee,u(()=>i().workflows.approved),Y,ne),k(()=>({e:A(w(`trigger`,0)),t:A(w(`approval`,3))}),({e,t},n)=>{o(g,e,n?.e),o(F,t,n?.t)}),e})(),persist:()=>(()=>{var e=y(gn),t=e.firstChild,n=t.firstChild,[r,a]=E(n.nextSibling),o=r.nextSibling,s=o.nextSibling,l=s.firstChild,d=l.nextSibling,[f,m]=E(d.nextSibling),g=t.nextSibling.firstChild,_=g.nextSibling,v=_.nextSibling,x=v.nextSibling.firstChild.firstChild,S=x.nextSibling;return b(t,u(()=>h(xe,`small`)),r,a),b(o,u(()=>xe.name)),b(l,p(c,{get each(){return[he.before,he.after]},children:e=>(()=>{var t=y(_n),n=t.firstChild,[r,i]=E(n.nextSibling),a=r.nextSibling,[o,s]=E(a.nextSibling);return b(t,p(q,{get provider(){return e.from.provider},class:`landing-persist-logo`}),r,i),b(t,u(()=>e.from.name),o,s),t})()})),b(s,p(z,{name:`chevron-down`,class:`landing-persist-chevron`}),f,m),b(g,u(()=>O(he.earlier,i().persist.earlier))),b(_,u(()=>i().persist.request)),b(v,u(()=>O(he.before,i().persist.before))),b(x,u(()=>i().persist.switch)),b(S,u(()=>O(he.after,i().persist.after))),e})()};var M=y(vn),P=M.firstChild.nextSibling.firstChild,F=P.firstChild,I=F.nextSibling,R=P.nextSibling,B=e;return typeof B==`function`||Array.isArray(B)?N(()=>B,M):e=M,b(F,u(()=>r().title)),b(I,u(()=>r().description)),b(R,p(c,{each:me,children:(e,t)=>(()=>{var n=y(yn),i=n.firstChild,o=i.nextSibling.firstChild,s=o.nextSibling;return a(n,`data-feature`,e),b(i,u(()=>j[e]())),b(o,u(()=>r().items[e].title)),b(s,p(Tn,{get parts(){return r().items[e].description}})),k(()=>({e:Cn.has(e)?``:void 0,t:t()}),({e,t},r)=>{e!==r?.e&&a(n,`data-avatar-hover`,e),t!==r?.t&&d(n,`--landing-index`,t)}),n})()})),k(()=>t()?`true`:`false`,e=>{a(M,`data-revealed`,e)}),M}function Tn(e){return p(c,{get each(){return e.parts},children:e=>typeof e==`string`?e:p(P,{class:`landing-feature-link`,to:`/providers/$slug`,get params(){return{slug:e.slug}},get children(){return e.text}})})}var En=S(`<section id=demo class="landing-preview landing-app-preview t-skel"aria-labelledby=app-preview-title data-enter=preview data-preview-state=idle><h2 id=app-preview-title class=landing-visually-hidden></h2><span class=landing-preview-window-controls aria-hidden=true><i></i><i></i><i></i></span><div class="landing-preview-placeholder t-skel-skeleton"role=status></div><div class="landing-preview-stage t-skel-content"><iframe sandbox="allow-forms allow-same-origin allow-scripts">`),Dn=`/app-preview`,On=300,kn=240,An={ready:`openbot:landing-preview:ready`,shown:`openbot:landing-preview:shown`,src:`openbot:landing-preview:src`};function jn(e,t){let n=getComputedStyle(document.documentElement).getPropertyValue(e).trim(),r=Number.parseFloat(n);return Number.isFinite(r)?n.endsWith(`s`)&&!n.endsWith(`ms`)?r*1e3:r:t}function Mn(e){window.performance.mark?.(e)}function Nn(e){let t=ze(),n,r,i;_(()=>{let t=n,a=i,o=r;if(!t||!a||!o)return;let s=window.location.origin,c=te(),l=!1,u=!1,d=!1,f=!0,p,m,h,g,_=()=>{if(!u||d)return;let e=o.contentWindow;e&&(d=!0,t.dataset.previewState=`shown`,a.setAttribute(`aria-hidden`,`true`),Mn(An.shown),e.postMessage({type:He},s))},v=()=>{if(u)return;u=!0,t.dataset.previewState=`ready`,Mn(An.ready),t.classList.add(`is-revealed`);let e=c?0:jn(`--reveal-dur`,kn);e===0?_():g=setTimeout(_,e)},y=()=>{l||(l=!0,t.dataset.previewState=`loading`,Mn(An.src),o.setAttribute(`src`,Dn))},b=t=>{t.origin===s&&t.source===o.contentWindow&&t.data?.type===`openbot:landing-preview-ready`&&(e.onReady?.(),e.revealAfter?e.revealAfter.then(()=>{f&&v()}):v())};window.addEventListener(`message`,b);let x;return p=window.requestAnimationFrame(()=>{m=window.requestAnimationFrame(()=>{window.location.hash===`#machine`?(x=new IntersectionObserver(([e])=>{e?.isIntersecting&&(x?.disconnect(),y())},{rootMargin:`-80px 0px 0px`}),x.observe(t)):h=setTimeout(y,On)})}),()=>{f=!1,x?.disconnect(),p!==void 0&&window.cancelAnimationFrame(p),m!==void 0&&window.cancelAnimationFrame(m),h&&clearTimeout(h),g&&clearTimeout(g),window.removeEventListener(`message`,b)}});var o=y(En),s=o.firstChild,c=s.nextSibling.nextSibling,l=c.nextSibling.firstChild;N(()=>t=>{n=t,e.ref?.(t)},o),b(s,u(()=>t().preview.title));var d=i;typeof d==`function`||Array.isArray(d)?N(()=>d,c):i=c;var f=r;return typeof f==`function`||Array.isArray(f)?N(()=>f,l):r=l,k(()=>({e:t().preview.loading,t:t().preview.title}),({e,t},n)=>{e!==n?.e&&a(c,`aria-label`,e),t!==n?.t&&a(l,`title`,t)}),o}var Pn=S(`<div aria-hidden=true><canvas class=landing-beam-canvas>`),Fn=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,In=`#version 300 es
precision highp float;
out vec4 outColor;
uniform vec2 uResolution;
uniform float uDpr;
uniform float uScale;
uniform float uTime;
uniform float uBeamX;
uniform vec4 uSource;
uniform vec3 uWrap;
uniform float uFall;
uniform vec4 uSurface;
uniform float uRadius;
uniform vec3 uIntro;
uniform vec4 uPour;
uniform vec2 uRun;
uniform vec4 uLens;
uniform float uAtmosphere;
uniform vec4 uAmount;
uniform vec4 uShape;
uniform vec4 uExtra;
uniform vec4 uSmoke;
uniform float uSmokeDrift;
uniform vec3 uTint[16];

#define BEAM uTint[0]
#define LEFT uTint[1]
#define RIGHT uTint[2]
#define CYAN uTint[3]
#define PINK uTint[4]
#define LILAC uTint[5]
#define SKY uTint[6]
#define PURPLE uTint[7]
#define DEEP uTint[8]
#define MIST uTint[9]
#define NAVY uTint[10]
#define WARM uTint[11]
#define EMBER uTint[12]
#define WHITE uTint[13]
#define HAZE uTint[14]
#define LAVENDER uTint[15]

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

// The fog has no fine octaves, so its clouds are soft and have no sharp threads.
float softFbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 3; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v / 0.875;
}

// The smoke shape. \`detail\` adds the fine octaves that give threads and wisps; at 0 it is \`softFbm\`.
float smokeFbm(vec2 p, float detail) {
  float v = softFbm(p);
  if (detail < 0.01) return v;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  p = m * m * m * p;
  return (v * 0.875 + detail * (0.0625 * noise(p) + 0.03125 * noise(m * p))) / (0.875 + detail * 0.09375);
}

float sq(float x) {
  return x * x;
}

float roundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec3 spill(float e, float fall, float strength, float front, float t, out vec3 glow) {
  glow = vec3(0.0);
  if (strength < 0.0005) return vec3(0.0);
  // uFall stretches the light that runs down the side; the reveal front stays in real pixels.
  float fr = max(fall, 0.0);
  float f = fr / uFall;
  float d = max(e, 0.0);
  float u = d / (6.0 + 0.28 * f);
  // The spill starts softly at the corner, and stays on the edge rather than bulging out.
  float start = smoothstep(-12.0, 18.0, fall);
  // Below the white core, a dimmer coloured glow runs much further down the edge, as on huly.io.
  float fade = max(exp(-sq(max(f - 125.0, 0.0) / 40.0)), 0.14 * smoothstep(60.0, 125.0, f) * exp(-sq(max(f - 170.0, 0.0) / 80.0)));
  // Bright and dim streaks run down the side, so the light visibly moves.
  float streak = 0.55 + 0.9 * noise(vec2(u * 5.0, f / 18.0 - t * 2.4));
  // A beam near the corner gives more than full strength; it must not turn the side into a white wall.
  float bright = pow(min(strength, 1.0), 1.5);
  float soft = sqrt(min(strength, 1.0));
  float warmth = smoothstep(90.0, 130.0, f);
  vec3 coreK = mix(WHITE, WARM, warmth * exp(-d / 9.0));
  // A thin bright line runs down the edge, with coloured light outside it, as on React Bits.
  float core = mix(1.6, 0.8, warmth) * exp(-sq(d / (3.5 + 0.03 * f))) * exp(-sq(max(f - 130.0, 0.0) / 38.0));
  float wall = 3.0 * exp(-sq(d / 1.6)) * exp(-sq(max(f - 100.0, 0.0) / 30.0));
  float bandCenter = 0.7 - 0.3 * smoothstep(30.0, 110.0, f) - 0.3 * smoothstep(110.0, 190.0, f);
  float offset = u - bandCenter;
  float decay = (1.05 - bandCenter) / 1.31;
  float profile = offset < 0.0 ? exp(-sq(offset / 0.3)) : exp(-offset / decay);
  profile *= 1.0 - smoothstep(1.0, 1.4, u);
  vec3 bandA = mix(CYAN, PINK, smoothstep(50.0, 75.0, f));
  bandA = mix(bandA, LILAC, smoothstep(100.0, 125.0, f));
  vec3 bandB = mix(SKY, PURPLE, smoothstep(50.0, 75.0, f));
  vec3 fanK = mix(bandA, bandB, smoothstep(0.06, 0.18, offset));
  fanK = mix(fanK, DEEP, smoothstep(0.22, 0.42, offset));
  vec3 thread = (WHITE * wall + coreK * core) * streak * bright;
  glow += fanK * 2.2 * profile * fade * streak * bright;
  glow += MIST * 0.7 * exp(-max(u - 1.0, 0.0) / 0.9) * smoothstep(0.7, 1.2, u) * fade * soft;
  glow += EMBER * 0.35 * exp(-sq((f - 165.0) / 22.0)) * exp(-d / 25.0) * bright;
  float lag = u * (6.0 + 0.28 * f) * 0.35;
  float reveal = 1.0 - smoothstep(front - 70.0, front + 8.0, fr + lag);
  glow *= start * reveal;
  return thread * start * reveal;
}

vec3 easeLight(vec3 light, float amount) {
  return -log(max(1.0 - amount * (1.0 - exp(-light)), vec3(0.0001)));
}

void main() {
  vec2 frag = vec2(gl_FragCoord.x, uResolution.y * uDpr - gl_FragCoord.y) / uDpr;
  vec2 p = frag / uScale;
  float t = uTime;
  float bx = uBeamX / uScale;
  float sl = uSurface.x / uScale;
  float sy = uSurface.y / uScale;
  float sr = uSurface.z / uScale;
  float sb = uSurface.w / uScale;
  float radius = uRadius / uScale;
  float dx = p.x - bx;
  float adx = abs(dx);
  float h = sy - p.y;
  float hp = max(h, 0.0);
  float above = smoothstep(-0.5, 0.5, h);
  float side = smoothstep(-24.0, 24.0, dx);
  vec3 sideK = mix(mix(LAVENDER, LEFT, smoothstep(40.0, 140.0, adx)), RIGHT, side);
  float beamWidth = uShape.x;
  float flare = uShape.y;
  float spread = 250.0 * uShape.z;
  float reachL = max(bx - sl, 1.0);
  float reachR = max(sr - bx, 1.0);
  float reach = dx < 0.0 ? reachL : reachR;
  float layerLen = clamp(0.29 * reach, 20.0, 100.0) * sqrt(uShape.z);
  float run = uRun.x;
  float bead = exp(-sq((adx - run + 16.0) / (18.0 + 0.04 * run))) * uRun.y;
  // The far side of the beam does not spill, so its light along the top stops well before the corner.
  float farSide = dx < 0.0 ? step(reachR, reachL) : 1.0 - step(reachR, reachL);
  float reachHere = spread * mix(1.0, 0.7, farSide);
  float bloom = uIntro.y;
  vec2 center = vec2((sl + sr) * 0.5, (sy + sb) * 0.5);
  vec2 halfSize = vec2((sr - sl) * 0.5, (sb - sy) * 0.5);
  float sd = roundBox(p - center, halfSize, radius);
  // Nothing is drawn inside the surface, and the app preview covers most of the hero.
  if (sd * uScale < -0.75) {
    outColor = vec4(0.0);
    return;
  }
  float outline = max(sd, 0.0);
  // The light that runs along the top reaches the high haze later, and its front gets softer with
  // height, so the haze grows as a soft curve and not as a vertical wall.
  float runSoft = 60.0 + 1.5 * outline;
  float runMask = 1.0 - smoothstep(run - runSoft, run + 0.25 * runSoft, adx + 0.5 * outline);
  float flowMask = (1.0 - smoothstep(0.75 * reachHere, 1.1 * reachHere, adx)) * runMask;
  float edgeMask = (1.0 - smoothstep(0.8 * reachHere, 1.25 * reachHere, adx)) * runMask;
  float below = max(p.y - sy - radius, 0.0);
  float hug = smoothstep(-0.5, 0.5, sd) * exp(-sq(below / 14.0));
  float hugWide = smoothstep(-0.5, 0.5, sd) * exp(-sq(below / 40.0));

  vec3 col = vec3(0.0);

  float breathe = 1.0 + uExtra.x * (0.12 * sin(t * 1.5708) + 0.08 * (noise(vec2(t * 0.5, 3.0)) - 0.5));

  float front = uIntro.x / uScale;
  float drop = smoothstep(front + 10.0, front - 110.0, p.y);
  float falling = 1.0 - smoothstep(sy - 24.0, sy, front);
  // A source element sits near the top of the canvas, so the beam is at full strength sooner.
  float sourced = uWrap.z;
  float top = mix(mix(0.3, 0.6, sourced), 1.0, smoothstep(0.0, 0.3 * sy, p.y));
  // A wide beam keeps a thin core: only its glow grows, so the beam does not turn into a white column.
  float beamCore = 24.0 * exp(-adx / (2.0 * min(beamWidth, 1.9)));
  float beamHalo = 1.3 * exp(-adx / (6.0 * min(beamWidth, 2.1))) + 0.3 * exp(-adx / (22.0 * beamWidth));
  vec3 haloK = mix(BEAM, sideK, exp(-hp / 80.0));
  // Beside the surface, the glow fades out below its top edge rather than stopping at a line.
  float fadeBelow = exp(-sq(max(-h, 0.0) / 70.0));
  col += (BEAM * beamCore + haloK * beamHalo) * top * fadeBelow * drop;
  col += sideK * 0.16 * exp(-adx / (45.0 * beamWidth)) * top * fadeBelow * drop;
  if (sourced > 0.5) {
    // The beam falls onto the source element, its light runs around the element's edge, and the
    // beam leaves again from the element's bottom edge.
    vec4 sb4 = uSource / uScale;
    vec2 sc = vec2(sb4.x + sb4.z, sb4.y + sb4.w) * 0.5;
    float sdS = roundBox(p - sc, vec2(sb4.z - sb4.x, sb4.w - sb4.y) * 0.5, uWrap.x / uScale);
    float outS = max(sdS, 0.0);
    float struck = smoothstep(sb4.y - 4.0, sb4.y + 12.0, front);
    float around = 1.0 - smoothstep(uWrap.y / uScale - 24.0, uWrap.y / uScale, adx);
    float near = 0.4 + 0.6 * exp(-adx / 28.0);
    // The canvas has fewer pixels than the screen, so the element draws its own sharp rim. The
    // beam adds only soft light, which starts under the element's edge so that no step shows there.
    float wrapLine = 1.4 * exp(-outS / 3.0) * near;
    float wrapHalo = (exp(-outS / 7.0) + 0.35 * exp(-outS / 22.0)) * 1.1 * near;
    col += (mix(sideK, WHITE, 0.6) * wrapLine + sideK * wrapHalo) * struck * around * breathe * smoothstep(-3.0, -1.0, sdS);
    float mouth = exp(-length(vec2(dx / 2.2, max(p.y - sb4.w, 0.0))) / 9.0) * smoothstep(sb4.w - 3.0, sb4.w + 6.0, p.y);
    col += mix(WHITE, BEAM, 0.3) * mouth * 7.0 * drop;
  }
  // The falling tip stays as narrow as the beam's glow. A wide tip spread sideways under the source.
  float head = exp(-sq((p.y - front) / 24.0)) * falling;
  float headWidth = min(beamWidth, 1.9);
  col += mix(WHITE, BEAM, 0.35) * head * (7.0 * exp(-adx / (2.6 * headWidth)) + 0.3 * exp(-adx / (6.0 * headWidth)));

  float psi = adx * (outline + 1.0);
  float rise = max(hp - 17.9 * flare, 0.0);
  float skirtAmp = 16.6 * (exp(-sq(rise / (11.8 * flare))) + 0.3 * exp(-rise / (60.0 * flare)));
  float skirtSpread = mix(134.0, 155.0, side) * breathe * flare * flare * mix(0.35, 1.0, min(bloom, 1.0)) * max(bloom, 1.0);
  float skirt = skirtAmp * exp(-psi / skirtSpread) * exp(-sq(adx / (max(layerLen, 60.0 * sqrt(uShape.z)) * 1.48))) * hug;
  // The tall light along the top thins out before the corners; only the edge line and the spill turn over them.
  float overTop = smoothstep(sl - 10.0, sl + 90.0, p.x) * (1.0 - smoothstep(sr - 90.0, sr + 10.0, p.x));
  col += sideK * skirt * flowMask * overTop * min(bloom, 1.0);

  float layer = 12.0 * exp(-adx / layerLen) * exp(-outline / (0.19 * layerLen)) * (1.0 + 0.4 * bead);
  col += sideK * layer * hug * flowMask * overTop * min(bloom, 1.0);
  float washMask = smoothstep(sl - 60.0, sl + 6.0, p.x) * (1.0 - smoothstep(sr - 6.0, sr + 45.0, p.x));
  float wash = 1.4 * exp(-adx / 100.0) * exp(-outline / 30.0);
  col += mix(BEAM, sideK, 0.25) * wash * hugWide * washMask * flowMask * overTop * min(bloom, 1.0);
  float highWash = 0.7 * exp(-adx / 140.0) * exp(-outline / 60.0);
  col += mix(BEAM, NAVY, 0.5) * highWash * hugWide * washMask * runMask * overTop * min(bloom, 1.0);

  float sideSign = dx < 0.0 ? 0.0 : 1.0;
  float along = 0.5 * log((hp + 1.0) / (adx + 1.0));
  float lineScale = 6.0;
  float lp = log(max(psi, 1.0) / (120.0 * flare * flare)) * lineScale;
  float lineIndex = floor(lp) + sideSign * 97.0;
  float wobble = 0.22 * (noise(vec2(lineIndex * 3.7, t * 0.4 + along)) - 0.5);
  float lf = fract(lp + wobble) - 0.5;
  float gradient = lineScale * length(vec2(hp + 1.0, adx)) / max(psi, 1.0) / uScale;
  float halfWidth = max(0.35 * gradient, 0.0001);
  float drawWidth = max(halfWidth, 0.6 * gradient);
  float lineShape = exp(-lf * lf / (drawWidth * drawWidth)) * (halfWidth / drawWidth);
  float lineOn = step(0.3, hash(vec2(lineIndex, 1.3)));
  float lineFlow = smoothstep(0.25, 0.85, noise(vec2(lineIndex * 5.3 + 2.0, along * 3.0 + t * 1.1)));
  float flareArea = 120.0 * flare * flare;
  float lineEnvelope = smoothstep(0.85 * flareArea, 1.4 * flareArea, psi) * (1.0 - smoothstep(3.2 * flareArea, 7.5 * flareArea, psi));
  lineEnvelope *= exp(-adx / (layerLen * 1.5)) * hug * flowMask * overTop * (1.0 - smoothstep(35.0 * flare, 80.0 * flare, hp));
  float lineBright = mix(0.35, 1.0, hash(vec2(lineIndex, 4.0)));
  col += mix(sideK, WHITE, 0.6) * lineShape * lineOn * lineFlow * lineEnvelope * lineBright * 2.6 * uAmount.w * min(bloom, 1.0);

  float edgeGlow = 22.8 * exp(-sq(adx / (0.6 * reachHere))) * edgeMask * (1.0 + 0.9 * bead);
  // The line turns over the corner and fades out down the side, so it does not stop at a step.
  float onTop = exp(-sq(max(p.y - sy - radius, 0.0) / 50.0));
  float edgeLine = (0.5 * exp(-sq(max(sd, 0.0) / 3.0)) + 0.25 * exp(-max(sd, 0.0) / 10.0)) * edgeGlow * onTop;
  col += mix(sideK, WHITE, 0.6) * edgeLine * min(bloom, 1.0);

  float pour = uShape.w;
  float baseline = exp(-sq(130.0 / 150.0));
  float strengthR = exp(-sq(reachR / (150.0 * uShape.z))) * (1.0 - smoothstep(0.8 * spread, 1.25 * spread, reachR)) / baseline * pour;
  float strengthL = exp(-sq(reachL / (150.0 * uShape.z))) * (1.0 - smoothstep(0.8 * spread, 1.25 * spread, reachL)) / baseline * pour;
  // Only the side nearer the beam spills, as on huly.io.
  strengthR *= step(reachR, reachL);
  strengthL *= 1.0 - step(reachR, reachL);
  float fallY = p.y - sy - 0.3 * radius;
  float rightHalf = smoothstep(center.x - 4.0, center.x + 4.0, p.x);
  float haloR = exp(-length(p - vec2(sr - 0.3 * radius, sy + 0.3 * radius)) / 40.0) * sqrt(strengthR);
  float haloL = exp(-length(p - vec2(sl + 0.3 * radius, sy + 0.3 * radius)) / 40.0) * sqrt(strengthL);
  vec3 glowR;
  vec3 glowL;
  // The spill also touches the top edge, so it waits there until the light along the top has run past.
  // It fades out slowly down the side, and is gone well before the bottom edge.
  float spillMask = runMask * exp(-sq(max(fallY - 0.05 * (sb - sy), 0.0) / (0.28 * (sb - sy))));
  col += spill(sd, fallY, strengthR, uPour.y, t, glowR) * rightHalf * spillMask;
  col += spill(sd, fallY, strengthL, uPour.x, t, glowL) * (1.0 - rightHalf) * spillMask;
  col += easeLight((glowR * rightHalf + NAVY * 0.9 * haloR) * spillMask, uPour.w);
  col += easeLight((glowL * (1.0 - rightHalf) + NAVY * 0.9 * haloL) * spillMask, uPour.z);

  vec2 toLens = frag - uLens.xy;
  float lens = exp(-dot(toLens, toLens) / sq(uLens.z)) * uLens.w;
  col *= 1.0 + 0.35 * lens * hug;
  float fogAmount = uAmount.y * uAtmosphere;
  float near = exp(-adx / 150.0);
  float envelope = near * (0.3 + 0.4 * exp(-hp / 50.0) + 1.2 * exp(-p.y / 120.0));
  if (fogAmount > 0.001 && h > -160.0 && envelope * max(0.25, 6.0 * exp(-adx / 50.0)) > 0.002) {
    // Each visit has its own smoke: puff size, fine detail, edge sharpness, swirl and drift speed.
    float ft = t * uSmokeDrift;
    vec2 fq = vec2(dx / 1.7, h) / (120.0 * uSmoke.x) + vec2(ft * 0.012, -ft * 0.03) + uExtra.zw;
    vec2 fw = vec2(softFbm(fq + vec2(1.7, 9.2) + ft * 0.03), softFbm(fq + vec2(8.3, 2.8) - ft * 0.025));
    float cloud = smokeFbm(fq + uSmoke.w * fw, uSmoke.y);
    float density = smoothstep(mix(0.4, 0.52, uSmoke.z), mix(0.95, 0.66, uSmoke.z), cloud);
    float lit = exp(-adx / 50.0);
    float fogMask = fadeBelow;
    float reached = smoothstep(front + 80.0, front - 40.0, p.y);
    vec3 fog = (HAZE * 0.45 + BEAM * 6.0 * lit * reached) * density * envelope * fogMask;
    float surfaceLit = exp(-adx / (layerLen * 1.3)) * exp(-outline / 28.0) * hugWide * flowMask * washMask * min(bloom, 1.0);
    fog += sideK * 2.2 * surfaceLit * (smoothstep(0.3, 0.85, cloud) - 0.35) * fogMask;
    float smoke = smoothstep(0.2, 0.9, cloud);
    fog += BEAM * 0.35 * exp(-adx / (22.0 * beamWidth)) * (0.35 + 0.9 * smoke) * fogMask * top * drop;
    col += fog * fogAmount * (1.0 + 1.2 * lens);
  }

  float haze = col.b;
  float dotGrid = 1.0 - smoothstep(0.16, 0.32, length(fract(frag / 3.0) - 0.5));
  col += BEAM * dotGrid * clamp(haze, 0.0, 1.5) * (1.0 - smoothstep(1.5, 4.0, haze)) * (0.18 + 0.3 * lens) * uExtra.y;
  if (lens > 0.002) {
    vec2 drift = frag - vec2(0.0, t * 14.0);
    vec2 sparkCell = floor(drift / 7.0);
    vec2 sparkPos = (sparkCell + 0.2 + 0.6 * vec2(hash(sparkCell + 5.1), hash(sparkCell + 2.3))) * 7.0;
    float sparkDist = length(drift - sparkPos);
    float sparkOn = step(0.8, hash(sparkCell + 8.8));
    float sparkTwinkle = 0.5 + 0.5 * sin(t * 5.0 + hash(sparkCell + 3.7) * 6.283);
    col += WHITE * exp(-sparkDist * sparkDist / 0.35) * sparkOn * sparkTwinkle * lens * clamp(haze * 1.5, 0.0, 1.0) * 1.6 * uAmount.z;
  }

  float dustAmount = uAmount.z;
  if (dustAmount > 0.001) {
    float dustLp = log(max(psi, 1.0) / (120.0 * flare * flare)) * 2.2;
    vec2 flowCell = vec2(dustLp / 1.1, (along + t * 0.22) / 0.06);
    vec2 cellId = floor(flowCell) + vec2(sideSign * 131.0, 0.0);
    vec2 cellJitter = vec2(hash(cellId + 1.7), hash(cellId + 8.3));
    vec2 particleFlow = (floor(flowCell) + 0.1 + cellJitter * 0.8) * vec2(1.1, 0.06);
    float particlePsi = 120.0 * flare * flare * exp(particleFlow.x / 2.2);
    float particleAlong = particleFlow.y - t * 0.22;
    float particleX = sqrt(particlePsi * exp(-2.0 * particleAlong)) - 1.0;
    float particleH = sqrt(particlePsi * exp(2.0 * particleAlong)) - 1.0;
    float particleDist = length(vec2(adx - particleX, hp - particleH)) * uScale;
    float particleOn = step(0.62, hash(cellId + 3.1));
    float particleTwinkle = 0.5 + 0.5 * sin(t * 5.0 + hash(cellId + 9.2) * 6.283);
    float dustZone = exp(-sq(log(max(psi, 1.0) / (200.0 * flare * flare)) / 0.55)) * hug * flowMask * smoothstep(0.0, 6.0, outline);
    col += WHITE * exp(-particleDist * particleDist / 0.3) * particleOn * particleTwinkle * dustZone * 3.0 * dustAmount * min(bloom, 1.0);

    vec2 glitterCell = vec2(dx / 3.0, (p.y - t * 26.0) / 9.0);
    vec2 glitterId = floor(glitterCell);
    vec2 glitterJitter = vec2(hash(glitterId + 4.4), hash(glitterId + 2.9));
    vec2 glitterPos = (glitterId + 0.15 + glitterJitter * 0.7) * vec2(3.0, 9.0);
    float glitterDist = length(vec2(dx, p.y - t * 26.0) - glitterPos) * uScale;
    float glitterOn = step(0.7, hash(glitterId + 6.6));
    float glitterTwinkle = 0.5 + 0.5 * sin(t * 6.0 + hash(glitterId + 1.1) * 6.283);
    float glitterZone = exp(-adx / (5.0 * beamWidth)) * smoothstep(1.5, 4.0, adx / beamWidth) * above * smoothstep(25.0, 70.0, hp) * top * drop;
    col += WHITE * exp(-glitterDist * glitterDist / 0.25) * glitterOn * glitterTwinkle * glitterZone * 2.2 * dustAmount * uAtmosphere;
  }

  col *= uAmount.x * (1.0 + uIntro.z * 0.9 * exp(-length(vec2(dx, h * 1.6)) / 70.0));
  col *= smoothstep(-0.75, 0.25, sd * uScale);

  vec3 emit = 1.0 - exp(-col);
  // The dark haze changes slowly, so 8-bit output shows each step as a stripe. Pixel noise of about
  // one step hides the stripes. Empty pixels get no noise.
  float dither = (hash(gl_FragCoord.xy) + hash(gl_FragCoord.xy + 17.31) - 1.0) / 255.0;
  emit = clamp(emit + dither * clamp(max(emit.r, max(emit.g, emit.b)) * 255.0, 0.0, 1.0), 0.0, 1.0);
  outColor = vec4(emit, max(emit.r, max(emit.g, emit.b)));
}`,Ln=[[0,1],[-11.5,.77],[9.5,.95],[-53.5,.79],[39.5,.77],[16,.81],[-16.3,.92],[13.3,.96],[3,1.01],[1,.68],[1,1.15],[142.5,.51],[113.6,.28],[-7.5,.13],[-2.7,.32],[7.5,.81]],Rn=.78,zn=[`#3847ff`,`#5b5bff`,`#2f8bff`,`#38a8ff`,`#6f8cff`,`#7b3dff`,`#a46cf5`,`#c03cff`,`#d46cf5`,`#ff3df2`,`#ff4fa3`,`#ff4d6d`],Bn={from:30,to:200};function Vn(e){let t=(e%360+360)%360;return t<=Bn.from||t>=Bn.to?t:t-Bn.from<Bn.to-t?Bn.from:Bn.to}var Hn=1600,Un=1.5,Wn=1.25,Gn=56,Kn=1.4,qn=2500,Jn=1,Yn=320,Xn=240,Zn=7.6,Qn=40,$n=20,er=.35,tr=420,nr={intensity:1.6,beamWidth:3.2,flare:2.5,spread:3.8,spill:1,fall:2.2,fog:.3,smokeSize:1,smokeDetail:0,smokeEdge:0,smokeSwirl:.8,smokeDrift:1,dust:1.4,streaks:.8,dots:.8,pulse:1.4,speed:1.8,seed:3},rr={soft:{...nr,intensity:1.3,beamWidth:4.2,flare:3,spread:4.2,fall:1.6,fog:.5,dust:.6,streaks:.4,dots:.5,pulse:.8,speed:1.2},laser:{...nr,intensity:1.8,beamWidth:1.2,flare:1.5,spread:3.2,fall:2.6,fog:.15,dust:1,streaks:1.6,dots:1,pulse:1.6,speed:2.2,color:`#6f8cff`},haze:{...nr,intensity:1.5,beamWidth:3,flare:2.8,spread:4,fall:2,fog:.6,dust:1.9,streaks:1,dots:1.2,pulse:1.2,speed:1.6,seed:16,color:`#d46cf5`},blue:{...nr,color:`#3847ff`}};function ir(e){let t=e|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var ar={intensity:[1.2,2],beamWidth:[.9,5.5],flare:[1.2,3.6],spread:[2.4,6.5],spill:[.7,1.4],fall:[1.4,2.8],fog:[.1,1],smokeSize:[.45,2.2],smokeDetail:[0,1],smokeEdge:[0,1],smokeSwirl:[.3,2],smokeDrift:[.5,2.4],dust:[.4,2.2],streaks:[.3,1.8],dots:[.4,1.4],pulse:[.7,1.8],speed:[1.1,2.4]};function or(e){let t=ir(e),n=[nr,...Object.values(rr)],r=n.map((e,n)=>(-Math.log(1-t()))**3*(n===0?1.5:1)),i=r.reduce((e,t)=>e+t,0),a=e=>{let a=n.reduce((t,n,a)=>t+n[e]*(r[a]??0)/i,0),[o,s]=ar[e];return lr(a*1.7**(t()*2-1),o,s)},o={settings:{intensity:a(`intensity`),beamWidth:a(`beamWidth`),flare:a(`flare`),spread:a(`spread`),spill:a(`spill`),fall:a(`fall`),fog:a(`fog`),dust:a(`dust`),streaks:a(`streaks`),dots:a(`dots`),pulse:a(`pulse`),speed:a(`speed`),seed:t()*20,smokeSize:1,smokeDetail:0,smokeEdge:0,smokeSwirl:.8,smokeDrift:1},color:sr(t),hueSpread:1+t()*2.5},s=e=>{let[n,r]=ar[e];return n+t()*(r-n)};return o.settings.smokeSize=s(`smokeSize`),o.settings.smokeDetail=s(`smokeDetail`),o.settings.smokeEdge=s(`smokeEdge`),o.settings.smokeSwirl=s(`smokeSwirl`),o.settings.smokeDrift=s(`smokeDrift`),o}function sr(e){let[t,n]=fr(hr(zn[Math.floor(e()*zn.length)]??`#3847ff`));return pr(Vn(t+(e()-.5)*12),lr(n*(.9+e()*.2),0,1))}function cr(e){let t=new URLSearchParams(window.location.search).get(`beam`)??``,n=t==="default"?nr:Object.hasOwn(rr,t)?rr[t]:void 0;if(n)return{settings:n,color:hr(n.color??e),hueSpread:1,seed:t};let r=/^\d+$/.test(t)?Number(t):Math.floor(Math.random()*1e6);return{...or(r),seed:String(r)}}var lr=(e,t,n)=>Math.min(n,Math.max(t,e)),ur=e=>1-(1-lr(e,0,1))**3,dr=e=>{let t=.62,n=8*Math.sqrt(1-t*t);return 1-Math.exp(-4.96*e)*(Math.cos(n*e)+t*8/n*Math.sin(n*e))};function fr([e,t,n]){let r=Math.max(e,t,n),i=r-Math.min(e,t,n),a=0;return i>0&&(a=r===e?(t-n)/i%6:r===t?(n-e)/i+2:(e-t)/i+4),[(a*60+360)%360,r>0?i/r:0]}function pr(e,t){let n=(e%360+360)%360/60,r=t,i=r*(1-Math.abs(n%2-1)),a=1-r,[o,s,c]=n<1?[r,i,0]:n<2?[i,r,0]:n<3?[0,r,i]:n<4?[0,i,r]:n<5?[i,0,r]:[r,0,i];return[o+a,s+a,c+a]}function mr(e,t){let[n,r]=fr(e),i=r/Rn,a=new Float32Array(Ln.length*3);return Ln.forEach(([e,r],o)=>{a.set(pr(Vn(n+e*t),lr(Rn*r*i,0,1)),o*3)}),a}function hr(e){let t=Number.parseInt(e.replace(`#`,``),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}function gr(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}function _r(e){let t=gr(e,e.VERTEX_SHADER,Fn),n=gr(e,e.FRAGMENT_SHADER,In),r=e.createProgram();return!t||!n||!r?null:(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),e.deleteShader(t),e.deleteShader(n),e.getProgramParameter(r,e.LINK_STATUS)?r:(e.deleteProgram(r),null))}function vr(e,t){let n=n=>e.getUniformLocation(t,n);return{uResolution:n(`uResolution`),uDpr:n(`uDpr`),uScale:n(`uScale`),uTime:n(`uTime`),uBeamX:n(`uBeamX`),uSource:n(`uSource`),uWrap:n(`uWrap`),uFall:n(`uFall`),uSurface:n(`uSurface`),uRadius:n(`uRadius`),uIntro:n(`uIntro`),uPour:n(`uPour`),uRun:n(`uRun`),uLens:n(`uLens`),uAtmosphere:n(`uAtmosphere`),uAmount:n(`uAmount`),uShape:n(`uShape`),uExtra:n(`uExtra`),uSmoke:n(`uSmoke`),uSmokeDrift:n(`uSmokeDrift`),uTint:n(`uTint`)}}var yr=.35;function br(e){let t,n,r={tint:void 0,pace:1,changed:()=>{}};f(()=>({tint:e.tint?.(),pace:e.pace?.()??1}),e=>{r.tint=e.tint,r.pace=e.pace,r.changed()}),_(()=>{let i=!1,a=()=>{i||(i=!0,e.onImpact?.())},o=t,s=n,c=s?.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0});if(!o||!s||!c){a();return}let l=_r(c);if(!l){a();return}let u=vr(c,l),d=c.createVertexArray(),f=c.createBuffer();c.bindVertexArray(d),c.bindBuffer(c.ARRAY_BUFFER,f),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW);let p=c.getAttribLocation(l,`aPosition`);c.enableVertexAttribArray(p),c.vertexAttribPointer(p,2,c.FLOAT,!1,0,0),c.bindVertexArray(null);let m=te(),h=v(()=>e.tint?.()),g=h?{settings:nr,color:hr(h),hueSpread:1,seed:`tint`}:cr(e.color),_=g.settings;o.dataset.beam=g.seed;let y=!m;y||a();let b=y&&e.start!==void 0,x,S=()=>{clearTimeout(x),b=!1,W()};b&&e.start?.then(S);let C=mr(g.color,g.hueSpread),w=C.slice(),T=()=>Array.from(C.subarray(0,3),e=>Math.round(e*255)).join(`, `),E={"--landing-beam-rim":T()},D={pace:v(()=>e.pace?.()??1),time:0,introTime:y?0:Zn,width:1,height:1,ratio:1,pointer:{x:0,y:0,inside:!1},lens:{x:0,y:0,vx:0,vy:0,strength:0,placed:!1}},O,k,A=e=>{if(e!==k){k?.removeAttribute(`data-beam-source`),k?.removeAttribute(`data-beam-struck`);for(let e of Object.keys(E))k?.style.removeProperty(e);e?.setAttribute(`data-beam-source`,``);for(let[t,n]of Object.entries(E))e?.style.setProperty(t,n);o.toggleAttribute(`data-source`,e!==void 0),k=e}},j=0,M=0,N=!0,P=!0,F=1,I=!1,L=[],R=(t,n)=>{let r=e.surface();if(r!==O&&(O&&Y.unobserve(O),r&&Y.observe(r),O=r),r){let e=o.getBoundingClientRect(),t=r.getBoundingClientRect();if(t.width>0){let n=getComputedStyle(r),i=Math.max(Number.parseFloat(n.borderTopLeftRadius)||0,Number.parseFloat(n.borderTopRightRadius)||0);return{left:t.left-e.left,top:t.top-e.top,right:t.right-e.left,bottom:t.bottom-e.top,radius:Math.min(i,t.width/2,t.height/2),real:!0}}}return{left:-t*2,top:n,right:t*3,bottom:n*3,radius:0,real:!1}},z=()=>{let{width:t,height:n}=D,r=lr(Math.min(t/585,n/507),.2,Wn),i=R(t,n),f=e.beamPosition*t,p=o.getBoundingClientRect(),m=0;for(let t of e.avoid?.()??[])m=Math.max(m,t.getBoundingClientRect().right-p.left+Gn);f=Math.max(f,m);let h=i.radius+6,g,v=e.source?.(),y=v?.getBoundingClientRect();if(v&&y&&y.width>0){let e=(y.left+y.right)/2-p.left;if(i.real&&e>=m&&e>=i.left+h&&e<=i.right-h){let t=Number.parseFloat(getComputedStyle(v).borderTopLeftRadius)||0;g={x:e,left:y.left-p.left,top:y.top-p.top,right:y.right-p.left,bottom:y.bottom-p.top,radius:Math.min(t,y.width/2,y.height/2)},f=e}}if(A(g?v:void 0),i.real){if(f>i.right-h)return c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT),a(),!1;f>=i.left?f=lr(f,i.left+h,i.right-h):i={left:-t*2,top:n,right:t*3,bottom:n*3,radius:0,real:!1}}let b=-.15*n,x=i.top-b+.3*n,S=D.introTime,w=S>=Zn,T=w?i.top+.3*n:b+x*lr(S/Kn,0,1)**1.3,E=S-Kn*(Math.max(0,i.top-b)/x)**(1/1.3);E>0&&a();let O=w?1:E<=0?0:dr(E),j=w||E<=0?0:Math.exp(-E/.35)*(1-Math.exp(-E/.05)),M=_.spread*250*1.3+80,N=E*Jn,P=w?1e5:E<=0?-40:M*(1-Math.exp(-1.15*N)),F=w||E<=0?0:Math.exp(-1.15*N)*(1-Math.exp(-N/.08)),I=e=>{if(w)return[1e3,1];if(E<=0)return[-e,0];let t=Math.min(e,M*.97),n=-Math.log(1-t/M)/1.15,r=N-n,i=lr((r+.15)/.8,0,1),a=i*i*i*(i*(i*6-15)+10);return r<=0?[P-t,a]:[Math.min(1.15*(M-t),Yn)*r+Xn*r*r,a]},[L,z]=I((f-i.left)/r),[B,V]=I((i.right-f)/r),H=g?Kn*lr((g.top-b)/x,0,1)**(1/1.3):0,U=w?1e5:Math.max(0,S-H)*tr;k?.toggleAttribute(`data-beam-struck`,w||S>=H);let W=w?1:E<=0?.3*ur(S/Kn):.3+.7*(1-Math.exp(-1.3*N));return c.viewport(0,0,s.width,s.height),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT),c.useProgram(l),c.uniform2f(u.uResolution,t,n),c.uniform1f(u.uDpr,D.ratio),c.uniform1f(u.uScale,r),c.uniform1f(u.uTime,D.time),c.uniform1f(u.uBeamX,f),c.uniform4f(u.uSource,g?.left??0,g?.top??0,g?.right??0,g?.bottom??0),c.uniform3f(u.uWrap,g?.radius??0,U,+!!g),c.uniform1f(u.uFall,_.fall),c.uniform4f(u.uSurface,i.left,i.top,i.right,i.bottom),c.uniform1f(u.uRadius,i.radius),c.uniform3f(u.uIntro,T,O,j),c.uniform4f(u.uPour,L,B,z,V),c.uniform2f(u.uRun,P,F),c.uniform4f(u.uLens,D.lens.x,D.lens.y,95*r,D.lens.strength),c.uniform1f(u.uAtmosphere,W),c.uniform4f(u.uAmount,_.intensity,_.fog,_.dust,_.streaks),c.uniform4f(u.uShape,_.beamWidth,_.flare,_.spread,_.spill),c.uniform4f(u.uExtra,_.pulse,_.dots,34.34+_.seed*7.31,11.58+_.seed*3.17),c.uniform4f(u.uSmoke,_.smokeSize,_.smokeDetail,_.smokeEdge,_.smokeSwirl),c.uniform1f(u.uSmokeDrift,_.smokeDrift),c.uniform3fv(u.uTint,C),c.bindVertexArray(d),c.drawArrays(c.TRIANGLES,0,3),c.bindVertexArray(null),!0},B=()=>{let e=Math.max(1,o.clientWidth),t=Math.max(1,o.clientHeight),n=Math.min(window.devicePixelRatio||1,Un),r=Math.max(e,t)*n,i=(r>Hn?n*Hn/r:n)*F,a=Math.max(1,Math.round(e*i)),c=Math.max(1,Math.round(t*i));(s.width!==a||s.height!==c)&&(s.width=a,s.height=c),D.width=e,D.height=t,D.ratio=s.width/e},V=()=>{B(),z(),W()},H=e=>{if(L.push(e),L.length<$n)return;L.sort((e,t)=>e-t);let t=L[10]??0;L.length=0,!(t<=Qn)&&(F>er?(F=Math.max(er,F*.7),B()):I=!0)},U=e=>{if(j=0,!P||!N||document.hidden)return;b&&x===void 0&&(x=setTimeout(S,qn)),M&&!b&&!I&&H(e-M);let t=M?Math.min(.05,(e-M)/1e3):1/60;M=e;let n=!m&&!I,r=ee(t);n&&(D.time+=t*_.speed*D.pace);let i=D.introTime<Zn;i&&!b&&(D.introTime=Math.min(Zn,D.introTime+t));let{pointer:a,lens:o}=D,s=a.inside&&!m;s&&!o.placed&&(o.x=a.x,o.y=a.y,o.vx=0,o.vy=0,o.placed=!0);let c=120*(a.x-o.x)-19*o.vx,l=120*(a.y-o.y)-19*o.vy;o.vx+=c*t,o.vy+=l*t,o.x+=o.vx*t,o.y+=o.vy*t;let u=+!!s;o.strength+=(u-o.strength)*(1-Math.exp(-t/(u>o.strength?.3:.55))),o.strength<.001&&!s&&(o.placed=!1);let d=z(),f=Math.abs(o.strength-u)>.002||Math.hypot(o.vx,o.vy)>.5;d&&(n||i||f||r)?j=requestAnimationFrame(U):M=0},W=()=>{!j&&P&&N&&!document.hidden&&(j=requestAnimationFrame(U))},ee=e=>{let t=m?1:1-Math.exp(-e/yr);D.pace+=(r.pace-D.pace)*t;let n=Math.abs(r.pace-D.pace)>.001;n||(D.pace=r.pace);let i=!1;for(let e=0;e<C.length;e+=1){let n=C[e]??0,r=(w[e]??n)-n;r!==0&&(C[e]=Math.abs(r)>.002?n+r*t:n+r,i=!0)}return i&&(E[`--landing-beam-rim`]=T(),k?.style.setProperty(`--landing-beam-rim`,E[`--landing-beam-rim`]),n=!0),n};r.tint=h,r.pace=D.pace,r.changed=()=>{h&&r.tint&&(w=mr(hr(r.tint),1)),W()},r.changed();let G=e=>{let t=o.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top;D.pointer.x=n,D.pointer.y=r,D.pointer.inside=n>=0&&r>=0&&n<=t.width&&r<=t.height,W()},K=()=>{D.pointer.inside=!1,W()},q=()=>{M=0,W()},J=()=>{P=!1,cancelAnimationFrame(j),A(void 0),a()},Y=new ResizeObserver(V);Y.observe(o);let ne=new IntersectionObserver(e=>{N=e.some(e=>e.isIntersecting),N&&(M=0,W())});return ne.observe(o),window.addEventListener(`pointermove`,G,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,K),document.addEventListener(`visibilitychange`,q),s.addEventListener(`webglcontextlost`,J),V(),W(),()=>{P=!1,clearTimeout(x),cancelAnimationFrame(j),A(void 0),Y.disconnect(),ne.disconnect(),window.removeEventListener(`pointermove`,G),document.documentElement.removeEventListener(`pointerleave`,K),document.removeEventListener(`visibilitychange`,q),s.removeEventListener(`webglcontextlost`,J),c.deleteBuffer(f),c.deleteVertexArray(d),c.deleteProgram(l)}});var i=y(Pn),a=i.firstChild,o=t;typeof o==`function`||Array.isArray(o)?N(()=>o,i):t=i;var s=n;return typeof s==`function`||Array.isArray(s)?N(()=>s,a):n=a,k(()=>A(J(`landing-beam`,e.class)),(e,t)=>{g(i,e,t)}),i}var xr=Object.values([br])[0];function Sr(e){return xr?p(xr,e):(_(()=>e.onImpact?.()),null)}var Cr={lens:0,blob:1,pill:2,torus:3,prism:4,diamond:5},wr={lens:{tumble:0,sway:0},blob:{tumble:1,sway:0},pill:{tumble:0,sway:0},torus:{tumble:0,sway:1},prism:{tumble:1,sway:0},diamond:{tumble:1,sway:0}},Tr={lens:[0,0,0],blob:[.2,0,0],pill:[0,0,0],torus:[-.5,.18,0],prism:[-.3,.45,0],diamond:[-.35,.5,0]},Er=.3,Dr=Math.sqrt(.18),Or=.86,kr=45e-5,Ar=.7,jr=Math.PI*2,Mr=5e6,Nr=2,Pr=16,Fr=1/240,Ir=1.1,Lr=.35,Rr=.62,zr=6,Br=400,Vr=60,Hr=30,Ur=.85,Wr=.5,Gr=`a, button, input, select, textarea, [role='button']`,Kr={lens:1.03,blob:1.08,pill:1.02,torus:1,prism:1.18,diamond:1.05},qr=.75,Jr=1.6,Yr=.014,Xr=[`uScene`,`uSceneOn`,`uView`,`uRatio`,`uCamera`,`uCenter`,`uUnit`,`uReach`,`uLod`,`uShapes`,`uMorph`,`uAxis`,`uStretch`,`uTurn`,`uTime`,`uRipple`,`uPresence`,`uIor`,`uSpread`,`uColor`,`uTint`],Zr=`#version 300 es
void main() {
  vec2 corner = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`,Qr=`#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform float uSceneOn;
uniform vec2 uView;
uniform float uRatio;
uniform vec3 uCamera;
uniform vec3 uCenter;
uniform float uUnit;
uniform float uReach;
uniform float uLod;
uniform ivec2 uShapes;
uniform float uMorph;
uniform vec2 uAxis;
uniform float uStretch;
uniform mat3 uTurn;
uniform float uTime;
uniform float uRipple;
uniform float uPresence;
uniform float uIor;
uniform float uSpread;
uniform vec3 uColor;
uniform float uTint;
out vec4 outColor;

const float FLOOR = ${qr.toFixed(2)};
const float MAX_FOOTPRINT = 4.0;
const vec2 GLINT = vec2(-0.6, 0.8);
const vec2 JITTER[3] = vec2[3](vec2(0.3, 0.2), vec2(-0.2, 0.3), vec2(0.1, -0.35));

struct Hit {
  float kind;
  float cover;
  vec3 p;
  vec3 n;
  vec3 q;
  vec3 dir;
  vec3 entered;
  vec3 inner;
  vec3 exitNormal;
  float travel;
  float clarity;
};

vec4 sceneGrad(vec2 point, vec2 gx, vec2 gy) {
  vec2 uv = point / uView;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return vec4(0.0);
  return textureGrad(uScene, uv, gx / uView, gy / uView) * uSceneOn;
}

vec3 toLocal(vec3 world) {
  vec3 d = (world - uCenter) / uUnit;
  return vec3(d.x, -d.y, d.z);
}

vec2 toWorld(vec2 local) {
  return uCenter.xy + vec2(local.x, -local.y) * uUnit;
}

vec2 landing(vec3 origin, vec3 dir, vec2 fallback) {
  if (dir.z > -0.0005) return fallback;
  return toWorld(origin.xy + dir.xy * ((-FLOOR - origin.z) / dir.z));
}

float smax(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(b, a, h) + k * h * (1.0 - h);
}

float lensBody(vec3 p) {
  return smax(length(p - vec3(0.0, 0.0, -1.87)) - 2.15, length(p - vec3(0.0, 0.0, 1.87)) - 2.15, 0.18);
}

float blobBody(vec3 p) {
  float t = uTime;
  float wave = sin(1.6 * p.x + t * 1.1) * sin(1.8 * p.y - t * 0.9) * sin(1.5 * p.z + t * 0.8);
  float ripple = sin(2.6 * p.x - t * 0.6 + p.z) * sin(3.0 * p.y + t * 1.2 + 0.8 * p.x);
  return (length(p) - 0.92 - 0.085 * wave - 0.04 * ripple) * 0.78;
}

float pillBody(vec3 p) {
  float outline = length(vec2(max(abs(p.x) - 0.56, 0.0), p.y)) - 0.44;
  vec2 w = vec2(outline + 0.17, abs(p.z) - 0.15);
  return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - 0.17;
}

float torusBody(vec3 p) {
  return length(vec2(length(p.xy) - 0.68, p.z)) - 0.3;
}

float prismBody(vec3 p) {
  vec3 q = abs(p);
  float side = max(q.x * 0.866025 + p.y * 0.5, -p.y) - 0.52;
  return max(q.z - 0.34, side) - 0.07;
}

float diamondBody(vec3 p) {
  vec3 q = abs(p);
  return (q.x + q.y * 0.9 + q.z * 1.22 - 0.98) * 0.5;
}

float body(int id, vec3 p) {
  if (id == 1) return blobBody(p);
  if (id == 2) return pillBody(p);
  if (id == 3) return torusBody(p);
  if (id == 4) return prismBody(p);
  if (id == 5) return diamondBody(p);
  return lensBody(p);
}

float map(vec3 p) {
  float along = dot(p.xy, uAxis);
  vec2 across = p.xy - uAxis * along;
  p.xy = uAxis * (along / uStretch) + across * sqrt(uStretch);
  p.z *= sqrt(uStretch);
  vec3 o = uTurn * p;
  float d = body(uShapes.x, o);
  if (uMorph > 0.0) d = mix(d, body(uShapes.y, o), uMorph);
  if (uRipple > 0.0) {
    d += uRipple * sin(o.x * 3.2 + uTime * 2.2) * sin(o.y * 3.3 - uTime * 2.0) * sin(o.z * 3.0 + uTime * 1.7);
  }
  return d / max(1.0 / uStretch, sqrt(uStretch));
}

vec3 normalAt(vec3 p) {
  const vec2 k = vec2(1.0, -1.0);
  const float h = 0.0025;
  return normalize(
    k.xyy * map(p + k.xyy * h) + k.yyx * map(p + k.yyx * h) + k.yxy * map(p + k.yxy * h) + k.xxx * map(p + k.xxx * h)
  );
}

float softbox(vec2 at, vec2 size, float corner, float blur) {
  vec2 q = abs(at) - size + corner;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
  return 1.0 - smoothstep(-blur, blur, d);
}

vec4 studio(vec3 d, float gain) {
  float yaw = atan(d.x, d.z);
  float key = softbox(vec2(yaw + 0.62, d.y - 0.5), vec2(0.24, 0.14), 0.12, 0.16);
  float strip = softbox(vec2(yaw - 0.95, d.y - 0.05), vec2(0.05, 0.5), 0.05, 0.06);
  float level = (key * 4.0 + strip * 3.0 + smoothstep(0.0, 1.0, d.z) * 0.04) * gain;
  float cover = clamp(level, 0.0, 1.0);
  return vec4(vec3(cover), cover);
}

Hit trace(vec3 ro, vec3 rd, float eps) {
  Hit hit = Hit(0.0, 0.0, vec3(0.0), vec3(0.0, 0.0, 1.0), vec3(0.0), vec3(0.0, 0.0, -1.0), vec3(0.0), vec3(0.0), vec3(0.0), 0.0, 1.0);
  float b = dot(ro, rd);
  float c = dot(ro, ro) - uReach * uReach;
  float disc = b * b - c;
  if (disc <= 0.0) return hit;
  float root = sqrt(disc);
  float t = max(-b - root, 0.0);
  float end = -b + root;
  float best = 1e5;
  float bestT = t;
  bool found = false;
  for (int i = 0; i < 88; i++) {
    float d = map(ro + rd * t);
    if (d < best) {
      best = d;
      bestT = t;
    }
    if (d < eps) {
      found = true;
      break;
    }
    t += d * 0.9;
    if (t > end) break;
  }
  if (!found && best < eps * 1.4) {
    found = true;
    t = bestT;
  }
  if (!found) {
    hit.cover = clamp(1.0 - best / (eps * 4.8), 0.0, 1.0);
    if (hit.cover > 0.0) {
      hit.kind = 1.0;
      hit.p = ro + rd * bestT;
      hit.n = normalAt(hit.p);
    }
    return hit;
  }
  hit.kind = 2.0;
  hit.p = ro + rd * t;
  hit.n = normalAt(hit.p);
  hit.q = hit.p;
  return hit;
}

vec3 downward(vec3 dir) {
  if (dir.z > -0.2) return normalize(vec3(dir.xy, -0.2 - abs(dir.z)));
  return dir;
}

void crossGlass(inout Hit hit, vec3 rd, float eps) {
  vec3 dir = refract(rd, hit.n, 1.0 / uIor);
  hit.entered = dir;
  vec3 q = hit.p + dir * eps * 4.0;
  bool escaped = false;
  vec3 leaving = dir;
  for (int turn = 0; turn < 3; turn++) {
    for (int i = 0; i < 56; i++) {
      float d = map(q);
      if (d > -eps) break;
      float stride = max(-d * 0.9, eps);
      q += dir * stride;
      hit.travel += stride;
    }
    vec3 n = normalAt(q);
    vec3 outward = refract(dir, -n, uIor);
    if (dot(outward, outward) > 0.0) {
      hit.clarity = dot(outward, n);
      hit.inner = dir;
      hit.exitNormal = n;
      leaving = outward;
      escaped = true;
      break;
    }
    dir = reflect(dir, -n);
    q += dir * eps * 4.0;
  }
  if (!escaped) leaving = dir;
  hit.q = q;
  hit.dir = downward(leaving);
}

float entryBand(float cosi) {
  return smoothstep(0.42, 0.12, cosi);
}

vec2 channelLanding(Hit hit, vec3 rd, float ior, vec2 point) {
  vec3 entered = refract(rd, hit.n, 1.0 / ior);
  vec3 bent = entered - hit.entered;
  vec3 inside = normalize(hit.inner + bent);
  vec3 leaving = refract(inside, -hit.exitNormal, ior);
  if (dot(leaving, leaving) == 0.0) leaving = hit.dir;
  return landing(hit.q + bent * hit.travel, downward(leaving), point);
}

vec4 seenThrough(Hit hit, vec3 rd, vec2 point, vec2 tx, vec2 ty) {
  vec4 green = sceneGrad(landing(hit.q, hit.dir, point), tx, ty);
  if (uSpread <= 0.0 || dot(hit.exitNormal, hit.exitNormal) < 0.5) return green;
  vec4 red = sceneGrad(channelLanding(hit, rd, uIor - uSpread, point), tx, ty);
  vec4 blue = sceneGrad(channelLanding(hit, rd, uIor + uSpread, point), tx, ty);
  return vec4(red.r, green.g, blue.b, max(max(red.a, green.a), blue.a));
}

vec4 mirrorOf(vec3 p, vec3 dir, vec2 point, vec2 rx, vec2 ry, float gain) {
  vec4 sky = studio(dir, gain);
  float onPage = smoothstep(0.0, 0.12, -dir.z);
  if (onPage <= 0.0) return sky;
  return mix(sky, sceneGrad(landing(p, dir, point), rx, ry) * gain, onPage);
}

vec4 shade(Hit hit, vec3 rd, vec4 back, vec4 tone, vec2 point, vec2 tx, vec2 ty, vec2 rx, vec2 ry) {
  if (hit.kind < 0.5) return back;
  vec3 mirrorDir = reflect(rd, hit.n);
  if (hit.kind < 1.5) {
    vec4 edge = tone * 0.8 + studio(mirrorDir, 1.0) * 0.5;
    return mix(back, edge + back * (1.0 - edge.a), hit.cover * 0.7);
  }
  float cosi = clamp(-dot(rd, hit.n), 0.0, 1.0);
  float f0 = pow((uIor - 1.0) / (uIor + 1.0), 2.0);
  float fresnel = f0 + (1.0 - f0) * pow(1.0 - cosi, 5.0);
  float band = max(entryBand(cosi), smoothstep(0.4, 0.05, hit.clarity));
  vec4 mirror = tone;
  vec4 through = tone;
  if (band < 1.0) {
    mirror = mirrorOf(hit.p, mirrorDir, point, rx, ry, 1.0);
    through = mix(seenThrough(hit, rd, point, tx, ty), tone, band);
    mirror = mix(mirror, tone, band);
  }
  vec3 absorb = pow(max(uColor, vec3(0.001)), vec3(uTint * 1.6 * hit.travel));
  through.rgb *= absorb;
  float cloud = (1.0 - dot(absorb, vec3(0.3333))) * 0.7;
  through += vec4(uColor * cloud, cloud) * (1.0 - through.a);
  vec4 reflected = mix(studio(mirrorDir, fresnel), mirror * fresnel, smoothstep(0.0, 0.12, -mirrorDir.z));
  vec4 glass = reflected + through * (1.0 - reflected.a);
  float grazing = 1.0 - smoothstep(0.04, 0.3, cosi);
  glass = mix(glass, mirror + back * (1.0 - mirror.a), grazing);
  float rim = pow(1.0 - cosi, 3.0) * (0.25 + 0.75 * abs(dot(normalize(hit.n.xy + 1e-5), GLINT))) * 0.55;
  rim *= smoothstep(0.0, 0.08, cosi);
  return vec4(rim) + glass * (1.0 - rim);
}

vec2 footprint(vec2 delta) {
  return delta * min(1.0, MAX_FOOTPRINT / max(length(delta), 1e-4));
}

void main() {
  vec2 frag = gl_FragCoord.xy / uRatio;
  vec2 point = vec2(frag.x, uView.y - frag.y);
  vec4 back = sceneGrad(point, vec2(0.0), vec2(0.0));
  if (uUnit < 0.5) {
    outColor = back;
    return;
  }
  vec3 ro = toLocal(uCamera);
  vec3 rd = normalize(toLocal(vec3(point, 0.0)) - ro);
  float eps = 0.25 / (uRatio * uUnit);
  Hit hit = trace(ro, rd, eps);
  if (hit.kind > 1.5) crossGlass(hit, rd, eps);
  vec2 hitT = hit.kind > 1.5 ? landing(hit.q, hit.dir, point) : point;
  vec2 hitR = hit.kind > 0.5 ? landing(hit.p, reflect(rd, hit.n), point) : point;
  vec2 tx = footprint(dFdx(hitT));
  vec2 ty = footprint(dFdy(hitT));
  vec2 rx = footprint(dFdx(hitR));
  vec2 ry = footprint(dFdy(hitR));
  vec4 tone = hit.kind > 0.5 ? textureLod(uScene, uCenter.xy / uView, uLod) * uSceneOn : vec4(0.0);
  vec4 color = shade(hit, rd, back, tone, point, tx, ty, rx, ry);
  float edgy = hit.kind > 1.5 ? 1.0 - smoothstep(0.3, 0.55, clamp(-dot(rd, hit.n), 0.0, 1.0)) : hit.kind;
  if (edgy > 0.0) {
    for (int k = 0; k < 3; k++) {
      vec2 sub = point + JITTER[k] / uRatio;
      vec3 subDir = normalize(toLocal(vec3(sub, 0.0)) - ro);
      Hit extra = trace(ro, subDir, eps);
      bool clear = entryBand(clamp(-dot(subDir, extra.n), 0.0, 1.0)) < 1.0;
      if (extra.kind > 1.5 && (uTint > 0.0 || clear)) crossGlass(extra, subDir, eps);
      color += shade(extra, subDir, back, tone, sub, tx, ty, rx, ry);
    }
    color *= 0.25;
  }
  outColor = mix(back, color, uPresence);
}`,$=(e,t,n)=>Math.min(n,Math.max(t,e)),$r=[0,0,0,1],ei=(e,t,n,r)=>{let i=Math.sin(r/2);return[e*i,t*i,n*i,Math.cos(r/2)]},ti=(e,t)=>[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]],ni=([e,t,n])=>ti(ti(ei(0,0,1,n),ei(0,1,0,t)),ei(1,0,0,e)),ri=(e,t,n)=>{let r=e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3],i=r<0?-1:1,a=Math.abs(r),o=1-n,s=n*i;if(a<.9995){let e=Math.acos(a),t=Math.sin(e);o=Math.sin((1-n)*e)/t,s=Math.sin(n*e)/t*i}let c=[e[0]*o+t[0]*s,e[1]*o+t[1]*s,e[2]*o+t[2]*s,e[3]*o+t[3]*s],l=Math.hypot(...c)||1;return[c[0]/l,c[1]/l,c[2]/l,c[3]/l]},ii=([e,t,n,r])=>new Float32Array([1-2*(t*t+n*n),2*(e*t-n*r),2*(e*n+t*r),2*(e*t+n*r),1-2*(e*e+n*n),2*(t*n-e*r),2*(e*n-t*r),2*(t*n+e*r),1-2*(e*e+t*t)]),ai=e=>{let t=$(e,0,1);return t*t*t*(t*(t*6-15)+10)},oi=(e,t,n,r,i)=>{for(let a=i;a>0;a-=Fr){let i=Math.min(Fr,a);e.speed+=(n*n*(t-e.value)-2*r*n*e.speed)*i,e.value+=e.speed*i}let a=Math.abs(t-e.value)<5e-4&&Math.abs(e.speed)<.002;return a&&(e.value=t,e.speed=0),!a},si=new Map,ci=e=>{let t=si.get(e);if(t)return t;let n=document.createElement(`canvas`);n.width=1,n.height=1;let r=n.getContext(`2d`,{willReadFrequently:!0}),i=[1,1,1];if(r){r.fillStyle=`#ffffff`,r.fillStyle=e,r.fillRect(0,0,1,1);let[t=255,n=255,a=255]=r.getImageData(0,0,1,1).data;i=[t/255,n/255,a/255]}return si.set(e,i),i},li=(e,t,n)=>{let r=e+n,i=t-n;if(i>=r)return{min:r,max:i};let a=(e+t)/2;return{min:a,max:a}},ui=(e,t)=>{let n=e.createTexture();return e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),n},di=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),r):null},fi=e=>{let t=di(e,e.VERTEX_SHADER,Zr),n=di(e,e.FRAGMENT_SHADER,Qr),r=e.createProgram();return!t||!n||!r?null:(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),e.deleteShader(t),e.deleteShader(n),r)};function pi(e,t,n,r){let{container:i,canvas:a,handle:o,paint:s}=e,c=a.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});if(!c)return null;let l=fi(c);if(!l)return null;let u=c.getExtension(`KHR_parallel_shader_compile`),d=new Map,f=!1,p=e=>d.get(e)??null,m=c.createVertexArray(),h=ui(c,c.LINEAR_MIPMAP_LINEAR),g=c.getExtension(`EXT_texture_filter_anisotropic`);if(g){let e=c.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT);c.texParameterf(c.TEXTURE_2D,g.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(Pr,e))}let _=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,v=document.createElement(`canvas`),y={width:1,height:1,ratio:1},b=t(),x={x:b.home.x,y:b.home.y,vx:0,vy:0,restX:b.home.x,restY:b.home.y},S={x:1,y:0},C={x:0,y:0,inside:!1,down:!1,grabbed:!1,grabX:0,grabY:0,startX:0,startY:0},w=n&&!_,T={value:1,speed:0},E={value:0,speed:0},D={value:0,speed:0},O={value:+!w,speed:0},k={from:b.shape,to:b.shape,t:1,next:null,asked:b.shape},A=+!w,j=0,M=0,N=0,P=``,F=!1,I=!1,L=!1,R,z=Math.random()*30,B=0,V=0,H=!1,U=!1,W=!0,ee=document.visibilityState!==`hidden`,G=()=>Math.min(t().size/2,Math.min(y.width,y.height)*.36),K=e=>{let t=G()*Ir,n=li(Math.max(0,e.left),Math.min(y.width,e.right),t),r=li(Math.max(0,e.top),Math.min(y.height,e.bottom),t);return{left:n.min,right:n.max,top:r.min,bottom:r.max}},q=e=>_?{x:0,y:0}:{x:(Math.sin(N*.37)*.35+Math.sin(N*.71+1.3)*.12)*e,y:(Math.sin(N*.29+.8)*.2+Math.cos(N*.53)*.08)*e},J=e=>{_||(T.speed-=e*$(t().wobble,0,1))},te=()=>{let e=[t().scene,a.width,a.height].join(`|`);if(e===P)return;P=e,v.width=a.width,v.height=a.height;let n=v.getContext(`2d`);n&&(n.setTransform(y.ratio,0,0,y.ratio,0,0),n.clearRect(0,0,y.width,y.height),s(n,{width:y.width,height:y.height}),c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,h),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,v),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.generateMipmap(c.TEXTURE_2D),F=!0)},Y=()=>{U=!0;let e=i.getBoundingClientRect(),n=Math.max(1,e.width),r=Math.max(1,e.height),o=Math.min(window.devicePixelRatio||1,Nr,Math.sqrt(Mr/(n*r))),s=Math.max(1,Math.round(n*o)),c=Math.max(1,Math.round(r*o));(a.width!==s||a.height!==c)&&(a.width=s,a.height=c),y.width=n,y.height=r,y.ratio=s/n,te();let l=t();if(!I){I=!0,x.x=l.home.x,x.y=l.home.y,x.restX=l.home.x,x.restY=l.home.y;return}let u=K(l.area);x.restX=$(x.restX,u.left,u.right),x.restY=$(x.restY,u.top,u.bottom)},ne=()=>{let e=K(t().area),n=q(G());x.restX=$(x.x,e.left,e.right)-n.x,x.restY=$(x.y,e.top,e.bottom)-n.y},re=(e,t)=>(e.shape!==k.asked&&(k.asked=e.shape,k.next=e.shape),k.next&&k.t>=1&&(k.next!==k.to&&(k.from=k.to,k.to=k.next,k.t=0,J(2.5)),k.next=null),k.t>=1?!1:(k.t=Math.min(1,k.t+t/(_?Ur/2:Ur)),!0)),ie=(e,t)=>{(x.x<e.left||x.x>e.right)&&(x.x=$(x.x,e.left,e.right),J(Math.min(4,Math.abs(x.vx)*.0016)),x.vx*=-t),(x.y<e.top||x.y>e.bottom)&&(x.y=$(x.y,e.top,e.bottom),J(Math.min(4,Math.abs(x.vy)*.0016)),x.vy*=-t)},ae=(e,t)=>{let n=K(e.area);if(L){for(let e=t;e>0;e-=Fr){let t=Math.min(Fr,e);x.x+=x.vx*t,x.y+=x.vy*t;let r=Math.exp(-1.4*t);x.vx*=r,x.vy*=r,ie(n,Rr)}return Math.hypot(x.vx,x.vy)<Hr&&(L=!1,ne()),!0}e.interaction===`follow`&&!C.grabbed&&(x.restX=e.home.x,x.restY=e.home.y);let r=q(G()),i=x.restX+r.x,a=x.restY+r.y;e.interaction===`follow`&&C.inside&&(i=C.x,a=C.y),C.grabbed&&(i=C.x-C.grabX,a=C.y-C.grabY),i=$(i,n.left,n.right),a=$(a,n.top,n.bottom);let o=(C.grabbed?34:24)*Dr*(_?1.6:1);for(let e=t;e>0;e-=Fr){let t=Math.min(Fr,e);x.vx+=(o*o*(i-x.x)-2*Or*o*x.vx)*t,x.vy+=(o*o*(a-x.y)-2*Or*o*x.vy)*t,x.x+=x.vx*t,x.y+=x.vy*t,ie(n,Lr)}return Math.abs(i-x.x)+Math.abs(a-x.y)>.05||Math.hypot(x.vx,x.vy)>.5},X=(e,t)=>{let n=Math.hypot(x.vx,x.vy);n>1&&(S.x=x.vx/n,S.y=x.vy/n);let r=_?0:$(e.wobble,0,1),i=_?0:kr,a=oi(T,1+$(n/1800,0,.55)*r,13,.32,t),o=oi(E,$(x.vy*i,-.7,Ar),9,.5,t),s=oi(D,$(x.vx*i,-.7,Ar),9,.5,t),c=oi(O,1,11,.52,t);A=Math.min(1,A+t/Wr);let l=k.t<1?.05*r*Math.sin(Math.PI*k.t):0;return j+=(l-j)*(1-Math.exp(-t/.08)),a||o||s||c||A<1||j>1e-4},oe=e=>{if(!o)return;let t=e*2.2;o.style.width=`${t.toFixed(1)}px`,o.style.height=`${t.toFixed(1)}px`,o.style.transform=`translate3d(${(x.x-t/2).toFixed(1)}px, ${(x.y-t/2).toFixed(1)}px, 0)`},se=e=>!_&&(C.grabbed||(N+=e),M+=e*Er,!0),ce=()=>{let e=ai(k.t),t=t=>t(wr[k.from])+(t(wr[k.to])-t(wr[k.from]))*e,n=t(e=>e.tumble),r=t(e=>e.sway),i=M%jr,a=ri(ni(Tr[k.from]),ni(Tr[k.to]),e),o=ti(ti(ei(1,0,0,Math.sin(M*.6)*.18*n),ri($r,ei(0,1,0,i),n)),a),s=ti(ri($r,ei(0,0,1,i),r),o);return ii(ti(ni([E.value,D.value,0]),s))},le=(e,t)=>{let n=ai(k.t),[r,i,o]=ci(e.color),s=Kr[k.from]+(Kr[k.to]-Kr[k.from])*n,u=t*Math.max(0,O.value)/s,d=Math.max(.2,T.value),f=1.3*Math.max(d,1/Math.sqrt(d)),g=Math.max(y.width,y.height)*Jr,v=u*qr,b=(g-v)/g,C=y.width/2+(x.x-y.width/2)*b,w=y.height/2+(x.y-y.height/2)*b;c.useProgram(l),c.bindVertexArray(m),c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,h),c.uniform1i(p(`uScene`),0),c.uniform1f(p(`uSceneOn`),+!!F),c.uniform2f(p(`uView`),y.width,y.height),c.uniform1f(p(`uRatio`),y.ratio),c.uniform3f(p(`uCamera`),y.width/2,y.height/2,g),c.uniform3f(p(`uCenter`),C,w,v),c.uniform1f(p(`uUnit`),u),c.uniform1f(p(`uReach`),f),c.uniform1f(p(`uLod`),Math.log2(Math.max(1,u*f*.7*y.ratio))),c.uniform2i(p(`uShapes`),Cr[k.from],Cr[k.to]),c.uniform1f(p(`uMorph`),n),c.uniform2f(p(`uAxis`),S.x,-S.y),c.uniform1f(p(`uStretch`),d),c.uniformMatrix3fv(p(`uTurn`),!1,ce()),c.uniform1f(p(`uTime`),_?0:z),c.uniform1f(p(`uRipple`),j),c.uniform1f(p(`uPresence`),A);let E=$(e.refraction,0,2);c.uniform1f(p(`uIor`),1+.5*E),c.uniform1f(p(`uSpread`),Yr*(.5+.5*E)),c.uniform3f(p(`uColor`),r,i,o),c.uniform1f(p(`uTint`),$(e.tint,0,1)),c.viewport(0,0,a.width,a.height),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT),c.drawArrays(c.TRIANGLES,0,3)},ue=()=>{!B&&!H&&W&&ee&&(B=requestAnimationFrame(fe))},de=()=>{if(f)return!0;if(u&&!c.getProgramParameter(l,u.COMPLETION_STATUS_KHR))return!1;if(!c.getProgramParameter(l,c.LINK_STATUS))return Q(),!1;f=!0;for(let e of Xr)d.set(e,c.getUniformLocation(l,e));return e.onLive(!0),!0};function fe(e){if(B=0,H)return;if(!de()){V=e,ue();return}U||Y();let n=t(),r=$((e-V)/1e3||0,0,.05);V=e,z+=r;let i=re(n,r),a=ae(n,r),o=X(n,r),s=se(r),c=G();le(n,c),oe(c),(i||a||o||s)&&ue()}let Z=()=>{B||H||(V=performance.now(),ue())},Q=()=>{H=!0,cancelAnimationFrame(B),B=0,e.onLive(!1)},pe=e=>{let t=i.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top,inside:e.clientX>=t.left&&e.clientX<=t.right&&e.clientY>=t.top&&e.clientY<=t.bottom}},me=(e,t)=>Math.hypot(e-x.x,t-x.y)<G()*1.1,he=()=>{C.grabbed=!1,i.removeAttribute(`data-grabbing`)},ge=e=>{let t=pe(e);C.x=t.x,C.y=t.y,C.inside=t.inside,Z()},_e=e=>{if(e.target instanceof Element&&e.target.closest(Gr))return;let n=pe(e);n.inside&&(Object.assign(C,{x:n.x,y:n.y,inside:!0,down:!0,startX:n.x,startY:n.y}),t().interaction===`drag`&&me(n.x,n.y)&&(C.grabbed=!0,C.grabX=n.x-x.x,C.grabY=n.y-x.y,L=!1,i.setAttribute(`data-grabbing`,``)),Z())},ve=()=>{clearTimeout(R),R=void 0},ye=()=>{R===void 0?R=setTimeout(()=>{R=void 0;let{cycle:e}=t();e.length>1&&(k.next=e[(e.indexOf(k.next??k.to)+1)%e.length]??null),Z()},Br):ve()},be=e=>{if(!C.down)return;C.down=!1;let t=pe(e);C.grabbed&&(he(),L=Math.hypot(x.vx,x.vy)>Vr,L||ne()),Math.hypot(t.x-C.startX,t.y-C.startY)<=zr&&t.inside&&me(t.x,t.y)&&(J(3),ye()),e.pointerType!==`mouse`&&(C.inside=!1),Z()},xe=()=>{C.inside=!1,C.down=!1,C.grabbed&&(he(),ne()),Z()},Se=e=>{e.preventDefault(),Q()},Ce=()=>{ee=document.visibilityState!==`hidden`,Z()},we=()=>{U=!1,Z()},Te=new ResizeObserver(we),Ee=new IntersectionObserver(e=>{W=e.some(e=>e.isIntersecting),Z()});return window.addEventListener(`pointermove`,ge,{passive:!0}),window.addEventListener(`pointerdown`,_e,{passive:!0}),window.addEventListener(`pointerup`,be,{passive:!0}),window.addEventListener(`pointercancel`,xe,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,xe),document.addEventListener(`visibilitychange`,Ce),a.addEventListener(`webglcontextlost`,Se),a.addEventListener(`webglcontextrestored`,r),Te.observe(i),Ee.observe(i),document.fonts?.ready.then(()=>{P=``,we()}),Y(),Z(),{refresh(){we()},dispose(){H=!0,cancelAnimationFrame(B),ve(),Te.disconnect(),Ee.disconnect(),window.removeEventListener(`pointermove`,ge),window.removeEventListener(`pointerdown`,_e),window.removeEventListener(`pointerup`,be),window.removeEventListener(`pointercancel`,xe),document.documentElement.removeEventListener(`pointerleave`,xe),document.removeEventListener(`visibilitychange`,Ce),a.removeEventListener(`webglcontextlost`,Se),a.removeEventListener(`webglcontextrestored`,r),i.removeAttribute(`data-grabbing`),!c.isContextLost()&&(c.deleteProgram(l),c.deleteTexture(h),c.deleteVertexArray(m))}}}function mi(e,t){let n=null,r=()=>{n?.dispose(),n=pi(e,t,!1,r),n||e.onLive(!1)};return n=pi(e,t,!0,r),n?{refresh:()=>n?.refresh(),dispose:()=>n?.dispose()}:null}var hi=/\S+/g,gi=`http://www.w3.org/2000/svg`,_i=e=>`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`,vi=e=>e.letterSpacing===`normal`?`0px`:e.letterSpacing;function yi(e,t,n,r,i){let a=t.parentElement,o=t.data;if(!a||!o.trim())return;let s=getComputedStyle(a);e.font=_i(s),e.letterSpacing=vi(s),e.fillStyle=r??s.color,e.textAlign=`left`,e.textBaseline=`alphabetic`;let c=e.measureText(`Hg`),l=c.fontBoundingBoxAscent,u=l+c.fontBoundingBoxDescent;for(let r of o.matchAll(hi)){i.setStart(t,r.index),i.setEnd(t,r.index+r[0].length);let a=i.getBoundingClientRect();if(!a.width)continue;let o=a.top-n.top+(a.height-u)/2+l;e.fillText(r[0],a.left-n.left,o)}}function bi(e,t,n){let r=t.getBoundingClientRect(),i=t.viewBox.baseVal;if(!r.width||!i.width)return;let a=getComputedStyle(t),o=e=>e===`currentcolor`||e===`currentColor`?a.color:e,s=o(a.stroke),c=o(a.fill);e.save(),e.translate(r.left-n.left,r.top-n.top),e.scale(r.width/i.width,r.height/i.height),e.translate(-i.x,-i.y),e.lineWidth=Number.parseFloat(a.strokeWidth)||1,e.lineCap=a.strokeLinecap===`round`?`round`:a.strokeLinecap===`square`?`square`:`butt`,e.lineJoin=a.strokeLinejoin===`round`?`round`:a.strokeLinejoin===`bevel`?`bevel`:`miter`,e.strokeStyle=s,e.fillStyle=c;for(let n of t.querySelectorAll(`path`)){if(n.namespaceURI!==gi)continue;let t=new Path2D(n.getAttribute(`d`)??``);c!==`none`&&e.fill(t),s!==`none`&&e.stroke(t)}e.restore()}function xi(e,t,n,r){let i=document.createRange(),a=document.createTreeWalker(t,NodeFilter.SHOW_TEXT);for(let t=a.nextNode();t;t=a.nextNode())t instanceof Text&&yi(e,t,n,r,i);for(let r of t.querySelectorAll(`svg`))bi(e,r,n)}function Si(e,t){let{lines:n,center:r,size:i}=t;e.font=`${t.weight} ${i}px ${t.family}`,e.letterSpacing=`${t.letterSpacing*i}px`,e.fillStyle=t.color,e.textAlign=`center`,e.textBaseline=`alphabetic`;let a=e.measureText(n.join(` `)),o=a.actualBoundingBoxAscent||i*.72,s=a.actualBoundingBoxDescent||i*.2,c=i*1.02,l=c*(n.length-1)+o+s,u=r.y-l/2+o;for(let t of n)e.fillText(t,r.x,u),u+=c}function Ci(e,t,n,r){e.font=`${t.weight} 100px ${t.family}`,e.letterSpacing=`${t.letterSpacing*100}px`;let i=Math.max(...t.lines.map(t=>e.measureText(t).width),1);return Math.min(n*100/i,r/(t.lines.length*1.02))}function wi(e,t,n,r){let i=e.getTransform().a||1,a=document.createElement(`canvas`);a.width=Math.ceil(n*i),a.height=Math.ceil(n*i);let o=a.getContext(`2d`);if(!o)return;let s=n*i,c=s/2;o.fillStyle=r,o.beginPath(),o.roundRect(c-.42*s,.26*s,.84*s,.62*s,.2*s),o.roundRect(c-.5*s,.46*s,.1*s,.24*s,.04*s),o.roundRect(c+.4*s,.46*s,.1*s,.24*s,.04*s),o.roundRect(c-.03*s,.1*s,.06*s,.18*s,.03*s),o.moveTo(c+.07*s,.1*s),o.arc(c,.1*s,.07*s,0,Math.PI*2),o.fill(),o.globalCompositeOperation=`destination-out`,o.beginPath(),o.moveTo(c-.095*s,.5*s),o.arc(c-.18*s,.5*s,.085*s,0,Math.PI*2),o.moveTo(c+.265*s,.5*s),o.arc(c+.18*s,.5*s,.085*s,0,Math.PI*2),o.fill(),o.beginPath(),o.roundRect(c-.17*s,.7*s,.34*s,.065*s,.0325*s),o.fill(),e.drawImage(a,t.x-n/2,t.y-n*.52,n,n)}var Ti=`$0`,Ei=`openbot`,Di=[`arrowup`,`arrowup`,`arrowdown`,`arrowdown`,`arrowleft`,`arrowright`,`arrowleft`,`arrowright`,`b`,`a`],Oi=[`lens`,`diamond`,`prism`,`torus`,`blob`,`pill`],ki=`--openbot-logo-production`,Ai=`#ffffff`,ji=30,Mi=4,Ni=1500,Pi=3600,Fi=2600,Ii=7e3,Li=13,Ri=4500,zi=1.05,Bi=1.56,Vi=.96,Hi=-.055,Ui=`a, button, input, select, textarea, [role='button']`,Wi=8,Gi={left:0,top:0,right:1/0,bottom:1/0},Ki=e=>e instanceof Element&&!!e.closest(Ui),qi=e=>e instanceof HTMLElement&&(e.isContentEditable||/^(input|textarea|select)$/i.test(e.tagName));function Ji(e,t){let{section:n,amount:r,layer:i}=e,a=getComputedStyle(n).getPropertyValue(ki).trim()||Ai,o={party:!1,smallPrint:!1,robot:!1,forever:!1,interaction:`follow`},s=new Set,c,l={lastX:NaN,dir:0,travel:0,flips:[]},u=[],d=``,f=!1,p=Number.parseFloat(getComputedStyle(r).fontSize)||230,m={x:0,y:0},h=Gi,g=0,_=()=>o.forever?`forever`:o.robot?`robot`:o.smallPrint?`print`:`amount`,v=mi({container:i,canvas:e.canvas,handle:e.handle,paint:(a,o)=>{let s=t(),c=n.getBoundingClientRect();for(let t of e.copy)xi(a,t,c);let l=r.getBoundingClientRect(),u=getComputedStyle(r),d=getComputedStyle(i).color;p=Number.parseFloat(u.fontSize)||p,m={x:l.left-c.left+l.width/2,y:l.top-c.top+l.height/2},h={...Gi,bottom:e.actions.getBoundingClientRect().top-c.top-Wi};let f=_();if(f===`amount`){xi(a,r,c,d);return}if(f===`robot`){wi(a,m,p*zi,d);return}let g={family:u.fontFamily,weight:u.fontWeight,letterSpacing:Hi},v=f===`print`?[s.smallPrint]:[Ti,s.forever],y=f===`print`?Li:Ci(a,{...g,lines:v},o.width*.84,p*Vi);Si(a,{...g,lines:v,center:m,size:y,color:d})},onLive:e=>{e?n.dataset.glass=`on`:delete n.dataset.glass}},()=>{let e=t();return{scene:[_(),g,e.smallPrint,e.forever].join(`|`),home:m,area:h,shape:o.forever?`diamond`:`lens`,cycle:Oi,size:p*(o.forever?Bi:1),refraction:o.forever?2:1,color:o.party?a:Ai,tint:o.party?.7:0,wobble:o.party?1:.5,interaction:o.interaction}});if(!v)return()=>{};let y=(e,t)=>{let n=setTimeout(()=>{s.delete(n),t()},e);return s.add(n),n},b=e=>{Object.assign(o,e),v.refresh()},x=()=>b({party:!1}),S=()=>{o.party||(b({party:!0}),y(Pi,x))},C=e=>{if(Number.isNaN(l.lastX)){l.lastX=e;return}let t=e-l.lastX;l.lastX=e;let n=Math.sign(t);if(n){if(n===l.dir)l.travel+=Math.abs(t);else{if(l.travel>ji){let e=performance.now();l.flips=[...l.flips.filter(t=>e-t<Ni),e],l.flips.length>=Mi&&(l.flips=[],S())}l.dir=n,l.travel=Math.abs(t)}}},w=()=>{c!==void 0&&(clearTimeout(c),s.delete(c),c=void 0)},T=e=>{w(),c=y(Fi,()=>{b({smallPrint:!0}),y(Ii,()=>b({smallPrint:!1}))}),C(e.clientX)},E=()=>{w(),l={lastX:NaN,dir:0,travel:0,flips:[]}},D=e=>{if(Ki(e.target))return;let t=o.interaction===`drag`?`follow`:`drag`;i.dataset.interaction=t,b({interaction:t})},O=e=>{if(!f||e.metaKey||e.ctrlKey||e.altKey||qi(e.target))return;let t=e.key.toLowerCase();u=[...u,t].slice(-Di.length),!o.forever&&Di.every((e,t)=>u[t]===e)&&b({forever:!0}),t.length===1&&(d=(d+t).slice(-7),!(d!==Ei||o.robot)&&(b({robot:!0}),y(Ri,()=>b({robot:!1}))))},k=()=>{g+=1,v.refresh()},A=new ResizeObserver(k),j=new MutationObserver(k),M=new IntersectionObserver(e=>{f=e.some(e=>e.isIntersecting)});A.observe(n),A.observe(r);for(let t of e.copy)j.observe(t,{childList:!0,characterData:!0,subtree:!0});return M.observe(n),n.addEventListener(`pointermove`,T,{passive:!0}),n.addEventListener(`pointerleave`,E),n.addEventListener(`dblclick`,D),n.addEventListener(`animationend`,k),document.addEventListener(`keydown`,O),document.fonts?.ready.then(k),i.dataset.interaction=o.interaction,()=>{for(let e of s)clearTimeout(e);s.clear(),A.disconnect(),j.disconnect(),M.disconnect(),n.removeEventListener(`pointermove`,T),n.removeEventListener(`pointerleave`,E),n.removeEventListener(`dblclick`,D),n.removeEventListener(`animationend`,k),document.removeEventListener(`keydown`,O),delete n.dataset.glass,delete i.dataset.interaction,v.dispose()}}var Yi=S(`<section class=landing-pricing aria-labelledby=pricing-title><div class=landing-pricing-inner><h2 id=pricing-title class=landing-pricing-eyebrow></h2><div class=landing-pricing-stage><p class=landing-pricing-amount data-amount=$0>$0</p></div><ul class=landing-pricing-facts></ul><div class=landing-pricing-actions><!$><!/><!$><!/></div></div><div class=landing-pricing-glass aria-hidden=true><canvas class=landing-pricing-glass-canvas></canvas><div class=landing-pricing-glass-handle>`),Xi=S(`<li><!$><!/><!$><!/>`);function Zi(){let e,t,n,r,i,o,s,l,d=L(()=>e),m=()=>d()?`true`:`false`,h=ze(),g=F(),_=()=>h().pricing;f(d,a=>{if(a&&e&&t&&n&&r&&i&&o&&s)return Ji({section:e,copy:[t,n],amount:r,actions:i,layer:o,canvas:s,handle:l},()=>_().eggs)});var v=y(Yi),x=v.firstChild,S=x.firstChild,C=S.nextSibling,w=C.firstChild,T=C.nextSibling,D=T.nextSibling,O=D.firstChild,[A,j]=E(O.nextSibling),M=A.nextSibling,[P,I]=E(M.nextSibling),R=x.nextSibling,B=R.firstChild,H=B.nextSibling,U=e;typeof U==`function`||Array.isArray(U)?N(()=>U,v):e=v;var W=t;typeof W==`function`||Array.isArray(W)?N(()=>W,S):t=S,b(S,u(()=>_().title));var ee=r;typeof ee==`function`||Array.isArray(ee)?N(()=>ee,w):r=w;var G=n;typeof G==`function`||Array.isArray(G)?N(()=>G,T):n=T,b(T,p(c,{get each(){return _().facts},children:e=>(()=>{var t=y(Xi),n=t.firstChild,[r,i]=E(n.nextSibling),a=r.nextSibling,[o,s]=E(a.nextSibling);return b(t,p(z,{name:`check`,class:`landing-pricing-fact-icon`}),r,i),b(t,e,o,s),t})()}));var K=i;typeof K==`function`||Array.isArray(K)?N(()=>K,D):i=D,b(D,p(V,{to:`/download`,variant:`primary`,size:`md`,icon:`download`,get children(){return _().download}}),A,j),b(D,p(V,{get to(){return g(`/pricing`)},variant:`secondary`,size:`md`,icon:`arrow-right`,get children(){return _().license}}),P,I);var q=o;typeof q==`function`||Array.isArray(q)?N(()=>q,R):o=R;var J=s;typeof J==`function`||Array.isArray(J)?N(()=>J,B):s=B;var te=l;return typeof te==`function`||Array.isArray(te)?N(()=>te,H):l=H,k(()=>({e:m(),t:m(),a:m(),o:m(),i:m()}),({e,t,a:n,o:r,i},o)=>{e!==o?.e&&a(S,`data-revealed`,e),t!==o?.t&&a(w,`data-revealed`,t),n!==o?.a&&a(T,`data-revealed`,n),r!==o?.o&&a(D,`data-revealed`,r),i!==o?.i&&a(R,`data-revealed`,i)}),v}var Qi=S(`<section id=teams class="landing-section landing-teams"aria-labelledby=teams-title><div class="landing-section-inner landing-teams-layout"><header class="landing-section-heading landing-teams-aside"><h2 id=teams-title class=landing-teams-title></h2><p class=landing-teams-statement></p><p class=landing-teams-description></p><div class=landing-teams-actions><!$><!/><!$><!/></div><ol class=landing-teams-progress aria-hidden=true></ol></header><ol class=landing-teams-stack>`),$i=S(`<li class=landing-teams-progress-item><span class=landing-teams-progress-number></span><!$><!/>`),ea=S(`<li class=landing-teams-card><span class=landing-teams-card-top><span class=landing-download-status></span><span class=landing-teams-card-number aria-hidden=true><!$><!/> / <!$><!/></span></span><!$><!/><div class=landing-teams-card-copy><h3 class=landing-teams-card-title></h3><p class=landing-teams-card-description>`),ta={servers:`cloud`,environments:`users`,integrations:`puzzle`,support:`heart`},na=e=>String(e).padStart(2,`0`);function ra(){let[e,t]=s(0),n=ze(),r=F(),i=()=>n().teams,o;_(()=>{let e=0,n=()=>{if(e=0,!o)return;let n=Array.from(o.querySelectorAll(`:scope > li`)),r=getComputedStyle(o),i=Number.parseFloat(r.getPropertyValue(`--landing-teams-step`)),a=Number.parseFloat(r.rowGap),s=0;n.forEach((e,t)=>{let r=n[t+1],o=e.getBoundingClientRect(),c=r?r.getBoundingClientRect().top-o.top:0,l=r?Math.min(1,Math.max(0,1-(c-i)/(o.height+a-i))):0;e.style.setProperty(`--landing-teams-covered`,l.toFixed(3)),l>.5&&(s=t+1)}),t(s)},r=()=>{e||=requestAnimationFrame(n)};return window.addEventListener(`scroll`,r,{passive:!0}),window.addEventListener(`resize`,r),n(),()=>{window.removeEventListener(`scroll`,r),window.removeEventListener(`resize`,r),cancelAnimationFrame(e)}});var l=y(Qi),f=l.firstChild.firstChild,m=f.firstChild,h=m.nextSibling,g=h.nextSibling,v=g.nextSibling,x=v.firstChild,[S,C]=E(x.nextSibling),w=S.nextSibling,[T,D]=E(w.nextSibling),O=v.nextSibling,A=f.nextSibling;b(m,u(()=>i().title)),b(h,u(()=>i().statement)),b(g,u(()=>i().description)),b(v,p(V,{get to(){return r(`/contact`)},variant:`primary`,size:`lg`,icon:`contact`,get children(){return i().contact}}),S,C),b(v,p(V,{get to(){return r(H)},variant:`secondary`,size:`lg`,icon:`arrow-right`,get children(){return i().learn}}),T,D),b(O,p(c,{each:Z,children:(t,n)=>(()=>{var r=y($i),o=r.firstChild,s=o.nextSibling,[c,l]=E(s.nextSibling);return a(r,`data-offer`,t),b(o,u(()=>na(n()+1))),b(r,u(()=>i().offers[t].label),c,l),k(()=>e()===n()?``:void 0,e=>{a(r,`data-active`,e)}),r})()}));var j=o;return typeof j==`function`||Array.isArray(j)?N(()=>j,A):o=A,b(A,p(c,{each:Z,children:(e,t)=>(()=>{var n=y(ea),r=n.firstChild,o=r.firstChild,s=o.nextSibling,c=s.firstChild,[l,f]=E(c.nextSibling),m=l.nextSibling.nextSibling,[h,g]=E(m.nextSibling),_=r.nextSibling,[v,x]=E(_.nextSibling),S=v.nextSibling.firstChild,C=S.nextSibling;return a(n,`data-offer`,e),b(o,u(()=>i().offers[e].label)),b(s,u(()=>na(t()+1)),l,f),b(s,u(()=>na(Z.length)),h,g),b(n,p(z,{get name(){return ta[e]},class:`landing-teams-card-icon`}),v,x),b(S,u(()=>i().offers[e].title)),b(C,u(()=>i().offers[e].description)),k(()=>t(),e=>{d(n,`--landing-teams-card`,e)}),n})()})),l}var ia=S(`<span class=landing-provider><!$><!/><!$><!/>`),aa=S(`<span class=landing-provider-item><!$><!/><!$><!/>`),oa=S(`<div class=landing-page><!$><!/><main><section class=landing-hero aria-labelledby=landing-title><!$><!/><div class=landing-hero-copy><p class="landing-availability landing-hero-line"style=--landing-hero-line:0><span class=landing-availability-new></span><span class=landing-availability-copy></span><span class=landing-availability-platform><!$><!/>macOS</span><span class=landing-availability-separator aria-hidden=true>·</span><span class=landing-availability-platform><!$><!/>Windows</span><span class=landing-availability-separator aria-hidden=true>·</span><span class=landing-availability-platform><!$><!/>Linux</span><span class=landing-availability-divider aria-hidden=true></span><span class=landing-availability-platform><!$><!/>iOS</span><span class=landing-availability-separator aria-hidden=true>·</span><span class=landing-availability-platform><!$><!/>Android</span></p><h1 id=landing-title class="landing-title landing-hero-line"style=--landing-hero-line:1><!$><!/><span class=landing-title-brand dir=ltr><!$><!/>OpenBot</span><!$><!/></h1><p class="landing-description landing-hero-line"style=--landing-hero-line:2></p><div class="landing-actions landing-hero-line"style=--landing-hero-line:3><!$><!/><!$><!/></div></div><!$><!/></section><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/></main><!$><!/><!$><!/>`),sa=S(`<span>`);function ca(){let e=()=>{},t=new Promise(t=>{e=t});return{open:e,opened:t}}function la(e){return p(Re,{get text(){return e.text},get children(){return p(fa,{})}})}function ua(e){let t=()=>typeof e.part==`string`?void 0:e.part,n=()=>typeof e.part==`string`?e.part:void 0;return p(l,{get when(){return t()},get fallback(){return n()},children:e=>p(da,{get part(){return e()}})})}function da(e){let t=()=>(()=>{var t=y(ia),n=t.firstChild,[r,i]=E(n.nextSibling),a=r.nextSibling,[o,s]=E(a.nextSibling);return b(t,p(q,{get provider(){return e.part.provider},class:`landing-provider-logo`}),r,i),b(t,u(()=>e.part.name),o,s),t})();return m(()=>m(()=>!!e.part.suffix)()?(()=>{var n=y(aa),r=n.firstChild,[i,a]=E(r.nextSibling),o=i.nextSibling,[s,c]=E(o.nextSibling);return b(n,u(()=>t()),i,a),b(n,u(()=>e.part.suffix),s,c),n})():t())}function fa(){let e=ze(),t=F(),n=()=>e().hero,r=ca(),i=ca(),a,o,s;_(()=>ce.start(document,window.location.hostname));var d=y(oa),f=d.firstChild,[m,h]=E(f.nextSibling),g=m.nextSibling,v=g.firstChild,x=v.firstChild,[S,C]=E(x.nextSibling),w=S.nextSibling,T=w.firstChild,D=T.firstChild,O=D.nextSibling,k=O.nextSibling,A=k.firstChild,[j,M]=E(A.nextSibling),P=k.nextSibling.nextSibling,L=P.firstChild,[R,z]=E(L.nextSibling),B=P.nextSibling.nextSibling,H=B.firstChild,[W,ee]=E(H.nextSibling),q=B.nextSibling.nextSibling,J=q.firstChild,[te,Y]=E(J.nextSibling),ne=q.nextSibling.nextSibling,re=ne.firstChild,[ie,ae]=E(re.nextSibling),X=T.nextSibling,oe=X.firstChild,[se,le]=E(oe.nextSibling),ue=se.nextSibling,de=ue.firstChild,[fe,Z]=E(de.nextSibling),Q=ue.nextSibling,[pe,me]=E(Q.nextSibling),he=X.nextSibling,ge=he.nextSibling,_e=ge.firstChild,[ve,ye]=E(_e.nextSibling),be=ve.nextSibling,[xe,Se]=E(be.nextSibling),Ce=w.nextSibling,[we,Te]=E(Ce.nextSibling),Ee=v.nextSibling,[De,Oe]=E(Ee.nextSibling),ke=De.nextSibling,[Ae,je]=E(ke.nextSibling),Me=Ae.nextSibling,[Ne,Pe]=E(Me.nextSibling),Fe=Ne.nextSibling,[Ie,Re]=E(Fe.nextSibling),Ve=Ie.nextSibling,[He,We]=E(Ve.nextSibling),Ge=He.nextSibling,[Ke,qe]=E(Ge.nextSibling),Je=Ke.nextSibling,[Ye,Xe]=E(Je.nextSibling),Ze=g.nextSibling,[Qe,$e]=E(Ze.nextSibling),et=Qe.nextSibling,[tt,nt]=E(et.nextSibling);b(d,p(U,{page:`landing`,downloadRef:e=>{s=e}}),m,h),b(v,p(Sr,{surface:()=>o,source:()=>s,avoid:()=>a?[...a.children]:[],beamPosition:.78,color:`#a46cf5`,get start(){return r.opened},get onImpact(){return i.open}}),S,C);var rt=a;return typeof rt==`function`||Array.isArray(rt)?N(()=>rt,w):a=w,b(D,u(()=>n().new)),b(O,u(()=>n().availableOn)),b(k,p(K,{platform:`macos`}),j,M),b(P,p(K,{platform:`windows`}),R,z),b(B,p(K,{platform:`linux`,solid:!0}),W,ee),b(q,p(K,{platform:`ios`}),te,Y),b(ne,p(K,{platform:`android`}),ie,ae),b(X,p(l,{get when(){return n().title.before},children:e=>[(()=>{var t=y(sa);return b(t,u(()=>e())),t})(),` `]}),se,le),b(ue,p(G,{variant:`production`,animation:`blink`,interactive:!0,class:`landing-hero-logo`}),fe,Z),b(X,p(l,{get when(){return n().title.after},children:e=>[` `,(()=>{var t=y(sa);return b(t,u(()=>e())),t})()]}),pe,me),b(he,p(c,{get each(){return n().description},children:e=>p(ua,{part:e})})),b(ge,p(Be,{}),ve,ye),b(ge,p(V,{get to(){return t(`/contact`)},variant:`secondary`,size:`lg`,icon:`contact`,class:`landing-button-glass`,get children(){return n().contact}}),xe,Se),b(v,p(Nn,{ref:e=>o=e,get onReady(){return r.open},get revealAfter(){return i.opened}}),we,Te),b(g,p(ut,{}),De,Oe),b(g,p(wn,{}),Ae,je),b(g,p(Zi,{}),Ne,Pe),b(g,p(ra,{}),Ie,Re),b(g,p(At,{}),He,We),b(g,p(Ct,{}),Ke,qe),b(g,p(Le,{}),Ye,Xe),b(d,p(I,{}),Qe,$e),b(d,p(Ue,{}),tt,nt),d}var pa=S(`<span class=referral-pair-initial>`),ma=S(`<span class=referral-pair aria-hidden=true><!$><!/><span class=referral-pair-logo>`),ha=S(`<strong>`),ga=S(`<span class=referral-offer-big>`),_a=S(`<span class=referral-offer-number>`),va=S(`<span class=referral-offer-off>`),ya=S(`<svg class=referral-sparkle viewBox="0 0 24 24"aria-hidden=true><path d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z">`),ba=S(`<button type=button class=referral-card-copy><!$><!/><span aria-live=polite>`),xa=S(`<div class=referral-card-stage><!$><!/><div class=referral-card data-tilting=false><div class=referral-card-foil aria-hidden=true></div><div class=referral-card-lines aria-hidden=true></div><div class=referral-card-glare aria-hidden=true></div><div class=referral-card-top><span class=referral-card-brand><!$><!/>OpenBot</span><!$><!/></div><p class=referral-card-value><span class=referral-card-number></span><span class=referral-card-off></span></p><div class=referral-card-bottom><div class=referral-card-code><span></span><code></code></div><!$><!/>`),Sa=S(`<span class=referral-card-from>`),Ca=S(`<span class=referral-card-from data-inviter=true><span class=referral-pair aria-hidden=true></span><!$><!/>`),wa=S(`<ul class=referral-facts><li><!$><!/><!$><!/></li><li><!$><!/><!$><!/>`),Ta=S(`<p class=referral-price-value><s></s><strong></strong><span>`),Ea=S(`<fieldset class=referral-interval><legend class=landing-visually-hidden></legend><!$><!/>`),Da=S(`<button type=button class=referral-interval-option><!$><!/><!$><!/>`),Oa=S(`<span class=referral-interval-chip>`),ka=S(`<div class="landing-page referral-page"><!$><!/><main><section class=referral-hero aria-labelledby=referral-title><div class=landing-hero-grid aria-hidden=true></div><div class=referral-aura aria-hidden=true></div><div class=referral-hero-copy><p class=referral-from><!$><!/><span></span></p><h1 id=referral-title class=referral-offer-title><!$><!/><span class=referral-offer-sub></span></h1><p class=referral-lead></p><div class=referral-actions><!$><!/><!$><!/></div></div><div class=referral-hero-card><!$><!/><!$><!/></div></section><section class=referral-prices aria-labelledby=referral-prices-title><div class=referral-prices-head><div><h2 id=referral-prices-title></h2><p></p></div><!$><!/></div><div class=referral-groups></div><p class=referral-prices-note></p><div class=referral-prices-cta></div></section></main><!$><!/><!$><!/>`),Aa=S(`<article class=referral-group><header class=referral-group-head><span class=referral-group-icon></span><div><h3></h3><p></p></div></header><ul class=referral-price-list>`),ja=S(`<li class=referral-price-row><div><p class=referral-price-name></p><p class=referral-price-detail></p></div><!$><!/>`),Ma=[`month`,`year`],Na=[{x:`-4%`,y:`8%`,size:`22px`,delay:`0s`},{x:`96%`,y:`-6%`,size:`16px`,delay:`1.1s`},{x:`102%`,y:`58%`,size:`26px`,delay:`2.3s`},{x:`-3%`,y:`97%`,size:`14px`,delay:`0.6s`},{x:`54%`,y:`-10%`,size:`12px`,delay:`1.7s`}],Pa=1600,Fa=[`--referral-card-mx`,`--referral-card-my`,`--referral-card-rx`,`--referral-card-ry`];function Ia(e,t){let n=We(e,t);return{money:e=>Ge(n,e,`eur`),percent:e=>n.percent(e/100)}}function La(e){return Math.round(e*10/100)}function Ra(e){return(Array.from(e)[0]??``).toLocaleUpperCase()}function za(e,t){return oe(e,t).join(``)}function Ba(e,t,n){let r=(e,t)=>Ce({tier:e,interval:t,bundle:!1},`eur`);return[{id:`server`,icon:`cloud`,title:e.server.title,body:e.server.body,rows:t.plans.filter(e=>!e.soldOut).map(t=>({id:t.id,name:e.server.plans[t.id].name,detail:()=>`${e.server.plans[t.id].members} · ${za(e.server.storage,{size:`${t.diskGb}`})}`,price:e=>t.prices.eur[e]}))},{id:`license`,icon:`key`,title:e.license.title,body:e.license.body,rows:[{id:`license-starter`,name:e.license.starter,detail:()=>e.license.starterDetail,price:e=>r(`starter`,e).base},{id:`license-team`,name:e.license.team,detail:t=>za(e.license.teamDetail,{price:n.money(r(`team`,t).extraUser)}),price:e=>r(`team`,e).base}]}]}function Va(e){var t=y(pa);return b(t,u(()=>Ra(e.name))),t}function Ha(e){var t=y(ma),n=t.firstChild,[r,i]=E(n.nextSibling),o=r.nextSibling;return b(t,p(l,{get when(){return e.name},children:e=>p(Va,{get name(){return e()}})}),r,i),b(o,p(G,{variant:`production`,animation:`blink`})),k(()=>`${e.name===null}`,e=>{a(o,`data-alone`,e)}),t}function Ua(e){return p(l,{get when(){return e.name},get fallback(){return e.text.invited},children:t=>p(c,{get each(){return oe(e.text.invitedBy,{name:{name:t()}})},children:e=>typeof e!=`string`&&e?(()=>{var t=y(ha);return b(t,u(()=>(typeof e==`string`?void 0:e).name)),t})():`${e}`})})}function Wa(e){let t=()=>oe(e.text.offer,{percent:{percent:e.format.percent(10)}});var n=y(ga);return b(n,p(c,{get each(){return t()},children:e=>typeof e!=`string`&&e?(()=>{var t=y(_a);return b(t,u(()=>(typeof e==`string`?void 0:e).percent)),t})():(()=>{var t=y(va);return b(t,u(()=>`${e}`.trim())),t})()})),n}function Ga(){return p(c,{each:Na,children:e=>(()=>{var t=y(ya);return k(()=>({e:e.x,t:e.y,a:e.size,o:e.delay}),({e,t:n,a:r,o:i},a)=>{e!==a?.e&&d(t,`--referral-sparkle-x`,e),n!==a?.t&&d(t,`--referral-sparkle-y`,n),r!==a?.a&&d(t,`--referral-sparkle-size`,r),i!==a?.o&&d(t,`--referral-sparkle-delay`,i)}),t})()})}function Ka(e){let[t,n]=s(!1),r;O(()=>clearTimeout(r));let i=async()=>{try{await navigator.clipboard.writeText(e.code)}catch{return}n(!0),clearTimeout(r),r=setTimeout(()=>n(!1),Pa)};var o=y(ba),c=o.firstChild,[d,f]=E(c.nextSibling),h=d.nextSibling;return o._$$click=i,b(o,u((()=>{var e=m(()=>!!t());return()=>e()?p(z,{name:`check`}):p(z,{name:`copy`})})()),d,f),b(h,p(l,{get when(){return t()},get fallback(){return e.text.copy},get children(){return e.text.copied}})),k(()=>`${t()}`,e=>{a(o,`data-copied`,e)}),M(),o}function qa(e){let t,n=e=>{if(!t||e.pointerType!==`mouse`)return;let n=t.getBoundingClientRect(),r=Math.min(1,Math.max(0,(e.clientX-n.left)/n.width)),i=Math.min(1,Math.max(0,(e.clientY-n.top)/n.height));t.dataset.tilting=`true`,t.style.setProperty(`--referral-card-mx`,`${r*100}%`),t.style.setProperty(`--referral-card-my`,`${i*100}%`),t.style.setProperty(`--referral-card-rx`,`${(.5-i)*14}deg`),t.style.setProperty(`--referral-card-ry`,`${(r-.5)*18}deg`)},r=()=>{if(t){t.dataset.tilting=`false`;for(let e of Fa)t.style.removeProperty(e)}};var i=y(xa),a=i.firstChild,[o,s]=E(a.nextSibling),c=o.nextSibling,d=c.firstChild.nextSibling.nextSibling.nextSibling,f=d.firstChild,m=f.firstChild,[h,g]=E(m.nextSibling),_=f.nextSibling,[v,x]=E(_.nextSibling),S=d.nextSibling,C=S.firstChild,w=C.nextSibling,T=S.nextSibling,D=T.firstChild,O=D.firstChild,k=O.nextSibling,A=D.nextSibling,[j,P]=E(A.nextSibling);i.addEventListener(`pointerleave`,r),i._$$pointermove=n,b(i,p(Ga,{}),o,s);var F=t;return typeof F==`function`||Array.isArray(F)?N(()=>F,c):t=c,b(f,p(G,{variant:`production`,animation:`blink`}),h,g),b(d,p(l,{get when(){return e.invite.inviterName},get fallback(){var t=y(Sa);return b(t,u(()=>e.text.card.invite)),t},children:t=>(()=>{var n=y(Ca),r=n.firstChild,i=r.nextSibling,[a,o]=E(i.nextSibling);return b(r,p(Va,{get name(){return t()}})),b(n,u(()=>za(e.text.card.from,{name:t()})),a,o),n})()}),v,x),b(C,u(()=>e.format.percent(10))),b(w,u(()=>e.text.card.offer)),b(O,u(()=>e.text.card.code)),b(k,u(()=>e.invite.code)),b(T,p(Ka,{get code(){return e.invite.code},get text(){return e.text.card}}),j,P),M(),i}function Ja(e){var t=y(wa),n=t.firstChild,r=n.firstChild,[i,a]=E(r.nextSibling),o=i.nextSibling,[s,c]=E(o.nextSibling),l=n.nextSibling,d=l.firstChild,[f,m]=E(d.nextSibling),h=f.nextSibling,[g,_]=E(h.nextSibling);return b(n,p(z,{name:`check`}),i,a),b(n,u(()=>e.text.keep),s,c),b(l,p(z,{name:`check`}),f,m),b(l,u(()=>e.text.desktop),g,_),t}function Ya(e){let t=()=>La(e.full),n=()=>e.interval===`month`?e.text.firstMonth:e.text.firstYear;var r=y(Ta),i=r.firstChild,a=i.nextSibling,o=a.nextSibling;return b(i,u(()=>e.format.money(e.full))),b(a,u(()=>e.format.money(e.full-t()))),b(o,u(()=>za(n(),{amount:e.format.money(t())}))),r}function Xa(e){let t=t=>t===`month`?e.text.monthly:e.text.yearly;var n=y(Ea),r=n.firstChild,i=r.nextSibling,[o,s]=E(i.nextSibling);return b(r,u(()=>e.text.billing)),b(n,p(c,{each:Ma,children:n=>(()=>{var r=y(Da),i=r.firstChild,[o,s]=E(i.nextSibling),c=o.nextSibling,[l,d]=E(c.nextSibling);return r._$$click=()=>e.onChange(n),b(r,u(()=>t(n)),o,s),b(r,u((()=>{var t=m(()=>n===`year`&&e.yearlyPercent>0);return()=>t()?(()=>{var t=y(Oa);return b(t,u(()=>e.format.percent(-e.yearlyPercent))),t})():void 0})()),l,d),k(()=>`${e.value===n}`,e=>{a(r,`aria-pressed`,e)}),M(),r})()}),o,s),n}function Za(e){let[t,n]=s(`month`),r=F(),i=()=>Ia(e.locale,e.lang),o=()=>Ba(e.text,e.offer,i()),d=()=>Math.min(Ke(e.offer.plans,`eur`),20),f=()=>i().percent(10);_(()=>ce.start(document,window.location.hostname));var m=y(ka),h=m.firstChild,[g,v]=E(h.nextSibling),x=g.nextSibling,S=x.firstChild,C=S.firstChild.nextSibling.nextSibling,w=C.firstChild,T=w.firstChild,[D,O]=E(T.nextSibling),A=D.nextSibling,j=w.nextSibling,M=j.firstChild,[N,P]=E(M.nextSibling),L=N.nextSibling,R=j.nextSibling,B=R.nextSibling,H=B.firstChild,[W,ee]=E(H.nextSibling),G=W.nextSibling,[K,q]=E(G.nextSibling),J=C.nextSibling,te=J.firstChild,[Y,ne]=E(te.nextSibling),re=Y.nextSibling,[ie,ae]=E(re.nextSibling),X=S.nextSibling.firstChild,oe=X.firstChild,se=oe.firstChild,le=se.nextSibling,ue=oe.nextSibling,[de,fe]=E(ue.nextSibling),Z=X.nextSibling,Q=Z.nextSibling,pe=Q.nextSibling,me=x.nextSibling,[he,ge]=E(me.nextSibling),_e=he.nextSibling,[ve,ye]=E(_e.nextSibling);return b(m,p(U,{page:`landing`}),g,v),b(w,p(Ha,{get name(){return e.invite.inviterName}}),D,O),b(A,p(Ua,{get text(){return e.text},get name(){return e.invite.inviterName}})),b(j,p(Wa,{get text(){return e.text},get format(){return i()}}),N,P),b(L,u(()=>e.text.offerDetail)),b(R,u(()=>e.text.lead)),b(B,p(V,{get to(){return r(`/download`)},variant:`primary`,size:`lg`,icon:`download`,get children(){return e.text.download}}),W,ee),b(B,p(V,{to:`/app`,reloadDocument:!0,variant:`secondary`,size:`lg`,icon:`arrow-right`,class:`landing-button-glass`,get children(){return e.text.browser}}),K,q),b(J,p(qa,{get text(){return e.text},get invite(){return e.invite},get format(){return i()}}),Y,ne),b(J,p(Ja,{get text(){return e.text}}),ie,ae),b(se,u(()=>za(e.text.prices.title,{percent:f()}))),b(le,u(()=>e.text.prices.description)),b(X,p(Xa,{get text(){return e.text.prices},get format(){return i()},get yearlyPercent(){return d()},get value(){return t()},onChange:n}),de,fe),b(Z,p(c,{get each(){return o()},children:n=>(()=>{var r=y(Aa),o=r.firstChild,s=o.firstChild,d=s.nextSibling.firstChild,f=d.nextSibling,m=o.nextSibling;return b(s,p(z,{get name(){return n.icon}})),b(d,u(()=>n.title)),b(f,u(()=>n.body)),b(m,p(c,{get each(){return n.rows},children:n=>(()=>{var r=y(ja),a=r.firstChild,o=a.firstChild,s=o.nextSibling,c=a.nextSibling,[d,f]=E(c.nextSibling);return b(o,u(()=>n.name)),b(s,u(()=>n.detail(t()))),b(r,p(l,{get when(){return t()},keyed:!0,children:t=>p(Ya,{get text(){return e.text.prices},get format(){return i()},get full(){return n.price(t)},interval:t})}),d,f),r})()})),k(()=>({e:`referral-group-${n.id}`,t:`referral-group-${n.id}`}),({e,t},n)=>{e!==n?.e&&a(r,`aria-labelledby`,e),t!==n?.t&&a(d,`id`,t)}),r})()})),b(Q,u(()=>e.text.prices.note)),b(pe,p(V,{get to(){return r(`/pricing`)},variant:`secondary`,size:`md`,icon:`arrow-right`,class:`landing-button-glass`,get children(){return e.text.prices.all}})),b(m,p(I,{}),he,ge),b(m,p(Ue,{}),ve,ye),k(()=>e.lang,e=>{a(m,`lang`,e)}),m}C([`click`,`pointermove`]);var Qa=[`/_home/`,`/_home/ar`,`/_home/de`,`/_home/es`,`/_home/fr`,`/_home/he`,`/_home/it`,`/_home/ja`,`/_home/ko`,`/_home/nl`,`/_home/pl`,`/_home/pt`,`/_home/ru`,`/_home/th`,`/_home/tr`,`/_home/zh`];function $a(){let e=Qa.map(e=>W({from:e,shouldThrow:!1,select:e=>e.loaderData})),t=()=>e.map(e=>e()).find(e=>e!==void 0),n=se.useLoaderData();return[p(l,{get when(){return t()},children:e=>p(l,{get when(){return n()},keyed:!0,get fallback(){return p(la,{get text(){return e().text}})},children:t=>p(Za,{get text(){return e().text.referral},get invite(){return t.invite},get offer(){return t.offer},get lang(){return e().lang},get locale(){return e().locale}})})}),p(B,{})]}export{$a as component};