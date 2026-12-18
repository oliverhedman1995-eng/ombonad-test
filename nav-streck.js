/* Menyn: ett streck glider fram under ordet man hovrar eller fokuserar, och vilar under aktuell sida */
(()=>{const css='header.site .nav>ul{position:relative}.v2-pill{display:none!important}header.site .nav>ul a:hover:not([aria-current="page"]){background:none!important}header.site .nav>ul a[aria-current="page"]{background:none!important;color:var(--sage-d,#455B47)!important}'
+'.v2-menu li a[aria-current="page"]::before{display:none!important}.v2-menu li a[aria-current="page"]{justify-content:space-between!important}.v2-menu li a[aria-current="page"] span,.v2-menu li a[aria-current="page"]{text-decoration:underline;text-decoration-color:var(--butter,#F3DE95);text-decoration-thickness:3px;text-underline-offset:7px}'
+'.v2-hbtn .hb-long{display:inline!important}.v2-hbtn .hb-short{display:none!important}@media(max-width:520px){.v2-hbtn{padding:10px 11px!important;font-size:12.5px!important;margin-right:4px!important}header.site .nav{gap:6px}header.site .nav .logo{font-size:16px;gap:6px;flex:none}header.site .nav .logo .gem{width:26px;height:26px}}@media(max-width:420px){header.site .nav .logo .wm{display:none}}';
const sh=document.createElement('style');sh.textContent=css;document.head.appendChild(sh);
const ul=document.querySelector('header.site .nav > ul');if(!ul)return;
const st=document.createElement('style');
st.textContent='.nav-streck{position:absolute;bottom:3px;left:0;height:2px;width:0;background:var(--sage-d,#455B47);border-radius:2px;pointer-events:none;opacity:0;transition:left .35s cubic-bezier(.2,.8,.2,1),width .35s cubic-bezier(.2,.8,.2,1),opacity .2s}.nav-streck.on{opacity:1}@media(prefers-reduced-motion:reduce){.nav-streck{transition:opacity .2s}}';
document.head.appendChild(st);
const bar=document.createElement('i');bar.className='nav-streck';bar.setAttribute('aria-hidden','true');ul.appendChild(bar);
const cur=ul.querySelector('a[aria-current="page"]');
const place=a=>{const c=getComputedStyle(a),pl=parseFloat(c.paddingLeft),pr=parseFloat(c.paddingRight),r=a.getBoundingClientRect(),u=ul.getBoundingClientRect();bar.style.left=(r.left-u.left+pl)+'px';bar.style.width=(r.width-pl-pr)+'px'};
const to=a=>{if(!bar.classList.contains('on'))bar.style.transition='opacity .2s';else bar.style.transition='';place(a);requestAnimationFrame(()=>bar.classList.add('on'))};
const home=()=>{if(cur){bar.style.transition='';place(cur);bar.classList.add('on')}else bar.classList.remove('on')};
ul.querySelectorAll('a').forEach(a=>{a.addEventListener('pointerenter',()=>to(a));a.addEventListener('focus',()=>{if(a.matches(':focus-visible'))to(a)});a.addEventListener('blur',home)});
ul.addEventListener('pointerleave',home);
if(cur){bar.style.transition='none';place(cur);bar.classList.add('on');(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{bar.style.transition='none';place(cur)});addEventListener('resize',()=>{bar.style.transition='none';place(cur)})}
})();
