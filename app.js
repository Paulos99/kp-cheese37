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
(function(){
  if(!('IntersectionObserver' in window))return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var root=document.documentElement;
  var STEP=75, CAP=6;
  var groups=[];
  function add(g,sel,scope){(scope||g.el).querySelectorAll(sel).forEach(function(el){if(g.items.indexOf(el)<0)g.items.push(el)})}
  var cover=document.querySelector('.cover');
  if(cover){var g={el:cover,items:[],now:true};
    add(g,'.ctop > *');add(g,'.cgrid h1');add(g,'.cgrid .thesis');add(g,'.meta > div');add(g,'.toc > li');
    groups.push(g)}
  document.querySelectorAll('main section, body > section, footer.contact').forEach(function(sec){
    var head={el:sec,items:[]};
    var wrap=sec.querySelector(':scope > .wrap')||sec;
    Array.prototype.forEach.call(wrap.children,function(ch){
      if(ch.matches('article.step'))return;
      if(ch.matches('.priceband'))return;
      if(ch.matches('.days')){add(head,'li',ch);return}
      if(ch.matches('.cmp')){add(head,'.crow',ch);return}
      if(ch.matches('.asteps')){add(head,'li',ch);return}
      head.items.push(ch);
      if(ch.matches('.ashots')){}
    });
    if(head.items.length)groups.push(head);
    sec.querySelectorAll('article.step').forEach(function(st){
      var g={el:st,items:[]};
      Array.prototype.forEach.call(st.children,function(ch){
        if(ch.matches('.scr-grid')){add(g,'.scr',ch);return}
        g.items.push(ch);
        if(ch.matches('.chainbox'))add(g,'.chain > li',ch);
      });
      groups.push(g);
    });
    var pb=sec.querySelector('.priceband');
    if(pb){var gp={el:pb,items:[]};add(gp,'.pb-in > *',pb);groups.push(gp)}
    sec.querySelectorAll(':scope > .wrap > .extra, :scope > .wrap .extra').forEach(function(ex){groups.push({el:ex,items:[ex]})});
  });
  // mark
  groups.forEach(function(g){
    g.items=g.items.filter(function(el){return !g.items.some(function(o){return o!==el&&o.contains(el)})});
    var base=g.items.length?Math.min.apply(null,g.items.map(function(el){return el.getBoundingClientRect().top+scrollY})):0;
    g.items.forEach(function(el,i){
      el.classList.add('rv');
      var k=Math.round((el.getBoundingClientRect().top+scrollY-base)/90);
      el.style.setProperty('--d',Math.min(Math.max(i,k),CAP)*STEP+'ms');
      if(el.matches('.scr,.pair-d,.pair-m,.serp,.st-body,.ba-desk,.ba-mob,.ashots,.compare')||el.querySelector(':scope > .browser, :scope > .phone, :scope figure .browser'))el.classList.add('rv-img');
    });
  });
  root.classList.add('anim');
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting)return;
      var g=e.target.__g;
      show(g);
      io.unobserve(e.target);
    });
  },{rootMargin:'0px 0px -10% 0px',threshold:0.01});
  function show(g){g.done=true;g.items.forEach(function(el){el.classList.add('in')})}
  var tick=false;
  function passed(){tick=false;groups.forEach(function(g){if(!g.done&&!g.now&&g.el.getBoundingClientRect().bottom<0){show(g);io.unobserve(g.el)}})}
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(passed)}},{passive:true});
  groups.forEach(function(g){
    if(g.now){requestAnimationFrame(function(){requestAnimationFrame(function(){g.items.forEach(function(el){el.classList.add('in')})})});return}
    g.el.__g=g;io.observe(g.el);
  });
  // safety: anything left above viewport after fast scroll gets shown by observer anyway
})();
