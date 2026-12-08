document.documentElement.classList.add('js');
(function(){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  var fl=document.querySelector('.tg-float'),vis={};
  var fo=new IntersectionObserver(function(es){es.forEach(function(e){vis[e.target.className.split(' ')[0]]=e.isIntersecting});fl.classList.toggle('hide',!!(vis.hero||vis.final))},{threshold:.25});
  ['.hero','.final'].forEach(function(s){var el=document.querySelector(s);if(el)fo.observe(el)});
})();
