(function(){
  var tk=document.getElementById('tk'),qt=document.getElementById('qt'),res=document.getElementById('res'),exp=document.getElementById('exp');
  function brl(n){return 'R$ '+Math.round(n).toLocaleString('pt-BR')}
  function calc(){
    var t=Math.max(0,parseFloat(tk.value)||0),q=Math.max(0,parseFloat(qt.value)||0);
    res.textContent=brl(t*q*12*12);
    exp.textContent=(q*12)+' matrículas no ano × 12 mensalidades de '+brl(t);
  }
  if(tk&&qt){tk.addEventListener('input',calc);qt.addEventListener('input',calc);calc()}
})();
(function(){
  var v=document.querySelector('.demo video');
  if(v&&window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches){v.removeAttribute('autoplay');v.pause();v.controls=true}
})();
// vídeos abaixo da primeira tela: só baixam e tocam quando aparecem; pausam ao sair
(function(){
  var reduz=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var vs=[].slice.call(document.querySelectorAll('video[data-src]'));
  function liga(v){if(!v.src){v.src=v.getAttribute('data-src')}if(reduz){v.controls=true;return}var p=v.play();if(p&&p.catch)p.catch(function(){})}
  if(!('IntersectionObserver' in window)){vs.forEach(liga);return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)liga(e.target);else if(e.target.src)e.target.pause()})},{rootMargin:'200px 0px'});
  vs.forEach(function(v){io.observe(v)});
})();
