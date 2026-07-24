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

  // crossfade slideshows: alternate 外観 / 回路図 every 3s
  var shows = document.querySelectorAll('[data-cycle]');
  shows.forEach(function(box){
    var slides = box.querySelectorAll('.slide');
    if(slides.length < 2){ if(slides[0]) slides[0].classList.add('is-active'); return; }
    box.classList.add('js-cycle');
    var i = 0;
    slides[0].classList.add('is-active');
    var caption = box.parentNode.querySelector('.cap-swap');
    if(caption && slides[0].getAttribute('data-label')){
      caption.textContent = slides[0].getAttribute('data-label');
    }
    setInterval(function(){
      slides[i].classList.remove('is-active');
      i = (i + 1) % slides.length;
      slides[i].classList.add('is-active');
      if(caption && slides[i].getAttribute('data-label')){
        caption.textContent = slides[i].getAttribute('data-label');
      }
    }, 5000);
  });
})();
