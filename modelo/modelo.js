(function(){
  var tk=document.getElementById('tk'),qt=document.getElementById('qt'),pm=document.getElementById('pm'),res=document.getElementById('res'),exp=document.getElementById('exp');
  function brl(n){return 'R$ '+Math.round(n).toLocaleString('pt-BR')}
  function calc(){
    var t=Math.max(0,parseFloat(tk.value)||0),q=Math.max(0,parseFloat(qt.value)||0),m=Math.max(1,parseFloat(pm&&pm.value)||8);
    res.textContent=brl(t*q*12*m);
    exp.textContent=(q*12)+' matrículas no ano × '+m+(m===1?' mês':' meses')+' de '+brl(t);
  }
  if(tk&&qt){tk.addEventListener('input',calc);qt.addEventListener('input',calc);if(pm)pm.addEventListener('input',calc);calc()}
})();
(function(){
  var v=document.querySelector('.hero .tel video');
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
// celular: a barra fixa só aparece depois que o topo sai da tela
(function(){
  var st=document.querySelector('.sticky'),h=document.querySelector('.hero');
  if(!st||!h||!('IntersectionObserver' in window)){if(st)st.classList.add('on');return}
  new IntersectionObserver(function(es){st.classList.toggle('on',!es[0].isIntersecting)}).observe(h);
})();
// Testar a IA: abre o formulário aqui mesmo (mesmo webhook e planilha da home)
(function(){
  var tm=document.getElementById('tm');if(!tm)return;
  window.dataLayer=window.dataLayer||[];
  var HOOK='https://v1.api.wasfit.com.br/wb/bb3452eb-82dd-4954-80e4-b9db32951c45';
  var SHEET='https://script.google.com/macros/s/AKfycbwWhq0QzQwoOnbka0ibugG223rFZ5PGwEopf2vdvBa5Ej7juTH3k1MEqWJMZyCm6q0P/exec';
  var $=function(i){return document.getElementById(i)};
  var form=$('tmFormEl'),fForm=$('tmForm'),fOk=$('tmOk'),fErr=$('tmErr'),nome=$('tmNome'),fone=$('tmFone'),insta=$('tmInsta'),cargo=$('tmCargo'),alunos=$('tmAlunos'),hp=$('tmSite'),send=$('tmSend'),ultimo=null,origem='';
  var q=new URLSearchParams(location.search),utm={};
  ['utm_source','utm_medium','utm_campaign','utm_content'].forEach(function(k){if(q.get(k))utm[k]=q.get(k)});
  function abrir(o){ultimo=document.activeElement;origem=o||'';fForm.hidden=false;fOk.hidden=true;fErr.hidden=true;form.reset();send.disabled=false;send.querySelector('span').textContent='Quero ver a IA me chamando';tm.hidden=false;document.body.classList.add('tm-open');setTimeout(function(){nome.focus()},60);window.dataLayer.push({event:'abriu_testar',local:origem})}
  function fechar(){tm.hidden=true;document.body.classList.remove('tm-open');if(ultimo&&ultimo.focus)ultimo.focus()}
  document.querySelectorAll('.js-testar').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();abrir(a.getAttribute('data-loc'))})});
  tm.querySelectorAll('[data-tm-close]').forEach(function(b){b.addEventListener('click',fechar)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!tm.hidden)fechar()});
  fone.addEventListener('input',function(){var v=fone.value.replace(/\D/g,'');if(v.length>11&&v.indexOf('55')===0)v=v.slice(2);v=v.substring(0,11);if(v.length>10)v=v.replace(/^(\d{2})(\d{5})(\d{4})$/,'($1) $2-$3');else if(v.length>6)v=v.replace(/^(\d{2})(\d{4})(\d*)$/,'($1) $2-$3');else if(v.length>2)v=v.replace(/^(\d{2})(\d*)$/,'($1) $2');fone.value=v});
  function arroba(v){v=(v||'').trim().replace(/^https?:\/\//i,'').replace(/^www\./i,'').replace(/^instagram\.com\//i,'').replace(/[/?#].*$/,'').replace(/^@+/,'');return v?'@'+v.substring(0,80):'Não informado'}
  form.addEventListener('submit',function(e){
    e.preventDefault();if(hp.value)return;
    var n=nome.value.trim().substring(0,120),d=fone.value.replace(/\D/g,''),ig=insta.value.replace(/[@\s]/g,'');
    var ruins=[[nome,!n],[fone,d.length!==10&&d.length!==11],[insta,!ig],[cargo,!cargo.value],[alunos,!alunos.value]].filter(function(c){c[0].setAttribute('aria-invalid',c[1]?'true':'false');return c[1]});
    if(ruins.length){ruins[0][0].focus();return}
    send.disabled=true;send.querySelector('span').textContent='Enviando…';
    var payload={data:{customer:{name:n,phone:'55'+d},source:'site-wasfit',contexto:'testar-a-ia',instagram:arroba(insta.value),escola:arroba(insta.value),cargo:cargo.value,alunos:alunos.value,origem_clique:'modelo:'+origem,data_hora:new Date().toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'})}};
    ['utm_source','utm_medium','utm_campaign','utm_content'].forEach(function(k){payload.data[k]=utm[k]||''});
    var copiado=false;
    function copiar(st){if(copiado)return;copiado=true;payload.data.status_plataforma=st;try{fetch(SHEET,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(payload)})}catch(x){}}
    setTimeout(function(){if(copiado)return;copiar('sem resposta');if(!fForm.hidden){fForm.hidden=true;fErr.hidden=false}},4000);
    fetch(HOOK,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
      .then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);copiar('ok');fForm.hidden=true;fOk.hidden=false;window.dataLayer.push({event:'testar_lead',local:origem})})
      .catch(function(){copiar('FALHOU');fForm.hidden=true;fErr.hidden=false});
  });
  if(q.get('testar'))setTimeout(function(){abrir('link_externo')},400);
})();
