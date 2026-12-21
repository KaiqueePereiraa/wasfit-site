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
  vs.forEach(function(v){io.observe(v);v.addEventListener('playing',function(){v.controls=true},{once:true})});
})();
// celular: a barra fixa aparece depois que o topo sai da tela e some no bloco final do Raio-X e no rodapé
(function(){
  var st=document.querySelector('.sticky'),h=document.querySelector('.hero .ctas')||document.querySelector('.hero');
  if(!st||!h||!('IntersectionObserver' in window)){if(st)st.classList.add('on');return}
  var passou=false,fim=false,rx=document.querySelector('#raiox .rx-box')||document.getElementById('raiox'),ft=document.querySelector('footer');
  function at(){st.classList.toggle('on',passou&&!fim)}
  new IntersectionObserver(function(es){var e=es[0];passou=!e.isIntersecting&&e.boundingClientRect.top<0;at()}).observe(h);
  var vis={};new IntersectionObserver(function(es){es.forEach(function(e){vis[e.target===ft?'f':'r']=e.isIntersecting});fim=!!(vis.f||vis.r);at()}).observe(rx);if(ft)new IntersectionObserver(function(es){vis.f=es[0].isIntersecting;fim=!!(vis.f||vis.r);at()}).observe(ft);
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
  var qs=q;try{if(!/[?&]utm_/.test(location.search)&&sessionStorage.getItem('wf_orig'))qs=new URLSearchParams(sessionStorage.getItem('wf_orig'))}catch(e){}
  ['utm_source','utm_medium','utm_campaign','utm_content'].forEach(function(k){if(qs.get(k))utm[k]=qs.get(k)});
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
// Perguntas clicáveis: troca a conversa (ilustrativa) no WhatsApp desenhado
(function(){
  var box=document.getElementById('qa');if(!box)return;
  var reduz=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var log=box.querySelector('.log'),bts=[].slice.call(box.querySelectorAll('[data-q]')),tm=[];
  var C=[
    {q:'Oi! Vocês têm turma pra minha filha de 4 anos?',a:'Oi! Tem sim 😊 Aos 4 anos ela entra pela adaptação, em turma pequena, e vai trocando de touca conforme evolui. Ela já teve contato com piscina?',t:'Etiqueta: interessado · infantil'},
    {q:'Quanto fica 2x por semana?',a:'No plano mensal, 2x na semana fica R$ 250. No trimestral sai R$ 225 por mês. Quer que eu veja os horários com vaga pra ela?',t:'Etiqueta: perguntou preço'},
    {q:'E se ela faltar, tem reposição?',a:'Tem! Avisando até 2h antes, você remarca em outro horário da mesma semana, direto aqui pelo WhatsApp.',t:'Dúvida respondida · sem chamar a recepção'},
    {q:'Precisa de atestado?',a:'Precisa do atestado dermatológico, válido por 6 meses. Pode mandar a foto aqui que eu já deixo no cadastro 👍',t:'Etiqueta: documentos'},
    {q:'Vocês têm hidro pra adulto? É pra minha mãe',a:'Temos! Hidroginástica terça e quinta às 8h e às 18h. Quer marcar uma aula experimental pra ela essa semana?',t:'Experimental oferecida · movido no Kanban'}
  ];
  function el(c,h){var d=document.createElement('div');d.className=c;d.innerHTML=h;return d}
  function limpa(){tm.forEach(clearTimeout);tm=[];log.innerHTML=''}
  function toca(i){
    limpa();bts.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-q')==i?'true':'false')});
    var c=C[i];log.appendChild(el('b in',c.q));
    if(reduz){log.appendChild(el('b out','<em>IA da escola</em>'+c.a));log.appendChild(el('sys',c.t));return}
    tm.push(setTimeout(function(){log.appendChild(el('dots','<span></span><span></span><span></span>'))},450));
    tm.push(setTimeout(function(){var d=log.querySelector('.dots');if(d)d.remove();log.appendChild(el('b out','<em>IA da escola</em>'+c.a))},1500));
    tm.push(setTimeout(function(){log.appendChild(el('sys',c.t))},2150));
  }
  bts.forEach(function(b){b.addEventListener('click',function(){toca(+b.getAttribute('data-q'));window.dataLayer&&window.dataLayer.push({event:'pergunta_ia',q:b.textContent})})});
  var foi=false;
  if('IntersectionObserver' in window){new IntersectionObserver(function(es,o){if(es[0].isIntersecting&&!foi){foi=true;toca(0);o.disconnect()}},{threshold:.4}).observe(box)}else toca(0);
})();
// Kanban: o cartão da Mariana anda quando a faixa aparece
(function(){
  var kb=document.getElementById('kb');if(!kb)return;
  var reduz=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cols=[].slice.call(kb.querySelectorAll('.kb-col')),tm=[];
  function roda(){
    tm.forEach(clearTimeout);tm=[];cols.forEach(function(c){c.classList.remove('on','foi')});
    if(reduz){cols.forEach(function(c,i){c.classList.add(i===2?'on':'foi')});return}
    cols.forEach(function(c,i){tm.push(setTimeout(function(){if(i>0)cols[i-1].classList.replace('on','foi');c.classList.add('on')},300+i*1700))});
  }
  document.getElementById('kbDe').addEventListener('click',roda);
  if('IntersectionObserver' in window){new IntersectionObserver(function(es,o){if(es[0].isIntersecting){roda();o.disconnect()}},{threshold:.35}).observe(kb)}else roda();
})();
// Blocos sobem suavemente ao entrar na tela (só com JS; sem JS tudo aparece)
(function(){
  if(!('IntersectionObserver' in window))return;
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var sel='section h2, section .lead, .dor .card, .conta, .fr, .kb, .dentro video, .res .c, .ein figure, .quem .f, .faq details, .rx .steps li';
  var els=[].slice.call(document.querySelectorAll(sel)).filter(function(e){return !e.closest('.hero')&&e.getBoundingClientRect().top>window.innerHeight});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target,irm=[].slice.call(el.parentNode.children).filter(function(x){return x.classList.contains('rv')&&!x.classList.contains('in')});el.style.transitionDelay=Math.min(irm.indexOf(el),4)*90+'ms';el.classList.add('in');io.unobserve(el)}})},{rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(e){e.classList.add('rv');io.observe(e)});
})();
// Menu: grande no topo, vira janelinha flutuante ao rolar
(function(){
  var nav=document.querySelector('.nav');if(!nav)return;
  function f(){nav.classList.toggle('min',window.scrollY>40)}
  window.addEventListener('scroll',f,{passive:true});f();
})();
// Celular que conversa sozinho (demonstração com nomes fictícios)
function wfChat(root,passos,aoPasso,alvo){
  var log=root.querySelector('.log'),tm=[],reduz=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(c,h){var d=document.createElement('div');d.className=c;d.innerHTML=h;log.appendChild(d);while(log.children.length>14)log.removeChild(log.firstChild);return d}
  function mostra(p,i){var d=log.querySelector('.dig');if(d)d.remove();
    if(p.s)el('sys2',p.s);else el('m '+(p.o?'o':'i'),(p.o?(p.rc?'<span class="who rc">Recepção · Bianca</span>':'<span class="who">IA da escola</span>'):'')+p.h+'<small>'+p.hr+'</small>');
    if(aoPasso)aoPasso(p,i)}
  /* começa do passo "de": os anteriores aparecem na hora, o resto segue no ritmo normal */
  function roda(de){
    var pula=de!=null&&de>=0;de=pula?de:-1;tm.forEach(clearTimeout);tm=[];log.innerHTML='';var t=pula?1200:600;
    for(var a=0;a<=de;a++)mostra(passos[a],a);
    if(pula)log.scrollTop=log.scrollHeight;
    passos.forEach(function(p,i){if(i<=de)return;
      if(p.o&&!reduz){var d0=t;tm.push(setTimeout(function(){el('dig','<span></span><span></span><span></span>')},d0));t+=900}
      tm.push(setTimeout(function(){mostra(p,i)},t));
      t+=p.w||1700;
    });
    tm.push(setTimeout(function(){roda()},t+4000));
  }
  var ok=false;
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){if(es[0].isIntersecting&&!ok){ok=true;roda()}},{threshold:.25}).observe(alvo||root)}else{ok=true;roda()}
  return {ir:function(n){ok=true;roda(n)}};
}
(function(){
  var ph=document.getElementById('ph1');if(!ph)return;
  var lis=[].slice.call(document.querySelectorAll('.palco .pf li'));
  function acende(k){lis.forEach(function(l){l.classList.toggle('on',+l.dataset.k===k)})}
  var ch1=wfChat(ph,[
    {h:'Oi! Vocês têm natação pra minha filha de 5 anos?',hr:'22:47',k:0},
    {o:1,h:'Oi! Temos sim 😊 Ela já teve contato com piscina ou vai começar agora?',hr:'22:47',k:0},
    {h:'Nunca nadou, mas adora água',hr:'22:48',k:1},
    {o:1,h:'Aqui a gente segue a Metodologia Gustavo Borges 🏊 Aos 5 anos sem experiência ela começa na adaptação, com touca de nível, e vai trocando conforme evolui.',hr:'22:48',k:1,w:2600},
    {o:1,h:'Os horários com vaga esta semana:<div class="gr"><div>Seg e Qua · 17h <b>2 vagas</b></div><div>Ter e Qui · 9h <b>1 vaga</b></div><div>Sábado · 10h <b>3 vagas</b></div></div>',hr:'22:48',k:2,w:2600},
    {h:'Ter e qui às 9h!',hr:'22:50',k:2},
    {o:1,h:'Ótimo! Pra garantir a vaga, me passa o nome completo dela e a data de nascimento?',hr:'22:50',k:3},
    {h:'Laura Mendes, 12/03/2021',hr:'22:51',k:3},
    {o:1,h:'<div class="ok">✓ Cadastro feito</div><p>Laura Mendes · Adaptação · Ter e Qui, 9h. Já avisei a recepção. Qualquer dúvida é só chamar 💙</p>',hr:'22:51',k:3,w:2400}
  ],function(p){acende(p.k)});
  var ini={0:0,1:2,2:4,3:6};
  lis.forEach(function(l){l.setAttribute('role','button');l.tabIndex=0;function vai(){ch1.ir(ini[+l.dataset.k])}
    l.addEventListener('click',vai);l.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();vai()}})});
})();
(function(){
  var ph=document.getElementById('ph2'),win=document.getElementById('crm');if(!ph||!win)return;
  var cols=[].slice.call(win.querySelectorAll('.col')),toast=win.querySelector('.toast'),card,tt;
  function conta(){cols.forEach(function(c){c.querySelector('.ch em').textContent=c.querySelectorAll('.cd').length})}
  function aviso(t){toast.textContent=t;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on')},2600)}
  function move(c,msg,tag){
    var a=card.getBoundingClientRect();var h=cols[c].querySelector('.ch');h.after(card);
    var b=card.getBoundingClientRect();card.animate([{transform:'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px)'},{transform:'none'}],{duration:650,easing:'cubic-bezier(.2,.7,.2,1)'});
    if(msg)card.querySelector('p').textContent=msg;if(tag){var g=card.querySelector('.tg');g.textContent=tag;g.className='tg h'}
    conta();
    var box=win.querySelector('.cols');if(box.scrollWidth>box.clientWidth)box.scrollTo({left:cols[c].offsetLeft-14,behavior:'smooth'});
  }
  function nasce(){
    if(card)card.remove();card=document.createElement('div');card.className='cd vivo';
    card.innerHTML='<div class="c1"><span class="av" style="background:#10B981">RA</span><div><strong>Roberta A.</strong><p>Sem resposta depois da grade</p></div><time>21:20</time></div><div class="c2"><span>#48117</span><span class="tg h">Hidro adulto</span></div><div class="ab">Abrir chat</div>';
    cols[0].querySelector('.ch').after(card);card.animate([{opacity:0,transform:'translateY(-12px) scale(.94)'},{opacity:1,transform:'none'}],{duration:450});conta();
    var box=win.querySelector('.cols');box.scrollTo&&box.scrollTo({left:0,behavior:'smooth'});
  }
  function quem(n,i,c){var b=ph.querySelector('.bar');if(!b)return;var e=b.querySelector('i');e.textContent=i;e.style.background=c;b.querySelector('div').firstChild.nodeValue=n}
  var tops=[].slice.call(document.querySelectorAll('#tops li[data-t]'));
  var sec=ph.closest('.crm-s');
  function topo(n){tops.forEach(function(l){l.classList.toggle('on',+l.dataset.t===n)});if(sec)sec.classList.toggle('vk',n===2||n===3)}
  function arrasta(c,msg,hora){if(!card)nasce();var k=card;k.classList.add('arr');setTimeout(function(){if(card!==k)return;move(c,msg);if(hora)k.querySelector('time').textContent=hora;setTimeout(function(){k.classList.remove('arr')},650)},350)}
  var ch2=wfChat(ph,[
    {h:'Boa noite! Quanto custa a hidro? É pra mim mesma',hr:'21:12',f:function(){quem('Roberta A.','RA','#10B981');if(card){card.remove();card=null;conta()}topo(0)}},
    {o:1,h:'Boa noite! 😊 A hidro é ótima pra começar. Horários com vaga:<div class="gr"><div>Ter e Qui · 8h <b>vaga</b></div><div>Ter e Qui · 18h <b>vaga</b></div></div>',hr:'21:12',w:2300,f:function(){topo(1)}},
    {s:'Roberta parou de responder',w:2400,f:function(){topo(2);nasce();aviso('Sumiu: a IA põe o cartão em Em espera, com o motivo')}},
    {s:'Dia seguinte · 08:58',w:1400},
    {o:1,rc:1,h:'Bom dia, Roberta! Conseguiu ver os horários da hidro? Terça às 8h ainda tem vaga 😊',hr:'08:58',f:function(){topo(3);arrasta(1,'Recepção mandou mensagem','08:58');aviso('A recepção manda a mensagem e arrasta para a próxima coluna')}},
    {h:'Bom dia! Quero sim, pode reservar terça 8h',hr:'09:06',f:function(){if(!card)nasce();card.querySelector('p').textContent='Quer terça às 8h';card.querySelector('time').textContent='09:06';aviso('Ela respondeu e escolheu o horário')}},
    {o:1,rc:1,h:'Reservado! Te espero terça às 8h 💙',hr:'09:07',w:2400,f:function(){arrasta(2,'Matrícula na hidro','09:07');aviso('Fechou: Matrícula')}},
    {s:'Outra conversa · mãe do Theo',w:1200,f:function(){topo(4);quem('Carla (mãe do Theo)','CT','#F59E0B')}},
    {h:'O Theo tem 5 anos e nunca fez natação. Como funciona?',hr:'19:40'},
    {o:1,h:'Aqui a gente segue a Metodologia Gustavo Borges 🏊 O Theo começa na adaptação, com a touca do nível dele, e troca de touca conforme evolui.',hr:'19:40',w:2600},
    {s:'Com o EVO · mensalidade vencida há 3 dias',w:1200,f:function(){topo(5);quem('Roberta A.','RA','#10B981')}},
    {o:1,h:'Oi, Roberta! A mensalidade da hidro venceu dia 10. Quer que eu mande o link para pagar? 😊',hr:'10:02',w:2600}
  ],function(p){if(p.f)p.f()},ph.closest('.crm-s')||win);
  var ini={0:0,1:1,2:2,3:4,4:7,5:10};
  tops.forEach(function(l){l.setAttribute('role','button');l.tabIndex=0;function vai(){ch2.ir(ini[+l.dataset.t])}
    l.addEventListener('click',vai);l.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();vai()}})});
})();

// Central: cada item troca a tela; roda sozinho enquanto visível, para no clique
(function(){
  var cv=document.getElementById('cv');if(!cv)return;
  var lis=[].slice.call(cv.querySelectorAll('.cv-l li')),ims=[].slice.call(cv.querySelectorAll('.cv-imgs .tl')),at=0,tm,vis=false,parado=false;
  var reduz=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function vai(i){at=i;lis.forEach(function(l,k){l.classList.toggle('on',k===i);var b=l.querySelector('i');b.style.animation='none';b.offsetWidth;b.style.animation=''});ims.forEach(function(m,k){m.classList.toggle('on',k===i)});agenda()}
  function agenda(){clearTimeout(tm);if(vis&&!parado&&!reduz)tm=setTimeout(function(){vai((at+1)%lis.length)},6000)}
  lis.forEach(function(l,k){l.querySelector('button').addEventListener('click',function(){parado=true;cv.classList.add('pausa');vai(k)})});
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;cv.classList.toggle('pausa',!vis||parado);agenda()},{threshold:.3}).observe(cv);
})();

// Cenas da dor: rodam em loop enquanto visíveis e terminam mostrando a perda
(function(){
  var cs=[].slice.call(document.querySelectorAll('.dor .cena'));if(!cs.length)return;
  var reduz=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(r,q){return r.querySelector(q)}
  function cena1(r,fim){var q=$(r,'.q'),bd=$(r,'.badge'),rel=$(r,'.rel'),ft=$(r,'.ft'),x=$(r,'.x');
    var ns=[['MT','Mãe do Theo'],['RC','Rafael · adulto'],['JS','Juliana · hidro'],['PA','Pai da Alice'],['CL','Camila · bebê'],['DF','Diego · 2x semana'],['LN','Letícia · reposição']],n=0,m=0,t=[];
    q.innerHTML='';ft.classList.remove('on');bd.textContent='40';rel.textContent='08:00';x.textContent='0';
    var iv=setInterval(function(){n=Math.min(40,n+3);m+=15;var hh=8+Math.floor(m/60);rel.textContent=(hh<10?'0':'')+hh+':'+('0'+m%60).slice(-2);
      if(t.length<ns.length){var e=document.createElement('div');e.className='r';var d=ns[t.length];e.innerHTML='<i>'+d[0]+'</i><b>'+d[1]+'</b><span>agora</span>';q.insertBefore(e,q.firstChild);t.push({e:e,a:0});if(q.children.length>4)q.removeChild(q.lastChild)}
      t.forEach(function(o){o.a+=15;var sp=o.e.querySelector('span');sp.textContent='esperando '+(o.a<60?o.a+' min':Math.floor(o.a/60)+'h'+(o.a%60?('0'+o.a%60).slice(-2):''));if(o.a>=60)o.e.classList.add('late')});
      if(n>=40){clearInterval(iv);var g=0;[].slice.call(q.children).reverse().slice(0,3).forEach(function(e,k){setTimeout(function(){e.classList.add('gone');e.querySelector('span').textContent='fechou em outra escola';x.textContent=++g},500+k*500)});setTimeout(function(){ft.classList.add('on')},1900);setTimeout(fim,5200)}},420);
    return function(){clearInterval(iv)}}
  function cena2(r,fim){var b=r.querySelectorAll('.bl'),vz=$(r,'.vz'),gh=$(r,'.gh'),bs=$(r,'.bs'),ft=$(r,'.ft'),tm=[];
    [b[0],b[1],vz,gh,bs,ft].forEach(function(e){e.classList.remove('on','fade')});
    function at(ms,f){tm.push(setTimeout(f,ms))}
    at(300,function(){b[0].classList.add('on')});at(1300,function(){b[1].classList.add('on')});at(2200,function(){vz.classList.add('on')});
    at(3300,function(){b[0].classList.add('fade');gh.classList.add('on')});at(4500,function(){bs.classList.add('on')});at(5300,function(){ft.classList.add('on')});at(8800,fim);
    return function(){tm.forEach(clearTimeout)}}
  function cena3(r,fim){var is=r.querySelectorAll('.tr i'),bs=r.querySelectorAll('.br b'),u=$(r,'.tr u'),lg=$(r,'.lg'),ft=$(r,'.ft'),tm=[];
    is.forEach(function(i){i.style.width='0'});bs.forEach(function(e){e.textContent='0'});u.classList.remove('on');lg.classList.remove('on');ft.classList.remove('on');
    function at(ms,f){tm.push(setTimeout(f,ms))}
    function conta(e,v){var c=0,iv=setInterval(function(){e.textContent=++c;if(c>=v)clearInterval(iv)},80);tm.push(iv)}
    at(300,function(){is[0].style.width='100%';is[1].style.width='50%';conta(bs[0],12);conta(bs[1],6)});
    at(1900,function(){lg.classList.add('on')});at(3000,function(){u.classList.add('on')});at(3800,function(){ft.classList.add('on')});at(8000,fim);
    return function(){tm.forEach(function(x){clearTimeout(x);clearInterval(x)})}}
  var fs={c1:cena1,c2:cena2,c3:cena3};
  cs.forEach(function(r){var f=fs[r.classList[1]],vis=false,para=null,rodando=false;
    function roda(){if(!vis){rodando=false;return}rodando=true;para=f(r,function(){setTimeout(roda,600)})}
    if(reduz){r.querySelectorAll('.ft,.bl,.vz,.bs,.lg').forEach(function(e){e.classList.add('on')});var tr=r.querySelectorAll('.tr i');if(tr.length){tr[0].style.width='100%';tr[1].style.width='50%';r.querySelectorAll('.br b')[0].textContent='12';r.querySelectorAll('.br b')[1].textContent='6'}return}
    if(!('IntersectionObserver' in window)){vis=true;roda();return}
    new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!rodando)roda()},{threshold:.4}).observe(r)});
})();

// Resultados: linha dos 48 dias e números já parados no valor final (nada de 'dia 33' no meio da animação)
(function(){
  var g=document.getElementById('resg'),tl=document.getElementById('tl48');if(!g||!tl)return;
  var bs=[].slice.call(document.querySelectorAll('#resg b[data-n]')),cs=[].slice.call(g.querySelectorAll('.c')),ln=tl.querySelector('i'),em=tl.querySelector('em'),u=tl.querySelector('u');
  var reduz=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fmt(b,v){return (b.dataset.p||'')+Math.round(v).toLocaleString('pt-BR')}
  function quadro(t){var e=1-Math.pow(1-t,3);ln.style.width=(t*100)+'%';em.style.left=(t*100)+'%';u.textContent=Math.max(1,Math.round(t*48));
    cs.forEach(function(c){c.style.setProperty('--p',(t*100)+'%')})}
  quadro(1);g.classList.add('fim');return;
  var io=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;io.disconnect();var t0=performance.now(),D=3600;
    (function f(now){var t=Math.min(1,(now-t0)/D);quadro(t);if(t<1)requestAnimationFrame(f);else g.classList.add('fim')})(t0)},{threshold:.35});
  io.observe(g);
})();
// Quem somos: foto aproxima com a rolagem, números sobem, cartão do Felipe e selos entram
(function(){
  var q=document.querySelector('.quem');if(!q)return;
  var reduz=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var img=q.querySelector('img.u'),bs=[].slice.call(q.querySelectorAll('.stats b[data-n]'));
  if(reduz||!('IntersectionObserver' in window)){q.classList.add('vivo');return}
  bs.forEach(function(b){b.textContent='0'});
  new IntersectionObserver(function(es,o){if(!es[0].isIntersecting)return;o.disconnect();q.classList.add('vivo');
    bs.forEach(function(b){var n=+b.dataset.n,c=0,iv=setInterval(function(){b.textContent=++c;if(c>=n)clearInterval(iv)},Math.max(60,900/n))})},{threshold:.3}).observe(q);
  var pend=false;function zoom(){pend=false;var r=q.getBoundingClientRect(),h=innerHeight;var t=Math.min(1,Math.max(0,(h-r.top)/(h+r.height)));img.style.setProperty('--z',(1.14-.14*t).toFixed(3))}
  addEventListener('scroll',function(){if(!pend){pend=true;requestAnimationFrame(zoom)}},{passive:true});zoom();
})();

// Raio-X: prévia do diagnóstico vai revelando onde a escola perde matrícula (loop enquanto visível)
(function(){
  var sc=document.getElementById('scan');if(!sc)return;
  var lis=[].slice.call(sc.querySelectorAll('li')),bar=sc.querySelector('.sc-bar i'),st=sc.querySelector('.sc-st'),tm=[],vis=false,rod=false;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){lis.forEach(function(l){l.classList.add('on')});bar.style.width='100%';sc.classList.add('ok');st.textContent='4 furos em 9 perguntas';return}
  function ciclo(){if(!vis){rod=false;return}rod=true;tm.forEach(clearTimeout);tm=[];
    lis.forEach(function(l){l.classList.remove('on')});sc.classList.remove('ok');sc.classList.add('run');st.textContent='analisando…';
    bar.style.transition='none';bar.style.width='0';bar.offsetWidth;bar.style.transition='width 4.4s linear';bar.style.width='100%';
    lis.forEach(function(l,k){tm.push(setTimeout(function(){l.classList.add('on')},900+k*1000))});
    tm.push(setTimeout(function(){sc.classList.remove('run');sc.classList.add('ok');st.textContent='4 furos em 9 perguntas'},4600));
    tm.push(setTimeout(ciclo,9500))}
  if(!('IntersectionObserver' in window)){vis=true;ciclo();return}
  new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!rod)ciclo()},{threshold:.35}).observe(sc);
})();

(function(){var v=document.querySelector('.ver');if(!v)return;
  var bt=[].slice.call(v.querySelectorAll('.ver-tg button')),ns=[].slice.call(v.querySelectorAll('.vb b')),tm,auto=true;
  ns.forEach(function(b){b.dataset.f=b.textContent});
  function conta(){ns.forEach(function(b){var f=b.dataset.f,pc=/%$/.test(f),n=parseInt(f,10),t0=null;
    function st(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/1000);b.textContent=Math.round(n*k)+(pc?'%':'');if(k<1)requestAnimationFrame(st)}requestAnimationFrame(st)})}
  function modo(m){v.classList.toggle('m0',!m);v.classList.toggle('m1',!!m);if(!m)ns.forEach(function(b){b.textContent='—'});bt.forEach(function(b){b.setAttribute('aria-pressed',String(+b.dataset.m===m))});if(m)conta()}
  bt.forEach(function(b){b.addEventListener('click',function(){auto=false;v.classList.add('clicou');clearTimeout(tm);var l=v.querySelector('.ld');if(l)l.classList.remove('vai');modo(+b.dataset.m)})});
  if(!('IntersectionObserver' in window)||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){modo(1);return}
  modo(1);
  new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();if(auto)conta()}},{threshold:.4}).observe(v);
})();

// EIN: clicar numa foto pequena troca de lugar com a grande
(function(){var g=document.querySelector('.gal .g1');if(!g)return;var cap=g.querySelector('figcaption');
  [].slice.call(document.querySelectorAll('.gal .strip figure')).forEach(function(f){
    function troca(){var a=g.querySelector('picture'),b=f.querySelector('picture');if(!a||!b)return;
      g.insertBefore(b,g.firstChild);f.insertBefore(a,f.firstChild);
      if(cap&&b.dataset.cap){var d=cap.querySelector('i,span');cap.lastChild.nodeValue=b.dataset.cap}}
    f.addEventListener('click',troca);f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();troca()}})});
})();

// Leva a origem do anúncio (utm, fbclid, gclid) para os links do Raio-X
(function(){var q=location.search;try{if(/[?&](utm_|fbclid|gclid)/.test(q))sessionStorage.setItem('wf_orig',q);else q=sessionStorage.getItem('wf_orig')||''}catch(e){}if(!/[?&](utm_|fbclid|gclid)/.test(q))return;
  [].slice.call(document.querySelectorAll('a[href^="/raio-x/"]')).forEach(function(a){var h=a.getAttribute('href'),i=h.indexOf('#'),base=i<0?h:h.slice(0,i),hs=i<0?'':h.slice(i);
    a.setAttribute('href',base+(base.indexOf('?')<0?q:'&'+q.slice(1))+hs)})})();

// celular: listas viram telas de arrastar, com setas, contador e dica
(function(){
  if(!window.matchMedia||!matchMedia('(max-width:700px)').matches)return;
  function swipe(ul,pick){
    var its=[].slice.call(ul.children);if(its.length<2)return;
    ul.classList.add('sw');
    var nav=document.createElement('div');nav.className='swn';
    nav.innerHTML='<button type="button" aria-label="Anterior">‹</button><span class="swc"></span><button type="button" aria-label="Próximo">›</button>';
    var dica=document.createElement('div');dica.className='swh';dica.innerHTML='<i aria-hidden="true">👆</i> Arraste para o lado';
    ul.after(nav);nav.after(dica);
    var cont=nav.querySelector('.swc'),prog=0,mexeu=false,tm;
    function at(){for(var k=0;k<its.length;k++)if(its[k].classList.contains('on'))return k;return 0}
    function conta(i){cont.textContent=(i+1)+' de '+its.length}
    function mostra(i){var e=its[i];prog=Date.now();ul.scrollTo({left:e.offsetLeft-(ul.clientWidth-e.offsetWidth)/2,behavior:'smooth'});conta(i)}
    function some(){mexeu=true;dica.classList.add('off')}
    function centro(){var c=ul.scrollLeft+ul.clientWidth/2,b=0,d=1e9;its.forEach(function(e,k){var x=Math.abs(e.offsetLeft+e.offsetWidth/2-c);if(x<d){d=x;b=k}});return b}
    var mo=new MutationObserver(function(){mostra(at())});its.forEach(function(e){mo.observe(e,{attributes:true,attributeFilter:['class']})});
    ['touchstart','pointerdown','wheel'].forEach(function(ev){ul.addEventListener(ev,some,{passive:true})});
    ul.addEventListener('scroll',function(){clearTimeout(tm);tm=setTimeout(function(){if(!mexeu||Date.now()-prog<700)return;var i=centro();conta(i);if(i!==at())pick(i)},160)},{passive:true});
    var bs=nav.querySelectorAll('button');
    bs[0].addEventListener('click',function(){some();pick((at()-1+its.length)%its.length)});
    bs[1].addEventListener('click',function(){some();pick((at()+1)%its.length)});
    conta(at());
  }
})();

// menu do celular e tablet
(function(){var nv=document.querySelector('.nav'),b=nv&&nv.querySelector('.mn');if(!b)return;
  function fecha(){nv.classList.remove('abre');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Abrir menu')}
  b.addEventListener('click',function(){var a=!nv.classList.contains('abre');nv.classList.toggle('abre',a);b.setAttribute('aria-expanded',String(a));b.setAttribute('aria-label',a?'Fechar menu':'Abrir menu')});
  nv.querySelectorAll('#menu a').forEach(function(a){a.addEventListener('click',fecha)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')fecha()});
  document.addEventListener('click',function(e){if(!nv.contains(e.target))fecha()});
})();

// leitor de tela: abas dizem qual está ativa
(function(){
  function liga(ul,alvo){if(!ul)return;ul.setAttribute('role','tablist');
    [].slice.call(ul.children).forEach(function(li){var t=alvo(li);if(!t)return;if(t!==li)li.setAttribute('role','presentation');t.setAttribute('role','tab');
      function sinc(){t.setAttribute('aria-selected',li.classList.contains('on')?'true':'false')}
      sinc();new MutationObserver(sinc).observe(li,{attributes:true,attributeFilter:['class']})})}
  document.querySelectorAll('.cv-l').forEach(function(ul){liga(ul,function(li){return li.querySelector('button')})});
  liga(document.getElementById('tops'),function(li){return li.hasAttribute('data-t')?li:null});
  document.querySelectorAll('.palco .pf').forEach(function(ul){liga(ul,function(li){return li})});
})();

// medição: cliques no Raio-X (com a posição), WhatsApp e rolagem
(function(){var dl=window.dataLayer=window.dataLayer||[];
  function lugar(a){if(a.closest('.nav'))return'topo';if(a.closest('.sticky'))return'barra_fixa';if(a.closest('.hero'))return'abertura';if(a.closest('.conta'))return'calculadora';if(a.closest('#raiox'))return'final';var sc=a.closest('section[id]');return sc?sc.id:'outro'}
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');
    if(h.indexOf('/raio-x/')===0)dl.push({event:'clique_raiox',local:lugar(a)});
    else if(/wa\.me\//.test(h))dl.push({event:'clique_whatsapp',local:a.closest('footer')?'rodape':lugar(a)})},true);
  var marcas=[25,50,75,100],feito={};
  function rola(){var t=document.documentElement,p=Math.round((scrollY+innerHeight)/t.scrollHeight*100);
    marcas.forEach(function(m){if(p>=m-1&&!feito[m]){feito[m]=1;dl.push({event:'scroll_depth',pct:m})}});if(feito[100])removeEventListener('scroll',rola)}
  addEventListener('scroll',rola,{passive:true});
})();

