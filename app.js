(function(){
 var c=window.SITE||{},d=document,$=function(i){return d.getElementById(i)};
 var S={get:function(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
 // Filtre par activité
 var bs=d.querySelectorAll('.bar button');
 bs.forEach(function(b){b.addEventListener('click',function(){var n=0;bs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
  d.querySelectorAll('.op').forEach(function(o){var ok=b.dataset.f==='all'||o.dataset.acts.split(' ').indexOf(b.dataset.f)>-1;o.hidden=!ok;if(ok)n++});
  $('count').textContent=n+(n>1?' opérateurs affichés':' opérateur affiché')})});
 // Calculateur : montre toujours la perte possible
 var o=$('odd'),m=$('stake'),out=$('res');
 if(o){var eur=new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'});
  var up=function(){var a=parseFloat(o.value.replace(',','.')),b=parseFloat(m.value.replace(',','.'));
   if(!(a>1)||!(b>0)){out.textContent='Saisissez une cote supérieure à 1 et une mise supérieure à 0.';return}
   out.innerHTML='Probabilité implicite : <b>'+(100/a).toFixed(1).replace('.',',')+' %</b><br>Pari perdu : <b>−'+eur.format(b)+'</b><br>Pari gagné : <b>'+eur.format(a*b)+'</b> versés, dont votre mise de '+eur.format(b)};
  o.addEventListener('input',up);m.addEventListener('input',up);up()}
 // Âge : simple déclaration, le contenu reste présent dans la page
 var ag=$('age');
 if(ag&&ag.showModal&&!S.get('age18')){ag.showModal();ag.addEventListener('cancel',function(e){e.preventDefault()});
  $('age-y').onclick=function(){S.set('age18',1);ag.close()};
  $('age-n').onclick=function(){$('age-q').hidden=true;$('age-r').hidden=false};
  $('age-b').onclick=function(){$('age-r').hidden=true;$('age-q').hidden=false}}
 // Mesure Google : rien n'est chargé avant un accord explicite
 var ids=[c.ads,c.ga].filter(Boolean),on=false;window.dataLayer=window.dataLayer||[];
 function gtag(){dataLayer.push(arguments)}
 function load(){if(on||!ids.length)return;on=true;
  gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  gtag('consent','update',{ad_storage:'granted',analytics_storage:'granted',ad_user_data:'granted',ad_personalization:'denied'});
  var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(ids[0]);d.head.appendChild(s);
  gtag('js',new Date());ids.forEach(function(i){gtag('config',i,{allow_ad_personalization_signals:false})})}
 var bn=$('consent');
 if(bn){var v=S.get('consent'),fresh=v&&Date.now()-v.t<15552000000;
  if(fresh&&v.ok)load();else if(!fresh)bn.hidden=false;
  var pick=function(ok){var was=on;S.set('consent',{ok:ok,t:Date.now()});bn.hidden=true;
   if(ok)load();else{d.cookie.split(';').forEach(function(k){k=k.split('=')[0].trim();if(/^_g/.test(k)){var h=location.hostname.replace(/^www\./,'');[';domain=.'+h,''].forEach(function(x){d.cookie=k+'=;path=/;max-age=0'+x})}});if(was)location.reload()}};
  $('c-y').onclick=function(){pick(true)};$('c-n').onclick=function(){pick(false)};
  $('c-open').onclick=function(){bn.hidden=false}}
 d.addEventListener('click',function(e){var a=e.target.closest('a[data-op]');if(!a||!on)return;
  gtag('event','clic_operateur',{operateur:a.dataset.op});if(c.ads&&c.label)gtag('event','conversion',{send_to:c.ads+'/'+c.label})});
})();
