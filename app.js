document.documentElement.classList.add('js');
(function(){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  var fl=document.querySelector('.float'),vis={};
  var fo=new IntersectionObserver(function(es){es.forEach(function(e){vis[e.target.id]=e.isIntersecting});fl.classList.toggle('hide',!!(vis.top||vis.contact))},{threshold:.2});
  ['top','contact'].forEach(function(id){var el=document.getElementById(id);if(el)fo.observe(el)});
})();
