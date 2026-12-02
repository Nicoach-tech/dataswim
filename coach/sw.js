/* DataSwim : service worker minimal, permet d'installer l'appli sur le téléphone avec son icône. */
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){});
