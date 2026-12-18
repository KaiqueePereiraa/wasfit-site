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
