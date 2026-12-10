self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('push',function(e){
  var d={};
  try{d=e.data?e.data.json():{}}catch(x){d={body:e.data?e.data.text():''}}
  var tab=d.tab||'Fol';
  e.waitUntil(self.registration.showNotification(d.title||'SamSaarthi',{
    body:d.body||'',tag:d.tag,icon:'icon-192.png',badge:'icon-192.png',
    data:{tab:tab,url:'./?tab='+tab}
  }));
});
self.addEventListener('notificationclick',function(e){
  e.notification.close();
  var d=e.notification.data||{},tab=d.tab||'Fol',url=d.url||'./?tab='+tab;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){
    for(var i=0;i<cs.length;i++){if('focus' in cs[i]){cs[i].postMessage({go:tab});return cs[i].focus()}}
    return self.clients.openWindow(url);
  }));
});
