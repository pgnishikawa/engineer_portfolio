(function(){
  var head = document.getElementById('siteHead');
  window.addEventListener('scroll', function(){
    head.classList.toggle('is-scrolled', window.scrollY > 8);
  }, {passive:true});

  var toggle = document.getElementById('themeToggle');
  var root = document.documentElement;
  toggle.addEventListener('click', function(){
    var current = root.getAttribute('data-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var effectiveDark = current ? current === 'dark' : prefersDark;
    root.setAttribute('data-theme', effectiveDark ? 'light' : 'dark');
  });

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && !prefersReduced){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, {threshold:.12, rootMargin:'0px 0px -8% 0px'});
    items.forEach(function(el){ io.observe(el); });
  } else {
    items.forEach(function(el){ el.classList.add('is-visible'); });
  }
})();
