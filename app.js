document.documentElement.classList.add('js');
(function(){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  var fl=document.querySelector('.float'),vis={};
  var fo=new IntersectionObserver(function(es){es.forEach(function(e){vis[e.target.id]=e.isIntersecting});fl.classList.toggle('hide',!!(vis.top||vis.contact))},{threshold:.2});
  ['top','contact'].forEach(function(id){var el=document.getElementById(id);if(el)fo.observe(el)});
})();
(function(){
  var cmp=document.querySelector('.compare');
  if(cmp){var r=cmp.querySelector('.c-range');
    var setp=function(v){v=Math.max(0,Math.min(100,v));r.value=v;cmp.style.setProperty('--pos',v+'%')};
    r.addEventListener('input',function(){setp(parseFloat(r.value))});
    var drag=false,pid=null;
    var at=function(e){var b=cmp.getBoundingClientRect();setp((e.clientX-b.left)/b.width*100)};
    cmp.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button!==0)return;drag=true;pid=e.pointerId;try{cmp.setPointerCapture(pid)}catch(x){}e.preventDefault();at(e)});
    cmp.addEventListener('pointermove',function(e){if(drag){e.preventDefault();at(e)}});
    var end=function(){drag=false};
    cmp.addEventListener('pointerup',end);cmp.addEventListener('pointercancel',end);}
  var seg=document.querySelector('.seg'),ph=document.querySelector('.ba-mob .phone');
  if(seg){seg.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;seg.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-selected',x===b)});ph.dataset.show=b.dataset.v})}
})();
