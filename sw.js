// Revision Quiz moved to /LockInLah/. This worker replaces the old one, clears its caches and removes itself.
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(event){
  event.waitUntil((async function(){
    var keys=await caches.keys();
    await Promise.all(keys.map(function(k){return caches.delete(k)}));
    await self.registration.unregister();
    var list=await self.clients.matchAll({type:'window'});
    list.forEach(function(c){c.navigate('https://hub234jq.github.io/LockInLah/').catch(function(){})});
  })());
});
