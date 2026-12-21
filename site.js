/* Info Tech X — shared on every page: cursor, navbar, Services menu, active link */
(function(){
  const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);

  /* cursor */
  const dot=$('.cursor-dot'),ring=$('.cursor-ring');
  if(dot&&ring){
    let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;
    addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.left=mx+'px';dot.style.top=my+'px';});
    (function loop(){rx+=(mx-rx)*0.16;ry+=(my-ry)*0.16;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(loop);})();
    $$('a,button,.service-row,.sol-tab,.insight-card,.ins-card,.ins-win,.pick-card').forEach(el=>{
      el.addEventListener('mouseenter',()=>ring.classList.add('hovering'));
      el.addEventListener('mouseleave',()=>ring.classList.remove('hovering'));
    });
  }

  /* navbar + mobile menu */
  const nav=$('#nav'),toggle=$('#navToggle'),menu=$('#mobileMenu');
  const solid=()=>nav.classList.toggle('solid',scrollY>60);
  addEventListener('scroll',solid,{passive:true});solid();
  toggle.addEventListener('click',()=>{toggle.classList.toggle('open');menu.classList.toggle('open');});
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{toggle.classList.remove('open');menu.classList.remove('open');}));

  /* active link: Services page = Services; Home = follows the section being viewed */
  const links=$$('.nav-links a'),page=document.body.dataset.page;
  const mark=k=>links.forEach(a=>a.classList.toggle('active',a.dataset.key===k));
  if(page==='services')mark('services');
  else if(page==='solutions')mark('solutions');
  else if(page==='approach')mark('approach');
  else if(page==='insights')mark('insights');
  else if(page==='work')mark('work');
  else if(page==='about'||page==='partnerships')mark('about');
  else if(page==='home'){
    const ids=['solutions','insights','contact'];
    const spy=()=>{let c='home';ids.forEach(id=>{const el=document.getElementById(id);if(el&&scrollY>=el.offsetTop-200)c=id;});mark(c);};
    addEventListener('scroll',spy,{passive:true});spy();
  }

  /* Services mega menu */
  const mega=$('#mega'),trig=$('#svcTrigger'),desc=$('#megaDesc'),def=desc.textContent;let t;
  const setDesc=x=>{if(desc.textContent===x)return;desc.style.opacity=0;setTimeout(()=>{desc.textContent=x;desc.style.opacity=1;},160);};
  const open=()=>{clearTimeout(t);nav.classList.add('menu-open');trig.setAttribute('aria-expanded','true');};
  const close=()=>{clearTimeout(t);t=setTimeout(()=>{nav.classList.remove('menu-open');trig.setAttribute('aria-expanded','false');setDesc(def);},150);};
  trig.parentElement.addEventListener('mouseenter',open);
  trig.addEventListener('focus',open);
  mega.addEventListener('mouseenter',open);
  nav.addEventListener('mouseleave',close);
  $$('.nav-links > li:not(.has-mega), .nav-cta, .brand').forEach(el=>el.addEventListener('mouseenter',close));
  nav.addEventListener('focusout',e=>{if(!e.relatedTarget||!nav.contains(e.relatedTarget))close();});
  addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  addEventListener('scroll',()=>{if(nav.classList.contains('menu-open'))close();},{passive:true});
  mega.querySelectorAll('.mega-row').forEach(r=>{
    r.addEventListener('mouseenter',()=>setDesc(r.dataset.desc));
    r.addEventListener('focus',()=>setDesc(r.dataset.desc));
    r.addEventListener('click',()=>nav.classList.remove('menu-open'));
  });
  mega.querySelector('.mega-all').addEventListener('click',()=>nav.classList.remove('menu-open'));
  mega.querySelector('.mega-list').addEventListener('mouseleave',()=>setDesc(def));
})();
