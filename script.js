// Headline gets bolder or lighter as the pointer moves
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  addEventListener('pointermove',e=>{
    document.getElementById('title').style.setProperty('--w',Math.round(300+500*e.clientX/innerWidth));
  });
}
addEventListener('scroll',()=>{
  const d=document.documentElement;
  document.getElementById('bar').style.width=100*scrollY/(d.scrollHeight-innerHeight)+'%';
});
document.getElementById('form').addEventListener('submit',e=>{
  e.preventDefault();
  const f=new FormData(e.target);
  open('https://wa.me/919025646691?text='+encodeURIComponent('Hi, I am '+f.get('name')+'. '+f.get('msg')),'_blank');
});
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(list=>list.forEach(x=>{
    if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}
  }),{threshold:.15});
  document.querySelectorAll('.box,.steps li').forEach((el,i)=>{
    el.classList.add('reveal');el.style.transitionDelay=(i%3)*.12+'s';io.observe(el);
  });
}
const menu=document.getElementById('menu'),links=document.getElementById('links');
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',links.classList.toggle('open')));
links.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded',false);});
document.querySelectorAll('[data-count]').forEach(el=>{
  const end=+el.dataset.count,suf=el.dataset.suffix||'';
  const run=()=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=end+suf;return;}
    const t0=performance.now();
    const tick=t=>{const p=Math.min((t-t0)/1500,1);el.textContent=Math.round(end*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(tick);};
    requestAnimationFrame(tick);
  };
  if('IntersectionObserver' in window){
    const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){run();o.disconnect();}},{threshold:.6});o.observe(el);
  }else el.textContent=end+suf;
});
