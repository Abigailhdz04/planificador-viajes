/*
 * ngsw-worker 7.x intercepta también las peticiones a otros dominios y bloquea
 * el streaming de Firestore. Este listener se registra antes que el de Angular:
 * las peticiones externas van directas a la red y ngsw solo atiende las de la app.
 */
self.addEventListener('fetch', function (event) {
  if (new URL(event.request.url).origin !== self.location.origin) {
    event.stopImmediatePropagation();
  }
});

importScripts('./ngsw-worker.js');
