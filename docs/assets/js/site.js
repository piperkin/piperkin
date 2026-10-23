(function(){
  var root=document.documentElement;
  var saved=null; try{saved=localStorage.getItem('pk-theme')}catch(e){}
  if(saved) root.setAttribute('data-theme',saved);
  function isDark(){var t=root.getAttribute('data-theme');return t? t==='dark' : matchMedia('(prefers-color-scheme: dark)').matches}
  function label(b){b.textContent=isDark()?'☀️':'🌙';b.setAttribute('aria-label',isDark()?'Switch to light mode':'Switch to dark mode')}
  document.addEventListener('DOMContentLoaded',function(){
    var tb=document.getElementById('theme-toggle');
    if(tb){label(tb);tb.addEventListener('click',function(){var n=isDark()?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('pk-theme',n)}catch(e){}label(tb)})}
    var mb=document.getElementById('menu-toggle'),nav=document.getElementById('site-nav');
    if(mb&&nav){mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)})}
    var dlg=document.getElementById('lightbox');
    if(dlg&&dlg.showModal){
      var im=dlg.querySelector('img'),cap=dlg.querySelector('p');
      document.querySelectorAll('img.zoom').forEach(function(i){
        i.addEventListener('click',function(){im.src=i.dataset.full||i.src;im.alt=i.alt;cap.textContent=i.alt;dlg.showModal()});
      });
      dlg.addEventListener('click',function(){dlg.close()});
    }
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){
      document.querySelectorAll('video[autoplay]').forEach(function(v){v.pause();v.removeAttribute('autoplay');v.setAttribute('controls','')});
    }
  });
})();
