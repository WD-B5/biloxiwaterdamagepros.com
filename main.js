(function(){
  var b=document.querySelector('.nav-toggle'),m=document.getElementById('mobile-nav');
  if(!b||!m){return;}
  function set(o){
    m.hidden=!o;m.classList.toggle('open',o);
    b.setAttribute('aria-expanded',o?'true':'false');
    b.setAttribute('aria-label',o?'Close menu':'Open menu');
    document.documentElement.style.overflow=o?'hidden':'';
  }
  b.addEventListener('click',function(){set(m.hidden);});
  m.addEventListener('click',function(e){if(e.target.closest('a')){set(false);}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);}});
  window.addEventListener('resize',function(){if(window.innerWidth>900){set(false);}});
})();
