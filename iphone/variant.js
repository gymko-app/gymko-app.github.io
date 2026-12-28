/* Versione web: al posto del ponte Android ci sono le funzioni del browser. */
window.MESO={web:1,iphone:1};
(function(){
  var UA=navigator.userAgent,W=window.WEBX={ios:/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1),and:/Android/.test(UA),wait:null,lock:null,want:0};
  try{W.stand=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches}catch(e){W.stand=false}
  document.documentElement.classList.add('web');
  function dl(name,b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(a.href)},4000);window.__onSaved(true)}
  /* schermo acceso mentre scorre il recupero: su iPhone una pagina non può avvisare a schermo spento */
  function lock(){if(!W.want||Date.now()>W.want||document.hidden||!navigator.wakeLock||W.lock)return;navigator.wakeLock.request('screen').then(function(l){if(!W.want){l.release();return}W.lock=l;l.addEventListener('release',function(){W.lock=null})}).catch(function(){})}
  function unlock(){W.want=0;clearTimeout(W.lt);if(W.lock){try{W.lock.release()}catch(e){}W.lock=null}}
  document.addEventListener('visibilitychange',function(){if(!document.hidden){lock();try{window.__resume()}catch(e){}if(W.reg)W.reg.update().catch(function(){})}});
  window.AndroidBridge={
    saveFile:function(name,text){var ty=/\.html$/.test(name)?'text/html':/\.json$/.test(name)?'application/json':'text/plain',b=new Blob([text],{type:ty}),f=null;
      try{f=new File([b],name,{type:ty})}catch(e){}
      if((W.ios||W.and)&&f&&navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).then(function(){window.__onSaved(true)},function(e){if(e&&e.name==='AbortError')window.__onSaved(false);else dl(name,b)});
      else dl(name,b)},
    openFile:function(){var i=document.getElementById('webfile');if(!i){i=document.createElement('input');i.type='file';i.id='webfile';i.style.cssText='position:fixed;left:-999px;top:0;opacity:0';
        i.addEventListener('change',function(){var f=i.files&&i.files[0];if(!f)return;var r=new FileReader();r.onload=function(){window.__onOpened(String(r.result).split(',')[1]||'');i.value=''};r.readAsDataURL(f)});document.body.appendChild(i)}i.click()},
    timerStart:function(sec){W.want=Date.now()+(sec+90)*1000;clearTimeout(W.lt);W.lt=setTimeout(unlock,(sec+90)*1000);lock()},
    timerStop:unlock,
    setBarsColor:function(d,bg){var m=document.querySelector('meta[name=theme-color]');if(m)m.content=bg}
  };
  if('serviceWorker' in navigator&&location.protocol!=='file:')window.addEventListener('load',function(){
    var re=0;navigator.serviceWorker.addEventListener('controllerchange',function(){if(W.go&&!re){re=1;location.reload()}});
    navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(function(g){W.reg=g;
      /* una versione nuova già scaricata si applica alla riapertura, prima di iniziare a usare l'app */
      if(g.waiting&&navigator.serviceWorker.controller){W.go=1;g.waiting.postMessage('skip')}
      g.addEventListener('updatefound',function(){var n=g.installing;if(n)n.addEventListener('statechange',function(){if(n.state==='installed'){if(navigator.serviceWorker.controller){W.wait=n;if(window.__webUpd)window.__webUpd()}else if(window.__webOff)window.__webOff()}})})}).catch(function(){});
    if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().then(function(v){W.pers=v}).catch(function(){})});
})();
