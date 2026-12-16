// Dernière mise à jour du service worker de l'ancien portail à la racine.
// La prochaine navigation utilisera le réseau. Aucun score n'est supprimé.
self.addEventListener('install', (event) => event.waitUntil(self.skipWaiting()))
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await self.clients.claim()
    await self.registration.unregister()
  })())
})
