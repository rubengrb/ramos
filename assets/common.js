// ===== Configuración rápida =====
// Estilo de los iconos de servicios: "A" círculo suave · "B" baldosa azul con punto ámbar · "C" icono suelto con filete ámbar
var ICON_STYLE = "A";
// Diseño del bloque de cada servicio: "A" editorial (recomendado) · "B" azul marino · "C" línea de tiempo
var CARD_STYLE = "A";
// Diseño de los formularios: "A" tarjeta con panel de compromisos (recomendado) · "B" por pasos · "C" una columna ejecutiva
var FORM_STYLE = "A";
// Reemplaza por tu número con código de país, sin + ni espacios. Ej.: 51999999999
var WHATSAPP = "51950111159";
// Enlace de tu calendario (Calendly, Google Calendar, Cal.com). Si lo dejas vacío, "Reservar 30 minutos" abre WhatsApp.
var AGENDA = "";
// Dominio de tu cuenta de analítica sin cookies (Plausible). Ej.: "tusitio.com". Vacío = sin medición.
var ANALYTICS_DOMAIN = "";
function track(n, p){ try{ if(window.plausible) window.plausible(n, p?{props:p}:undefined); }catch(e){} }
document.documentElement.classList.add('js');
document.documentElement.setAttribute('data-icons',String(ICON_STYLE).toLowerCase());
document.documentElement.setAttribute('data-cards',String(CARD_STYLE).toLowerCase());
document.documentElement.setAttribute('data-forms',String(FORM_STYLE).toLowerCase());
var EN=document.documentElement.lang==='en';
function T(es,en){ return EN?en:es; }
if(ANALYTICS_DOMAIN){ var s=document.createElement('script'); s.defer=true; s.setAttribute('data-domain',ANALYTICS_DOMAIN); s.src='https://plausible.io/js/script.js'; document.head.appendChild(s); window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}; }
(function(){
  var y = document.getElementById('y'); if(y) y.textContent = new Date().getFullYear();
  var wa = document.getElementById('waFloat');
  if(wa) wa.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(T("Hola Rubén, vi tu sitio y quiero conversar sobre un proyecto.","Hi Rubén, I saw your site and I would like to talk about a project."));
  var prog = document.getElementById('prog');
  function onScroll(){ var m = document.documentElement.scrollHeight - innerHeight; if(prog) prog.style.transform = 'scaleX(' + (m>0 ? Math.min(scrollY/m,1) : 0) + ')'; }
  addEventListener('scroll', onScroll, {passive:true}); onScroll();
  document.querySelectorAll('section h2').forEach(function(h){ if(!h.closest('.rv')) h.classList.add('rv'); });
  var els = document.querySelectorAll('.rv,.mv');
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){ var n=0; es.forEach(function(e){ if(e.isIntersecting){ var t=e.target; if(n>0&&!t.style.transitionDelay) t.style.transitionDelay=Math.min(n*90,360)+'ms'; n++; t.classList.add('in'); io.unobserve(t); if(t.style.transitionDelay) setTimeout(function(){ t.style.transitionDelay=''; },1500); } }); },{threshold:.12});
    els.forEach(function(e){ io.observe(e); });
  } else { els.forEach(function(e){ e.classList.add('in'); }); }
  document.querySelectorAll('[data-agenda]').forEach(function(a){
    a.href = AGENDA ? AGENDA : "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(a.getAttribute("data-msg") || T("Hola Rubén, quisiera reservar una conversación de 30 minutos.","Hi Rubén, I would like to book a 30-minute conversation."));
    a.target = '_blank'; a.rel = 'noopener';
  });
  document.addEventListener('click', function(e){ var t = e.target.closest && e.target.closest('[data-track]'); if(t) track(t.getAttribute('data-track')); });
})();

(function(){
  var root=document.documentElement;
  function cur(){return root.dataset.theme==='dark'?'dark':'light';}
  var nav=document.querySelector('nav.top .wrap');
  if(nav){
    var b=document.createElement('button'); b.type='button'; b.className='themebtn';
    b.innerHTML='<svg class="i-luna" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="i-sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    function label(){ b.setAttribute('aria-label', cur()==='dark' ? T('Cambiar a modo claro','Switch to light mode') : T('Cambiar a modo oscuro','Switch to dark mode')); b.setAttribute('title', b.getAttribute('aria-label')); }
    label();
    b.addEventListener('click',function(){
      var n=cur()==='dark'?'light':'dark'; root.dataset.theme=n;
      try{localStorage.setItem('rr-theme',n);}catch(e){}
      label(); window.dispatchEvent(new Event('themechange')); track('tema_'+n);
    });
    var cta=nav.querySelector('.btn'); nav.insertBefore(b,cta);
    var file=(location.pathname.split('/').pop()||'index.html'); if(!/\.html?$/.test(file)) file='index.html';
    var hash=location.hash||'';
    var urlEs=EN?'../'+file:file, urlEn=EN?file:'en/'+file;
    var lg=document.createElement('div'); lg.className='lang';
    lg.innerHTML='<button type="button" class="langbtn" aria-haspopup="true" aria-expanded="false" aria-label="'+T('Idioma','Language')+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9s1.3-6.4 3.9-9z"/></svg><b>'+(EN?'EN':'ES')+'</b><svg class="lch" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><ul class="langmenu" role="menu"><li role="none"><a role="menuitem" lang="es" hreflang="es" href="'+urlEs+hash+'" data-lang="es"'+(EN?'':' aria-current="true"')+'><span>Español (LATAM)</span>'+(EN?'':'<i aria-hidden="true">✓</i>')+'</a></li><li role="none"><a role="menuitem" lang="en" hreflang="en" href="'+urlEn+hash+'" data-lang="en"'+(EN?' aria-current="true"':'')+'><span>English (US)</span>'+(EN?'<i aria-hidden="true">✓</i>':'')+'</a></li></ul>';
    nav.insertBefore(lg,b);
    var lbtn=lg.querySelector('.langbtn');
    var langY=0;
    function setLang(o){ if(o) langY=window.pageYOffset; lg.classList.toggle('open',o); lbtn.setAttribute('aria-expanded',o?'true':'false'); }
    window.addEventListener('scroll',function(){ if(lg.classList.contains('open')&&Math.abs(window.pageYOffset-langY)>8) setLang(false); },{passive:true});
    lbtn.addEventListener('click',function(e){ e.stopPropagation(); setLang(!lg.classList.contains('open')); });
    document.addEventListener('click',function(e){ if(!lg.contains(e.target)) setLang(false); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&lg.classList.contains('open')){ setLang(false); lbtn.focus(); } });
    lg.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ try{localStorage.setItem('rr-lang',a.getAttribute('data-lang'));}catch(e){} track('idioma_'+a.getAttribute('data-lang')); }); });

    var hb=document.createElement('button'); hb.type='button'; hb.className='menubtn'; hb.setAttribute('aria-label',T('Abrir menú','Open menu')); hb.setAttribute('aria-expanded','false'); hb.setAttribute('aria-controls','mnav');
    hb.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path class="i-open" d="M4 7h16M4 12h16M4 17h16"/><path class="i-close" d="M6 6l12 12M18 6L6 18"/></svg>';
    nav.insertBefore(hb,cta);
    var navEl=nav.parentElement, links=nav.querySelector('ul');
    if(links){
      var panel=document.createElement('div'); panel.id='mnav'; panel.className='mnav'; panel.hidden=true;
      var la=links.querySelectorAll('a');
      var base=((la[0]&&la[0].getAttribute('href'))||'#servicios').split('#')[0];
      var IC={
        procesos:'<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H14a3 3 0 0 1 3 3v6.5"/>',
        code:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
        compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
        shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/>',
        check:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 14l2 2 4-4"/>',
        cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
        flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/>',
        build:'<path d="M3 21V6l8-3v18"/><path d="M7 9h.01M7 13h.01M7 17h.01"/><path d="M17 10c2.2 2.6 3.5 4.2 3.5 6a3.5 3.5 0 0 1-7 0c0-1.8 1.3-3.4 3.5-6z"/>',
        heart:'<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z"/><path d="M7 12h2l1.5-3 2 5 1.5-2H17"/>',
        bag:'<path d="M4 9l1.2-5h13.6L20 9"/><path d="M4 9a2.67 2.67 0 0 0 5.33 0 2.67 2.67 0 0 0 5.34 0A2.67 2.67 0 0 0 20 9"/><path d="M5.5 12v8h13v-8"/><path d="M10 20v-4.5h4V20"/>',
        leaf:'<path d="M12 21v-9"/><path d="M12 12c0-4 3-6.5 8-6.5 0 4-3 6.5-8 6.5z"/><path d="M12 15c0-3-2-5-7-5 0 3 2 5 7 5z"/>'
      };
      function ico(k){ return '<svg class="mi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>'; }
      var chev='<svg class="mch" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
      var groups=[
        {k:'svc',t:T('Servicios','Services'),all:[T('Ver todos los servicios','See all services'),base+'#servicios'],items:[['procesos',T('Mejora de procesos','Process improvement'),base+'#svc-procesos'],['code',T('Software a medida','Custom software'),base+'#svc-software'],['compass',T('Transformación digital','Digital transformation'),base+'#svc-transformacion'],['shield',T('Ciberseguridad','Cybersecurity'),base+'#svc-ciberseguridad'],['check',T('Dirección técnica de TI','Technical leadership'),base+'#svc-direccion'],['cap',T('Adopción y gobernanza','Adoption and governance'),base+'#svc-adopcion'],['flask',T('Demostraciones y pilotos','Demonstrations and pilots'),base+'#svc-demos']]},
        {k:'rub',t:T('Rubros','Sectors'),all:[T('Ver todos los rubros','See all sectors'),base+'#rubros'],items:[['build',T('Construcción','Construction'),'rubro-construccion.html'],['heart',T('Salud','Health'),'rubro-salud.html'],['cap',T('Educación','Education'),'rubro-educacion.html'],['bag',T('Comercio','Commerce'),'rubro-comercio.html'],['leaf',T('Agro','Agriculture'),'rubro-agro.html']]}
      ];
      var html='<div class="mscroll">', n=0;
      groups.forEach(function(g,i){
        var open=i===0;
        html+='<div class="mgrp'+(open?' open':'')+'" style="--i:'+(n++)+'"><button type="button" class="mrow" aria-expanded="'+open+'" aria-controls="mg-'+g.k+'"><span>'+g.t+'</span>'+chev+'</button><div class="mwrap"><ul class="msub" id="mg-'+g.k+'">';
        g.items.forEach(function(it,k){ html+='<li style="--j:'+k+'"><a href="'+it[2]+'" data-track="menu_'+g.k+'_'+it[2].replace(/[^a-z]+/gi,'_')+'">'+ico(it[0])+'<span>'+it[1]+'</span></a></li>'; });
        html+='<li style="--j:'+g.items.length+'"><a class="mall" href="'+g.all[1]+'">'+g.all[0]+' <span aria-hidden="true">→</span></a></li></ul></div></div>';
      });
      for(var q=2;q<la.length;q++){ html+='<a class="mlink" style="--i:'+(n++)+'" href="'+la[q].getAttribute('href')+'">'+la[q].textContent.trim()+'</a>'; }
      html+='</div><div class="mfoot" style="--i:'+n+'"></div>';
      panel.innerHTML=html;
      var mc=document.createElement('a'); mc.className='mcta'; mc.href=(cta&&cta.getAttribute('href'))||'#contacto'; mc.setAttribute('data-track','menu_cta'); mc.textContent=T('Conversemos','Let\'s talk'); panel.querySelector('.mfoot').appendChild(mc);
      panel.querySelectorAll('.mrow').forEach(function(btn){ btn.addEventListener('click',function(){
        var g=btn.parentElement, open=!g.classList.contains('open');
        panel.querySelectorAll('.mgrp').forEach(function(x){ x.classList.remove('open'); x.querySelector('.mrow').setAttribute('aria-expanded','false'); });
        if(open){ g.classList.add('open'); btn.setAttribute('aria-expanded','true'); }
        track('menu_grupo_'+btn.textContent.trim().toLowerCase());
      }); });
      navEl.appendChild(panel);
      var reduceM=matchMedia('(prefers-reduced-motion:reduce)').matches, tm=0;
      function setPanel(open){ clearTimeout(tm);
        if(open){ panel.hidden=false; void panel.offsetWidth; panel.classList.add('mopen'); }
        else { panel.classList.remove('mopen'); tm=setTimeout(function(){ if(!panel.classList.contains('mopen')) panel.hidden=true; }, reduceM?0:360); }
      }
      function setMenu(open){ if(open) navEl.style.setProperty('--nh',navEl.offsetHeight+'px'); document.documentElement.classList.toggle('menu-lock',open); setPanel(open); hb.setAttribute('aria-expanded',open?'true':'false'); hb.setAttribute('aria-label',open?T('Cerrar menú','Close menu'):T('Abrir menú','Open menu')); navEl.classList.toggle('menu-open',open); }
      hb.addEventListener('click',function(){ var o=!navEl.classList.contains('menu-open'); setMenu(o); track(o?'menu_abrir':'menu_cerrar'); });
      panel.addEventListener('click',function(e){ if(e.target.closest('a')) setMenu(false); });
      document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!panel.hidden){ setMenu(false); hb.focus(); } });
      document.addEventListener('click',function(e){ if(!panel.hidden && !navEl.contains(e.target)) setMenu(false); });
      matchMedia('(min-width:761px)').addEventListener('change',function(m){ if(m.matches) setMenu(false); });
    } else { hb.style.display='none'; }
    var wa=document.getElementById('waFloat');
    if(wa && !wa.querySelector('svg')){ wa.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5z"/><path d="M9.2 8.6c.2 2.6 3.6 6 6.2 6.2l1.1-1.3-2-1-.9.6a4.6 4.6 0 0 1-2.2-2.2l.6-.9-1-2z"/></svg><span class="wa-t">WhatsApp</span>'; }
    var contact=document.getElementById('contacto');
    if(wa && contact && 'IntersectionObserver' in window){ new IntersectionObserver(function(es){ wa.classList.toggle('wa-off',es[0].isIntersecting); },{threshold:.15}).observe(contact); }
  }
  var up=document.createElement('button'); up.type='button'; up.className='totop'; up.setAttribute('aria-label',T('Volver arriba','Back to top'));
  up.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  up.addEventListener('click',function(){ scrollTo({top:0}); var h=document.querySelector('nav.top a'); if(h) h.focus({preventScroll:true}); track('volver_arriba'); });
  document.body.appendChild(up);
  function chk(){ up.classList.toggle('on', scrollY>700); }
  addEventListener('scroll',chk,{passive:true}); chk();
})();

(function(){
  var a=document.getElementById('ccmail'), t=document.getElementById('ccmailt'); if(!a||!t) return;
  var u=['hola','rubenramos.pe'], m=u[0]+'@'+u[1];
  a.href='mailto:'+m+'?subject='+encodeURIComponent(T('Consulta desde tu sitio','Inquiry from your site')); t.textContent=m;
  a.target='_blank'; a.rel='noopener';
  a.addEventListener('click',function(e){ var w=null; try{ w=window.open(a.href,'_blank'); }catch(x){} if(w){ e.preventDefault(); try{ w.opener=null; }catch(x){} } });
  var wr=document.createElement('div'); wr.className='cwrap'; a.parentNode.insertBefore(wr,a); wr.appendChild(a); a.classList.add('has-cp');
  var b=document.createElement('button'); b.type='button'; b.className='cpmail';
  var okl=T('¡Copiado!','Copied!');
  var ICO='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>', OKI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'; b.innerHTML=ICO; var tm=null;
  b.setAttribute('aria-label',T('Copiar la dirección de correo','Copy the email address'));
  var tt=document.createElement('span'); tt.className='cptip'; tt.setAttribute('role','status'); tt.setAttribute('aria-live','polite'); wr.appendChild(tt);
  function done(){ b.classList.add('ok'); b.innerHTML=OKI; tt.textContent=okl; tt.classList.add('on'); clearTimeout(tm); tm=setTimeout(function(){ b.classList.remove('ok'); b.innerHTML=ICO; tt.classList.remove('on'); },2000); }
  function legacy(){ var x=document.createElement('textarea'); x.value=m; x.setAttribute('readonly',''); x.style.cssText='position:fixed;opacity:0;top:0'; document.body.appendChild(x); x.select(); try{ document.execCommand('copy'); done(); }catch(e){} document.body.removeChild(x); }
  b.addEventListener('click',function(){ if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(m).then(done,legacy); } else legacy(); });
  wr.appendChild(b);
})();

/* ===== Pie de página completo ===== */
(function(){
  var f=document.querySelector('footer'); if(!f) return;
  var base=EN?'../':'';
  var here=!!document.getElementById('servicios');
  var ix=here?'':'index.html';
  function L(h,t,x){ return '<li><a href="'+h+'"'+(x||'')+'>'+t+'</a></li>'; }
  var sv=[
    ['svc-procesos',T('Mejora de procesos','Process improvement')],
    ['svc-software',T('Software a medida','Custom software')],
    ['svc-transformacion',T('Transformación digital','Digital transformation')],
    ['svc-ciberseguridad',T('Ciberseguridad','Cybersecurity')],
    ['svc-direccion',T('Dirección técnica de TI','IT technical direction')],
    ['svc-adopcion',T('Adopción y gobernanza','Adoption and governance')],
    ['svc-demos',T('Demostraciones y pilotos','Demos and pilots')]
  ].map(function(a){ return L(ix+'#'+a[0],a[1]); }).join('');
  var se=[
    ['rubro-construccion.html',T('Construcción y saneamiento','Construction and sanitation')],
    ['rubro-salud.html',T('Salud','Health')],
    ['rubro-educacion.html',T('Educación','Education')],
    ['rubro-comercio.html',T('Comercio y retail','Commerce and retail')],
    ['rubro-agro.html','Agro']
  ].map(function(a){ return L(a[0],a[1]); }).join('');
  var si=[
    [ix+'#trabajo',T('Cómo trabajo','How I work')],
    [here?'#pienso':'problemas.html',T('Cómo pienso','How I think')],
    [ix+'#trayectoria',T('Trayectoria','Background')],
    [ix+'#preguntas',T('Preguntas frecuentes','FAQ')],
    ['alianzas.html',T('Alianzas','Partnerships')]
  ].map(function(a){ return L(a[0],a[1]); }).join('');
  var ic={
    li:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v5M8 8v.01M12 16v-5M12 13a2.5 2.5 0 0 1 5 0v3"/></svg>',
    wa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-.8.8a3.5 3.5 0 0 1-1.5-1.5l.8-.8-1-2L9 9.5z"/></svg>',
    ma:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    pin:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>'
  };
  var wam='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(T('Hola Rubén, vi tu sitio y quiero conversar sobre un proyecto.','Hi Rubén, I saw your site and I would like to talk about a project.'));
  var tel='+'+WHATSAPP.replace(/^(\d{2})(\d{3})(\d{3})(\d{3})$/,'$1 $2 $3 $4');
  f.className='sf';
  f.innerHTML=
   '<div class="sfw"><div class="sftop">'+
    '<div class="sfbr"><a class="sfbrand" href="'+(ix||'#')+'"><img class="bm" src="'+base+'logo.svg" alt="" width="34" height="34"><img class="bw" src="'+base+'marca-nombre.svg" alt="Rubén Ramos" width="102" height="40"></a>'+
    '<p>'+T('Especialista en transformación digital e inteligencia artificial. Te acompaño desde entender el problema hasta que la información sirva para decidir.','Digital transformation and AI specialist. I work with you from understanding the problem to having information you can decide with.')+'</p>'+
    '<div class="sfso"><a href="https://www.linkedin.com/in/rubengrb" target="_blank" rel="noopener" aria-label="LinkedIn" data-track="pie_linkedin">'+ic.li+'</a><a href="'+wam+'" target="_blank" rel="noopener" aria-label="WhatsApp" data-track="pie_whatsapp">'+ic.wa+'</a><a class="sfmail" href="'+ix+'#contacto" aria-label="'+T('Escribirme por correo','Email me')+'" data-track="pie_correo">'+ic.ma+'</a></div></div>'+
    '<nav class="sfc sf-sv" aria-label="'+T('Servicios','Services')+'"><h4>'+T('Servicios','Services')+'</h4><ul>'+sv+'</ul></nav>'+
    '<nav class="sfc" aria-label="'+T('Sectores','Sectors')+'"><h4>'+T('Sectores','Sectors')+'</h4><ul>'+se+'</ul></nav>'+
    '<nav class="sfc" aria-label="'+T('Sobre mí','About me')+'"><h4>'+T('Sobre mí','About me')+'</h4><ul>'+si+'</ul></nav>'+
    '<div class="sfc sf-ct"><h4>'+T('Contacto','Contact')+'</h4><ul>'+
     '<li><span class="sfi">'+ic.pin+'</span><span>'+T('Lima, Perú','Lima, Peru')+'</span></li>'+
     '<li><a class="sfmail" href="'+ix+'#contacto"><span class="sfi">'+ic.ma+'</span><span class="sfmt">'+T('Escríbeme','Email me')+'</span></a></li>'+
     '<li><a href="'+wam+'" target="_blank" rel="noopener"><span class="sfi">'+ic.wa+'</span><span class="sftel">'+tel+'</span></a></li></ul></div>'+
   '</div>'+
   '<div class="sfbt"><p>© <span id="y"></span> Rubén Ramos · '+T('Perú · Contenido personal.','Peru · Personal content.')+'</p>'+
   '<p><a href="privacidad.html">'+T('Privacidad','Privacy')+'</a><a href="alianzas.html">'+T('Alianzas','Partnerships')+'</a></p></div></div>';
  var u=['hola','rubenramos.pe'], m=u[0]+'@'+u[1];
  f.querySelectorAll('.sfmail').forEach(function(a){ a.href='mailto:'+m+'?subject='+encodeURIComponent(T('Consulta desde tu sitio','Inquiry from your site')); });
  var mt=f.querySelector('.sfmt'); if(mt) mt.textContent=m;
  var y=document.getElementById('y'); if(y) y.textContent=new Date().getFullYear();
  f.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="#"]'); if(!a) return;
    var id=a.getAttribute('href').slice(1);
    if(!id){ e.preventDefault(); scrollTo({top:0,behavior:'smooth'}); return; }
    var t=document.getElementById(id); if(!t) return;
    e.preventDefault(); t.scrollIntoView({behavior:'smooth',block:'start'});
    try{ history.replaceState(null,'','#'+id); }catch(_){}
  });
})();



/* ===== Formularios estándar (assets/forms.css): validación, pasos y envío ===== */
(function(){
  var forms=[].slice.call(document.querySelectorAll('form.fx-form')); if(!forms.length) return;
  var R=document.documentElement;
  function isB(){ return R.getAttribute('data-forms')==='b'; }
  function rowOf(el){ return el.closest('.fx-row'); }
  function contactOk(v){ return /^\S+@\S+\.\S+$/.test(v)||v.replace(/\D/g,'').length>=7; }
  function check(el,touch){
    var row=rowOf(el); if(!row) return true;
    var v=(el.value||'').trim(), msg=row.querySelector('.fx-msg'), ok=true, text='';
    if(el.required&&!v){ ok=false; text=T('Completa este campo.','Fill in this field.'); }
    else if(v&&el.getAttribute('data-kind')==='contact'&&!contactOk(v)){ ok=false; text=T('Escribe un correo o un número de WhatsApp.','Enter an email or a WhatsApp number.'); }
    var good=ok&&!!v&&!!touch&&el.required;
    row.classList.toggle('bad',!ok); row.classList.toggle('good',good);
    if(msg) msg.textContent=!ok?text:(good?T('Listo','Done'):'');
    el.setAttribute('aria-invalid',ok?'false':'true');
    return ok;
  }
  function fields(scope){ return [].slice.call(scope.querySelectorAll('input[required],textarea[required]')); }
  function stepOk(scope){ var first=null; fields(scope).forEach(function(el){ if(!check(el,true)&&!first) first=el; }); if(first){ first.focus(); return false; } return true; }
  forms.forEach(function(f,n){
    var steps=[].slice.call(f.querySelectorAll('.fx-step')), cur=0, last=steps.length-1, act=f.querySelector('.fx-act');
    f.querySelectorAll('.fx-msg').forEach(function(m,i){ m.id=(f.id||'fx'+n)+'-m'+i; var inp=m.parentNode.querySelector('input,textarea'); if(inp) inp.setAttribute('aria-describedby',m.id); });
    f.addEventListener('focusout',function(e){ var t=e.target; if(t.matches&&t.matches('input[required],textarea[required]')) check(t,true); });
    f.addEventListener('input',function(e){ var t=e.target, r=t.closest&&rowOf(t); if(r&&r.classList.contains('bad')) check(t,false); });
    var head=null;
    function show(i,go){
      cur=Math.max(0,Math.min(last,i));
      steps.forEach(function(s,k){ s.classList.toggle('cur',k===cur); });
      f.classList.toggle('fx-first',cur===0); f.classList.toggle('fx-last',cur===last);
      if(head){
        head.querySelector('.fx-count').textContent=T('Paso ','Step ')+(cur+1)+T(' de ',' of ')+steps.length;
        head.querySelectorAll('.fx-bar i').forEach(function(b,k){ b.classList.toggle('on',k<=cur); });
        head.querySelector('.fx-stt').textContent=steps[cur].getAttribute('data-title')||'';
      }
      if(go&&isB()){
        var card=f.closest('.fx'), r=card.getBoundingClientRect();
        if(r.top<80||r.top>innerHeight*.6) window.scrollTo({top:scrollY+r.top-90});
        var x=steps[cur].querySelector('input:not([type=radio]):not([type=hidden]),textarea,select'); if(x&&x.offsetParent) x.focus({preventScroll:true});
      }
    }
    if(steps.length>1){
      head=document.createElement('div'); head.className='fx-head';
      head.innerHTML='<span class="fx-count" aria-live="polite"></span><div class="fx-bar" aria-hidden="true">'+steps.map(function(){return '<i></i>';}).join('')+'</div><strong class="fx-stt"></strong>';
      var top=f.querySelector('.fx-top'); f.insertBefore(head,top?top.nextSibling:f.firstChild);
      var nav=document.createElement('div'); nav.className='fx-nav';
      nav.innerHTML='<button type="button" class="fx-alt fx-back"></button><button type="button" class="fx-go fx-next"></button>';
      nav.querySelector('.fx-back').textContent=T('Atrás','Back'); nav.querySelector('.fx-next').textContent=T('Siguiente','Next');
      act.insertBefore(nav,act.firstChild);
      nav.querySelector('.fx-back').addEventListener('click',function(){ show(cur-1,true); });
      nav.querySelector('.fx-next').addEventListener('click',function(){ if(stepOk(steps[cur])) show(cur+1,true); });
    }
    show(0,false);
    // Se ejecuta antes que el envío de cada página: valida y, en el diseño por pasos, avanza con Enter.
    f.addEventListener('submit',function(e){
      if(isB()&&steps.length>1&&cur<last){ e.preventDefault(); e.stopImmediatePropagation(); if(stepOk(steps[cur])) show(cur+1,true); return; }
      var bad=null,at=0; steps.forEach(function(s,k){ fields(s).forEach(function(el){ if(!check(el,true)&&!bad){ bad=el; at=k; } }); });
      if(bad){ e.preventDefault(); e.stopImmediatePropagation(); if(isB()&&steps.length>1) show(at,false); bad.focus(); }
    },true);
    f.addEventListener('reset',function(){ setTimeout(function(){
      f.querySelectorAll('.fx-row').forEach(function(r){ r.classList.remove('bad','good'); var m=r.querySelector('.fx-msg'); if(m) m.textContent=''; });
      if(steps.length>1) show(0,false);
    },0); });
  });

  // Envío común: correo (FormSubmit) con WhatsApp como alternativa.
  window.fxSend=function(f,o){
    var st=f.querySelector('.fstat'), wa=f.querySelector('.fx-wa'), btn=f.querySelector('.fx-send'), label=btn.textContent;
    function href(){ return 'https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(o.wa(f)); }
    wa.href=href();
    f.addEventListener('input',function(){ wa.href=href(); });
    wa.addEventListener('click',function(){ wa.href=href(); track('formulario_whatsapp',{form:f.id}); });
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(f._honey&&f._honey.value) return;
      track('enviar_formulario',{form:f.id});
      btn.disabled=true; btn.textContent=T('Enviando…','Sending…'); st.className='fstat'; st.textContent='';
      var d=o.data(f); d._subject=o.subject; d._template='table'; d._captcha='false';
      var rp=o.reply&&o.reply(f), em=rp&&rp.match(/[^\s,;<>]+@[^\s,;<>]+\.[^\s,;<>]+/); if(em) d._replyto=em[0];
      fetch('https://formsubmit.co/ajax/hola@rubenramos.pe',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)})
        .then(function(r){ return r.json().catch(function(){return {};}).then(function(j){ if(!r.ok||j.success==='false'||j.success===false) throw new Error('x'); }); })
        .then(function(){ st.className='fstat ok'; st.textContent=T('Listo, recibí tu mensaje. Te respondo por el medio que dejaste.','Done, I received your message. I will reply through the channel you left.'); f.reset(); wa.href=href(); track('formulario_ok',{form:f.id}); })
        .catch(function(){ st.className='fstat err'; st.textContent=T('No pude enviarlo. Inténtalo de nuevo o escríbeme por WhatsApp con el botón de abajo.','The message could not be sent. Try again or write to me on WhatsApp with the button below.'); track('formulario_error',{form:f.id}); })
        .then(function(){ btn.disabled=false; btn.textContent=label; });
    });
  };
})();


/* ===== Cuestionario "¿Por dónde empezar?": una pregunta a la vez ===== */
(function(){
  var f=document.getElementById('diag'), out=document.getElementById('diagOut'); if(!f||!out) return;
  var fs=[].slice.call(f.querySelectorAll('fieldset')); if(fs.length<2) return;
  var cur=0, last=fs.length-1, ptr=false, timer=0;
  f.classList.add('qz');
  var head=document.createElement('div'); head.className='qz-head';
  head.innerHTML='<div class="qz-bar" aria-hidden="true">'+fs.map(function(){return '<i></i>';}).join('')+'</div><span class="qz-cnt" aria-live="polite"></span>';
  f.insertBefore(head,f.firstChild);
  var nav=document.createElement('div'); nav.className='qz-nav';
  nav.innerHTML='<button type="button" class="qz-back"></button><button type="button" class="btn ghost qz-next" hidden></button>';
  f.insertBefore(nav,out);
  var back=nav.querySelector('.qz-back'), next=nav.querySelector('.qz-next');
  back.textContent=T('← Atrás','← Back');
  fs.forEach(function(x){ x.setAttribute('tabindex','-1'); });
  function answered(i){ return !!fs[i].querySelector('input:checked'); }
  function show(i,go){
    cur=Math.max(0,Math.min(last,i)); clearTimeout(timer);
    fs.forEach(function(x,k){ x.classList.toggle('cur',k===cur); });
    head.querySelectorAll('.qz-bar i').forEach(function(b,k){ b.classList.toggle('on',k<=cur); });
    head.querySelector('.qz-cnt').textContent=T('Pregunta ','Question ')+(cur+1)+T(' de ',' of ')+fs.length;
    back.hidden=cur===0;
    next.textContent=cur===last?T('Ver mi resultado','See my result'):T('Siguiente','Next');
    next.className='btn qz-next'+(cur===last?'':' ghost'); next.hidden=!answered(cur);
    if(go){
      var r=f.getBoundingClientRect(); if(r.top<80||r.top>innerHeight*.6) scrollTo({top:scrollY+r.top-90});
      fs[cur].focus({preventScroll:true});
    }
  }
  function advance(){ if(!answered(cur)) return; if(cur<last) show(cur+1,true); else f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event('submit',{cancelable:true})); }
  f.addEventListener('pointerdown',function(){ ptr=true; },true);
  f.addEventListener('keydown',function(){ ptr=false; },true);
  f.addEventListener('change',function(e){
    if(!e.target.matches||!e.target.matches('input[type=radio]')) return;
    next.hidden=false;
    if(ptr){ clearTimeout(timer); timer=setTimeout(advance,280); }
  });
  next.addEventListener('click',advance);
  back.addEventListener('click',function(){ show(cur-1,true); });
  // resultado: oculta las preguntas y ofrece volver a empezar
  new MutationObserver(function(){
    if(!out.querySelector('h3')||f.classList.contains('qz-done')) return;
    f.classList.add('qz-done');
    var again=document.createElement('button'); again.type='button'; again.className='qz-again'; again.textContent=T('Volver a empezar','Start over');
    out.firstChild.appendChild(again);
    again.addEventListener('click',function(){
      f.reset(); out.textContent=''; f.classList.remove('qz-done'); show(0,true);
    });
    var r=f.getBoundingClientRect(); if(r.top<80||r.top>innerHeight*.6) scrollTo({top:scrollY+r.top-90});
  }).observe(out,{childList:true});
  show(0,false);
})();

/* ===== Configuración guardada en el panel (admin.html) ===== */
(function(){
  var KEY='rr-cfg', R=document.documentElement;
  function ok(v,list){ v=String(v||'').toLowerCase(); return list.indexOf(v)>-1?v:''; }

  /* Titular de la portada: B = cinco mensajes que rotan, cada uno con su párrafo */
  var HROT=false;
  function heroRot(on){
    var hero=document.querySelector('.herotxt'); if(!hero) return;
    var h1=hero.querySelector('h1'), lead=hero.querySelector('.lead'); if(!h1||!lead) return;
    if(!on){ if(hero._hr) hero._hr(); return; }
    if(hero._hr) return;
    var F=[
     [T("¿Tu equipo pierde tiempo entre papeles, Excel y <span class=\"hl\">sistemas que no se hablan?</span>","Is your team losing time between paper, Excel and <span class=\"hl\">systems that don't talk to each other?</span>"),T("Ordeno cómo se trabaja hoy, construyo la herramienta que hace falta y capacito a tu gente para que la use. Sin cambiar todo de golpe.","I organize how work is done today, build the tool you need and train your people to use it. Without changing everything at once.")],
     [T("Si resuelves lo mismo cada mes, el problema no está en tu equipo. <span class=\"hl\">Está en cómo se trabaja.</span>","If you solve the same thing every month, the problem isn't your team. <span class=\"hl\">It's how the work is done.</span>"),T("Empiezo por entender el proceso y encontrar la causa. A veces la solución es ordenar, no comprar tecnología.","I start by understanding the process and finding the cause. Sometimes the solution is to organize, not to buy technology.")],
     [T("Empieza con una conversación sin costo. <span class=\"hl\">Si hay algo que mejorar, lo hacemos por etapas.</span>","Start with a no-cost conversation. <span class=\"hl\">If there is something to improve, we do it in stages.</span>"),T("Me cuentas tu caso, te digo qué veo y por dónde empezar. Tú decides si seguimos, y cada etapa termina con algo que puedes ver.","You tell me your case, I tell you what I see and where to start. You decide whether we continue, and each stage ends with something you can see.")],
     [T("Que tu equipo trabaje con claridad y <span class=\"hl\">tus decisiones se apoyen en datos confiables.</span>","Let your team work with clarity and <span class=\"hl\">your decisions rest on reliable data.</span>"),T("Coordino a tus áreas para que cada dato tenga responsable y llegue a quien decide. Así la información sirve para actuar.","I coordinate your areas so every piece of data has an owner and reaches whoever decides. That way the information is useful for action.")],
     [T("De un proceso que depende de personas a <span class=\"hl\">una solución que tu equipo sí usa.</span>","From a process that depends on people to <span class=\"hl\">a solution your team actually uses.</span>"),T("Diseño y construyo la solución contigo y acompaño a tu gente para que la adopte. Uso inteligencia artificial donde aporta valor.","I design and build the solution with you and support your people so they adopt it. I use artificial intelligence where it adds value.")]
    ];
    var o1=h1.innerHTML, o2=lead.innerHTML;
    var wrap=document.createElement('div'), stack=document.createElement('div'), live=document.createElement('div'), dots=document.createElement('div');
    stack.className='hstack'; live.className='hlive'; dots.className='hdots'; dots.setAttribute('role','group'); dots.setAttribute('aria-label',T('Mensajes de la portada','Home messages'));
    hero.insertBefore(wrap,h1); wrap.appendChild(stack); wrap.appendChild(dots);
    stack.appendChild(live); live.appendChild(h1); live.appendChild(lead);
    F.forEach(function(f){ var g=document.createElement('div'); g.className='hghost'; g.setAttribute('aria-hidden','true'); g.innerHTML='<p class="hg1">'+f[0]+'</p><p class="lead">'+f[1]+'</p>'; stack.appendChild(g); });
    var bs=F.map(function(_,i){ var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label',T('Mensaje ','Message ')+(i+1)); b.innerHTML='<span></span>'; b.addEventListener('click',function(){ go(i,i>idx?1:-1); }); dots.appendChild(b); return b; });
    var idx=0, timer=null, paused=false, still=matchMedia('(prefers-reduced-motion:reduce)').matches;
    function paint(i){ idx=i; h1.innerHTML=F[i][0]; lead.innerHTML=F[i][1]; bs.forEach(function(b,k){ if(k===i) b.setAttribute('aria-current','true'); else b.removeAttribute('aria-current'); }); }
    function go(i,dir){ if(i===idx) return; dir=dir||1; restart(); if(still){ paint(i); return; } live.style.setProperty('--dx',(-dir*14)+'px'); live.classList.add('hout'); setTimeout(function(){ paint(i); live.style.transition='none'; live.style.setProperty('--dx',(dir*14)+'px'); void live.offsetWidth; live.style.transition=''; live.classList.remove('hout'); },400); }
    function step(d){ go((idx+d+F.length)%F.length,d); }
    function tick(){ if(paused||document.hidden) return; step(1); }
    function restart(){ clearInterval(timer); if(!still&&HROT) timer=setInterval(tick,7000); }
    function pause(){ paused=true; } function resume(){ paused=false; }
    ['mouseenter','focusin','touchstart'].forEach(function(e){ wrap.addEventListener(e,pause,{passive:true}); });
    ['mouseleave','focusout'].forEach(function(e){ wrap.addEventListener(e,resume); });
    wrap.addEventListener('touchend',function(){ setTimeout(resume,4000); },{passive:true});
    var sx=0, sy=0, sw=false;
    stack.addEventListener('touchstart',function(e){ var t=e.touches[0]; sx=t.clientX; sy=t.clientY; sw=true; },{passive:true});
    stack.addEventListener('touchend',function(e){ if(!sw) return; sw=false; var t=e.changedTouches[0], dx=t.clientX-sx, dy=t.clientY-sy; if(Math.abs(dx)>40 && Math.abs(dx)>Math.abs(dy)*1.5){ step(dx<0?1:-1); } },{passive:true});
    stack.addEventListener('touchcancel',function(){ sw=false; },{passive:true});
    wrap.addEventListener('keydown',function(e){ if(e.key==='ArrowRight'){ step(1); e.preventDefault(); } else if(e.key==='ArrowLeft'){ step(-1); e.preventDefault(); } });
    var last=-1; try{ last=parseInt(localStorage.getItem('rr-hero-last'),10); }catch(e){}
    var st=Math.floor(Math.random()*F.length); if(st===last) st=(st+1+Math.floor(Math.random()*(F.length-1)))%F.length;
    try{ localStorage.setItem('rr-hero-last',String(st)); }catch(e){}
    paint(st); restart(); track('hero_msg',{n:st+1});
    hero.querySelectorAll('.acts a').forEach(function(a){ a.addEventListener('click',function(){ track('hero_cta',{n:idx+1,cta:a.getAttribute('data-track')||''}); }); });
    hero._rs=restart;
    var sint=hero.querySelector('.sint');
    hero._hr=function(){ clearInterval(timer); hero.insertBefore(h1,wrap); hero.insertBefore(lead,sint?sint.nextSibling:wrap); h1.innerHTML=o1; lead.innerHTML=o2; wrap.remove(); hero._hr=null; };
  }
  function apply(c){
    if(!c||typeof c!=='object') return;
    var i=ok(c.iconStyle,['a','b','c']); if(i){ ICON_STYLE=i.toUpperCase(); R.setAttribute('data-icons',i); }
    var k=ok(c.cardStyle,['a','b','c']); if(k){ CARD_STYLE=k.toUpperCase(); R.setAttribute('data-cards',k); }
    if(typeof c.heroRotate==='boolean') HROT=c.heroRotate;
    var ht=ok(c.heroTemplate,['a','b','c']); if(ht) R.setAttribute('data-ht',ht);
    var pl=ok(c.palette,['a','b','c','d','e','f','g','h','i','j','k']); if(pl) R.setAttribute('data-palette',pl);
    var hs=ok(c.heroStyle,['a','b']); if(hs){ R.setAttribute('data-hero',hs); heroRot(hs==='b'); var hh=document.querySelector('.herotxt'); if(hh&&hh._rs) hh._rs(); }
    var nv=ok(c.navStyle,['a','b','c']); if(nv){ if(nv==='c'){ R.setAttribute('data-nav','b'); R.setAttribute('data-btn','a'); } else { R.setAttribute('data-nav',nv); R.removeAttribute('data-btn'); } }
    var ft=ok(c.fontStyle,['a','b']); if(ft) R.setAttribute('data-font',ft);
    var fm=ok(c.formStyle,['a','b','c']); if(fm){ FORM_STYLE=fm.toUpperCase(); R.setAttribute('data-forms',fm); }
    if(typeof c.whatsapp==='string' && /^\d{8,15}$/.test(c.whatsapp) && c.whatsapp!==WHATSAPP){
      var old=WHATSAPP; WHATSAPP=c.whatsapp;
      document.querySelectorAll('a[href*="wa.me/"]').forEach(function(a){ a.href=a.href.replace('wa.me/'+old,'wa.me/'+WHATSAPP); });
      var t=document.querySelector('.sftel'); if(t) t.textContent='+'+WHATSAPP.replace(/^(\d{2})(\d{3})(\d{3})(\d{3})$/,'$1 $2 $3 $4');
    }
    if(typeof c.agenda==='string' && /^(https:\/\/.+)?$/.test(c.agenda.trim())){
      AGENDA=c.agenda.trim();
      document.querySelectorAll('[data-agenda]').forEach(function(a){
        a.href = AGENDA ? AGENDA : "https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(a.getAttribute("data-msg")||T("Hola Rubén, quisiera reservar una conversación de 30 minutos.","Hi Rubén, I would like to book a 30-minute conversation."));
      });
    }
  }
  try{ apply(JSON.parse(localStorage.getItem(KEY)||'null')); }catch(e){}
  if(!(window.claude&&window.claude.use)){
    /* Fuera de Claude (GitHub Pages): la configuración vive en config.json */
    try{ fetch((EN?'../':'')+'config.json',{cache:'no-cache'}).then(function(r){ return r.ok?r.json():null; }).then(function(c){
      if(!c||typeof c!=='object') return; apply(c);
      try{ localStorage.setItem(KEY,JSON.stringify(c)); }catch(e){}
    }).catch(function(){}); }catch(e){}
    return;
  }
  function plain(r){ if(!r) return null; var d=(typeof r.data==='function')?r.data():(r.data!==undefined?r.data:r); if(r.exists===false||(typeof r.exists==='function'&&!r.exists())) return null; return d&&typeof d==='object'?d:null; }
  window.claude.use('db').then(function(db){
    if(!db) return;
    return Promise.resolve(db.doc('config/site').get()).then(function(r){
      var c=plain(r); if(!c) return; apply(c);
      try{ localStorage.setItem(KEY,JSON.stringify(c)); }catch(e){}
    });
  }).catch(function(){});
})();

/* Enlace al panel: solo lo ve el dueño del sitio */
(function(){
  if(!(window.claude&&window.claude.use)) return;
  window.claude.use('user').then(function(u){
    if(!u||!u.isOwner()) return;
    var p=document.querySelector('footer.sf .sfbt p+p'); if(!p||p.querySelector('.sfadm')) return;
    var a=document.createElement('a'); a.className='sfadm'; a.href=(EN?'../':'')+'admin.html'; a.textContent=T('Panel','Admin'); a.setAttribute('data-track','pie_panel');
    p.appendChild(a);
  }).catch(function(){});
})();

/* Llegada a una sección desde otra página: salto directo, sin recorrer toda la página */
(function(){
  if(location.hash.length<2){
    /* Sin sección: la página nueva empieza arriba, también cuando el visor conserva el desplazamiento de la anterior */
    var nv=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0])||{};
    if(nv.type&&nv.type!=='navigate') return;
    var hh=document.documentElement, moved=false;
    ['touchstart','wheel','keydown','mousedown'].forEach(function(ev){ addEventListener(ev,function(){ moved=true; },{passive:true,once:true}); });
    function top0(){ if(moved) return; hh.style.scrollBehavior='auto'; try{ document.body.scrollIntoView({block:'start',behavior:'instant'}); }catch(e){ scrollTo(0,0); } setTimeout(function(){ hh.style.scrollBehavior=''; },100); }
    top0(); addEventListener('load',top0); setTimeout(top0,350);
    return;
  }
  var h=document.documentElement, id; try{ id=decodeURIComponent(location.hash.slice(1)); }catch(e){ return; }
  h.style.scrollBehavior='auto';
  function go(){ var t=document.getElementById(id); if(t) t.scrollIntoView(); }
  go();
  addEventListener('load',function(){ go(); setTimeout(function(){ h.style.scrollBehavior=''; },200); });
  setTimeout(function(){ h.style.scrollBehavior=''; },3000);
})();

/* Movimiento: iconos que se dibujan, subrayado que se traza y barra superior que se oculta al bajar */
(function(){
  var nav=document.querySelector('nav.top'), root=document.documentElement;
  if(nav){
    var ly=scrollY, tk=false, hold=false, ht=0;
    function keep(){ hold=true; nav.classList.remove('nav-hide'); clearTimeout(ht); ht=setTimeout(release,450); }
    function release(){ clearTimeout(ht); hold=false; ly=Math.max(0,scrollY); }
    document.addEventListener('click',function(e){ var a=e.target.closest&&e.target.closest('a[href*="#"]'); if(!a) return; var h=a.getAttribute('href')||''; var i=h.indexOf('#'); if(i<0||h.length<2) return; var p=h.slice(0,i); if(p&&p!==location.pathname.split('/').pop()&&p!=='./') return; keep(); },true);
    addEventListener('hashchange',keep);
    if(location.hash.length>1){ keep(); addEventListener('load',keep); }
    ['wheel','touchstart'].forEach(function(n){ addEventListener(n,function(){ if(hold) release(); },{passive:true}); });
    addEventListener('keydown',function(e){ if(hold&&/^(ArrowDown|ArrowUp|PageDown|PageUp|End|Home| )$/.test(e.key)) release(); });
    function chk(){
      tk=false; var y=Math.max(0,scrollY), d=y-ly;
      if(hold){ nav.classList.remove('nav-hide'); ly=y; clearTimeout(ht); ht=setTimeout(release,350); return; }
      if(root.classList.contains('menu-lock')||nav.querySelector('.lang.open')||nav.matches(':focus-within')||y<90){ nav.classList.remove('nav-hide'); ly=y; return; }
      if(d>8){ nav.classList.add('nav-hide'); ly=y; } else if(d<-8){ nav.classList.remove('nav-hide'); ly=y; }
    }
    addEventListener('scroll',function(){ if(!tk){ tk=true; requestAnimationFrame(chk); } },{passive:true});
  }
  var sics=document.querySelectorAll('.sico');
  sics.forEach(function(s){ var k=0; s.querySelectorAll('path,circle,rect,line,polyline,polygon,ellipse').forEach(function(p){ p.setAttribute('pathLength','1'); p.setAttribute('data-d',''); p.style.setProperty('--k',k++); }); });
  function on(el){ el.classList.add(el.classList.contains('sico')?'ico-in':'in'); }
  if('IntersectionObserver' in window){
    var io2=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ on(e.target); io2.unobserve(e.target); } }); },{threshold:.6});
    sics.forEach(function(s){ io2.observe(s); });
  } else { sics.forEach(on); }
})();

/* Subtítulos del video: se crean desde assets/video/subtitulos.js */
(function(){
  var lg=document.documentElement.lang==='en'?'en':'es';
  document.querySelectorAll('video[data-vtt]').forEach(function(v){
    if(!window.VTT||!window.VTT[lg]) return;
    try{
      var t=document.createElement('track'); t.kind='captions'; t.srclang=lg; t.label=lg==='en'?'English':'Español'; t.default=true;
      t.src=URL.createObjectURL(new Blob([window.VTT[lg]],{type:'text/vtt'})); v.appendChild(t);
    }catch(e){}
  });
})();

/* Transición entre páginas: sale con un panel de marca y la nueva página lo retira */
(function(){
  var root=document.documentElement, RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function reveal(){
    if(!root.classList.contains('pt-cover')) return;
    if(RM){ root.classList.remove('pt-cover'); return; }
    var ready=new Promise(function(r){ if(document.readyState==='complete') r(); else addEventListener('load',function(){ r(); }); });
    var fonts=(document.fonts&&document.fonts.ready)?document.fonts.ready.catch(function(){}):Promise.resolve();
    Promise.all([ready,fonts]).then(function(){ requestAnimationFrame(function(){ setTimeout(function(){
      root.classList.remove('pt-cover'); root.classList.add('pt-reveal');
      setTimeout(function(){ root.classList.remove('pt-reveal'); },600);
    },220); }); });
  }
  if(document.prerendering){
    document.addEventListener('prerenderingchange',function(){ try{ if(sessionStorage.getItem('pt')){ sessionStorage.removeItem('pt'); root.classList.add('pt-cover'); reveal(); } }catch(e){} });
  } else reveal();
  setTimeout(function(){ root.classList.remove('pt-cover'); },4600);
  addEventListener('pageshow',function(e){ if(e.persisted) root.classList.remove('pt-leave','pt-cover','pt-reveal'); });
  if(RM) return;
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    var a=e.target.closest&&e.target.closest('a[href]'); if(!a) return;
    if((a.target&&a.target!=='_self')||a.hasAttribute('download')) return;
    var u; try{ u=new URL(a.href,location.href); }catch(_){ return; }
    if(u.origin!==location.origin||!/(\.html?|\/)$/.test(u.pathname)) return;
    if(u.pathname===location.pathname&&u.search===location.search) return;
    e.preventDefault();
    try{ sessionStorage.setItem('pt','1'); }catch(_){}
    root.classList.add('pt-leave');
    setTimeout(function(){ location.href=u.href; },340);
    setTimeout(function(){ root.classList.remove('pt-leave'); },3500);
  });
})();

/* Recargar deslizando hacia abajo desde el inicio de la página, como en el celular */
(function(){
  if(!('ontouchstart' in window)) return;
  var root=document.documentElement, el=null, y0=0, x0=0, dy=0, on=false, busy=false;
  var ARROW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v12M6 11l6 6 6-6"/></svg>';
  var SPIN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v4h-4"/></svg>';
  function mk(){ el=document.createElement('div'); el.id='ptr'; el.setAttribute('aria-hidden','true'); el.innerHTML=ARROW; document.body.appendChild(el); }
  function skip(t){ return t.closest&&t.closest('input,textarea,select,video,[contenteditable],.mscroll,.langmenu,iframe'); }
  document.addEventListener('touchstart',function(e){
    if(busy||e.touches.length!==1||scrollY>0||root.classList.contains('menu-lock')||skip(e.target)){ on=false; return; }
    y0=e.touches[0].clientY; x0=e.touches[0].clientX; dy=0; on='wait';
  },{passive:true});
  document.addEventListener('touchmove',function(e){
    if(!on||busy) return;
    var t=e.touches[0], d=t.clientY-y0;
    if(on==='wait'){
      if(d<-4||Math.abs(t.clientX-x0)>Math.abs(d)+6){ on=false; return; }
      if(d<8) return;
      if(scrollY>0){ on=false; return; }
      on=true; if(!el) mk(); el.innerHTML=ARROW; el.classList.remove('snap','spin'); el.classList.add('on');
    }
    if(e.cancelable) e.preventDefault();
    dy=Math.max(0,d);
    var off=Math.min(dy*.5,96), p=Math.min(1,off/48);
    el.style.opacity=Math.min(1,p*1.3); el.style.transform='translateY('+(off-50)+'px)'; el.firstChild.style.transform='rotate('+(p*180)+'deg)';
  },{passive:false});
  function end(){
    if(on!==true){ on=false; return; }
    on=false; el.classList.remove('on'); el.classList.add('snap');
    if(Math.min(dy*.5,96)>=48){
      busy=true; el.innerHTML=SPIN; el.classList.add('spin'); el.style.opacity=1; el.style.transform='translateY(22px)';
      setTimeout(function(){
        try{ sessionStorage.setItem('pt','1'); }catch(e){}
        root.classList.add('pt-leave');
        setTimeout(function(){ location.reload(); },340);
      },450);
    } else { el.style.opacity=0; el.style.transform='translateY(-60px)'; }
  }
  document.addEventListener('touchend',end,{passive:true});
  document.addEventListener('touchcancel',end,{passive:true});
})();

;(function(){
  var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)');
  function box(d){return d.querySelector(':scope>div')}
  function stop(d){if(d._a){d._a.onfinish=null;d._a.cancel();d._a=null}}
  var DUR=400,EASE='cubic-bezier(.45,.05,.25,1)';
  function abrir(d){
    stop(d); d.classList.remove('closing'); d.open=true;
    var b=box(d); if(!b||(rm&&rm.matches)||!b.animate)return;
    var h=b.getBoundingClientRect().height,pb=getComputedStyle(b).paddingBottom; b.style.overflow='hidden';
    d._a=b.animate([{height:'0px',paddingBottom:'0px',opacity:0},{height:h+'px',paddingBottom:pb,opacity:1}],{duration:DUR,easing:EASE});
    d._a.onfinish=function(){b.style.overflow='';d._a=null};
  }
  function cerrar(d){
    if(!d.open)return; stop(d);
    var b=box(d); if(!b||(rm&&rm.matches)||!b.animate){d.open=false;return}
    d.classList.add('closing'); var h=b.getBoundingClientRect().height,pb=getComputedStyle(b).paddingBottom; b.style.overflow='hidden';
    d._a=b.animate([{height:h+'px',paddingBottom:pb,opacity:1},{height:'0px',paddingBottom:'0px',opacity:0}],{duration:DUR,easing:EASE});
    d._a.onfinish=function(){d.open=false;d.classList.remove('closing');b.style.overflow='';d._a=null};
  }
  document.addEventListener('click',function(e){
    var s=e.target.closest&&e.target.closest('.det summary'); if(!s)return;
    var d=s.parentNode; e.preventDefault();
    if(d.open&&!d.classList.contains('closing')){cerrar(d)}
    else{abrir(d)}
  });
})();

/* Mismo destino sin ancla (p. ej. el nombre en la portada): sube al inicio sin recargar */
(function(){
  var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function norm(x){return x.replace(/index\.html?$/,'')}
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    var a=e.target.closest&&e.target.closest('a[href]'); if(!a) return;
    if((a.target&&a.target!=='_self')||a.hasAttribute('download')) return;
    var u; try{ u=new URL(a.href,location.href); }catch(_){ return; }
    if(u.origin!==location.origin||u.hash||norm(u.pathname)!==norm(location.pathname)||u.search!==location.search) return;
    e.preventDefault();
    window.scrollTo({top:0,behavior:RM?'auto':'smooth'});
    try{ history.replaceState(null,'',location.pathname+location.search); }catch(_){}
  },true);
})();

/* ===== WhatsApp: el botón flotante abre una tarjeta con el enlace directo ===== */
(function(){
  var wa=document.getElementById('waFloat'); if(!wa||typeof WHATSAPP==='undefined') return;
  var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var num=String(WHATSAPP).replace(/\D/g,''), pretty=num.replace(/^(\d{2})(\d{3})(\d{3})(\d{3})$/,'+$1 $2 $3 $4');
  var st=document.createElement('style');
  st.textContent=
   '.wacard{position:fixed;right:18px;bottom:78px;z-index:60;width:min(320px,calc(100vw - 32px));background:#fff;color:#0B1F36;border:1px solid #D5DDE5;border-radius:18px;overflow:hidden;box-shadow:0 16px 40px rgba(11,31,54,.3);font-family:Plus Jakarta Sans,system-ui,sans-serif;font-size:1rem;line-height:1.45;text-align:left;opacity:0;transform:translateY(12px) scale(.97);transform-origin:100% 100%;pointer-events:none;visibility:hidden}'+
   '.wacard.on{opacity:1;transform:none;pointer-events:auto;visibility:visible}'+
   '@media(prefers-reduced-motion:no-preference){.wacard{transition:opacity .22s ease,transform .3s cubic-bezier(.3,1.25,.5,1),visibility 0s .3s}.wacard.on{transition:opacity .22s ease,transform .3s cubic-bezier(.3,1.25,.5,1),visibility 0s}'+
   '.wacard.on .wc-h{animation:wcin .4s .05s cubic-bezier(.3,.7,.2,1) both}.wacard.on .wc-b{animation:wcin .4s .14s cubic-bezier(.3,.7,.2,1) both}.wacard.on .wc-f{animation:wcin .4s .22s cubic-bezier(.3,.7,.2,1) both}@keyframes wcin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}'+
   '.wacard .wc-r{transition:transform .25s cubic-bezier(.3,.7,.2,1),box-shadow .25s,border-color .25s,background-color .25s}.wacard .wc-r:hover{transform:translateY(-2px);box-shadow:0 8px 18px rgba(31,170,89,.22);border-color:#1FAA59;background:#ECFAF1}.wacard .wc-go{transition:transform .25s}.wacard .wc-r:hover .wc-go{transform:translateX(3px)}}'+
   '.wacard .wc-h{background:#1FAA59;color:#fff;padding:18px 48px 20px 18px;position:relative}'+
   '.wacard .wc-h b{display:flex;align-items:center;gap:10px;font-size:1.1rem;font-weight:700;line-height:1.2}'+
   '.wacard .wc-h b svg{width:26px;height:26px;flex:none}'+
   '.wacard .wc-h p{margin:10px 0 0;font-size:.97rem;line-height:1.5;color:#fff;max-width:none}'+
   '.wacard .wc-x{position:absolute;right:8px;top:10px;width:44px;height:44px;border:0;background:transparent;color:#fff;cursor:pointer;border-radius:12px;display:grid;place-items:center}'+
   '.wacard .wc-x:hover{background:rgba(255,255,255,.2)}'+
   '.wacard .wc-x svg{width:20px;height:20px}'+
   '.wacard .wc-b{padding:14px 16px}'+
   '.wacard .wc-r{display:flex;gap:12px;align-items:center;min-height:68px;padding:12px 14px;border:1px solid #BFE9CF;background:#F4FCF7;border-radius:14px;color:inherit;text-decoration:none}'+
   '.wacard .wc-a{width:46px;height:46px;border-radius:50%;background:#25D366;color:#fff;display:grid;place-items:center;flex:none;position:relative}'+
   '.wacard .wc-a svg{width:27px;height:27px}'+
   '.wacard .wc-a::after{content:"";position:absolute;right:0;bottom:0;width:12px;height:12px;border-radius:50%;background:#25D366;border:2.5px solid #fff;box-sizing:border-box}'+
   '.wacard .wc-t{display:block;min-width:0}.wacard .wc-t b{display:block;font-size:1.06rem;font-weight:700;line-height:1.2;color:#0B1F36}.wacard .wc-t small{display:block;font-size:.9rem;color:#4A5663;margin-top:2px}'+
   '.wacard .wc-go{margin-left:auto;width:22px;height:22px;color:#1FAA59;flex:none}'+
   '.wacard .wc-f{border-top:1px solid #E4EAF0;text-align:center;font-size:.85rem;color:#4A5663;padding:11px}'+
   ':root[data-theme=dark] .wacard{background:#112238;color:#E8EEF5;border-color:#243A52}'+
   ':root[data-theme=dark] .wacard .wc-r{background:rgba(31,168,85,.12);border-color:rgba(31,168,85,.45)}'+
   ':root[data-theme=dark] .wacard .wc-t b{color:#E8EEF5}:root[data-theme=dark] .wacard .wc-t small,:root[data-theme=dark] .wacard .wc-f{color:#A9B7C6}:root[data-theme=dark] .wacard .wc-f{border-color:#243A52}:root[data-theme=dark] .wacard .wc-a::after{border-color:#112238}'+
   '.wa.wa-off~.wacard,html.menu-lock .wacard{display:none}'+
   '@media(prefers-reduced-motion:no-preference){.wa::after{content:"";position:absolute;inset:0;border-radius:50%;pointer-events:none;animation:wapulse 4.5s ease-out 1.5s infinite}@keyframes wapulse{0%{box-shadow:0 0 0 0 rgba(37,211,102,.5)}32%,100%{box-shadow:0 0 0 20px rgba(37,211,102,0)}}.wa[aria-expanded=true]::after{animation:none}}'+
   'html:root:root[data-theme] .wa{background:#25D366;color:#fff}'+
   'html:root:root[data-theme] .wa{transition:background-color .35s ease,transform .35s cubic-bezier(.3,.7,.2,1),box-shadow .35s ease,opacity .2s}@media(hover:hover){html:root:root[data-theme] .wa:not(.wa-off):hover{background:#22C55E;transform:translateY(-2px) scale(1.05);box-shadow:0 12px 26px rgba(0,0,0,.3)}}'+
   'html:root:root .wa{width:64px;height:64px}html:root:root .wa svg{width:36px;height:36px}html:root:root .wacard{bottom:96px}'+
   '@media(max-width:760px){html:root:root .wa{width:60px;height:60px}html:root:root .wa svg{width:34px;height:34px}html:root:root .wacard{right:16px;bottom:calc(88px + env(safe-area-inset-bottom))}}';
  document.head.appendChild(st);
  var ic='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5z"/><path d="M9.2 8.6c.2 2.6 3.6 6 6.4 6.2l1.3-1.4-2-1-.9.9c-1-.4-2-1.4-2.4-2.4l.9-.9-1-2z"/></svg>';
  var c=document.createElement('div'); c.className='wacard'; c.id='wacard'; c.setAttribute('role','dialog'); c.setAttribute('aria-label',T('Escríbeme por WhatsApp','Message me on WhatsApp'));
  c.innerHTML='<div class="wc-h"><button type="button" class="wc-x" aria-label="'+T('Cerrar','Close')+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><b>'+ic+T('Escríbeme por WhatsApp','Message me on WhatsApp')+'</b><p>'+T('Cuéntame qué problema quieres resolver y te respondo con los siguientes pasos.','Tell me which problem you want to solve and I will reply with the next steps.')+'</p></div>'+
   '<div class="wc-b"><a class="wc-r" href="'+wa.href+'" target="_blank" rel="noopener" data-track="whatsapp_tarjeta"><span class="wc-a">'+ic+'</span><span class="wc-t"><b>Rubén Ramos</b><small>'+pretty+'</small></span><svg class="wc-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></a></div>'+
   '<div class="wc-f">'+T('Te respondo en 24 horas','I reply within 24 hours')+'</div>';
  wa.insertAdjacentElement('afterend',c);
  wa.setAttribute('aria-haspopup','dialog'); wa.setAttribute('aria-controls','wacard'); wa.setAttribute('aria-expanded','false');
  var close=c.querySelector('.wc-x'), link=c.querySelector('.wc-r');
  function set(o,focus){ c.classList.toggle('on',o); wa.setAttribute('aria-expanded',o?'true':'false'); if(o){ link.focus({preventScroll:true}); } else if(focus){ wa.focus({preventScroll:true}); } }
  wa.removeAttribute('href'); wa.setAttribute('role','button'); wa.setAttribute('tabindex','0'); wa.style.cursor='pointer';
  wa.addEventListener('click',function(e){ e.preventDefault(); set(!c.classList.contains('on'),true); });
  wa.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); set(!c.classList.contains('on'),true); } });
  close.addEventListener('click',function(){ set(false,true); });
  link.addEventListener('click',function(){ setTimeout(function(){ set(false,false); },200); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&c.classList.contains('on')) set(false,true); });
  document.addEventListener('click',function(e){ if(c.classList.contains('on')&&!c.contains(e.target)&&!wa.contains(e.target)) set(false,false); });
})();

;(function(){var S='#servicios .svc,.demo.dmo,.pkg,a.ccard,#rubros .rubro';document.addEventListener('pointermove',function(e){var t=e.target&&e.target.closest&&e.target.closest(S);if(!t)return;var r=t.getBoundingClientRect();t.style.setProperty('--mx',(e.clientX-r.left)+'px');t.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true})})();
