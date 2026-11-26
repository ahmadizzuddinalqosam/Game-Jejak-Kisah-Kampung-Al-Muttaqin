const CACHE_NAME = 'jejak-kebaikan-kampung-v3.5-cache';
const CORE_ASSETS = [
  "./",
  "./assets/badge-biji-subur.jpg",
  "./assets/badge-musholla.jpg",
  "./assets/badge-rumah.jpg",
  "./assets/badge-taman.jpg",
  "./assets/bin-ibadah.jpg",
  "./assets/bin-kebersihan.jpg",
  "./assets/chr-abi.jpg",
  "./assets/chr-alqosam.jpg",
  "./assets/chr-umi.jpg",
  "./assets/chr-zahra.jpg",
  "./assets/hero-anak.jpg",
  "./assets/hero-keluarga.jpg",
  "./assets/icon-512.png",
  "./assets/loc-musholla.jpg",
  "./assets/loc-rumah.jpg",
  "./assets/loc-studio.jpg",
  "./assets/loc-taman.jpg",
  "./assets/logo-reverse.png",
  "./assets/logo.jpg",
  "./assets/logo.png",
  "./assets/prop-alat-sholat.jpg",
  "./assets/prop-bola.jpg",
  "./assets/prop-buku-cerita.jpg",
  "./assets/prop-kendi-air.jpg",
  "./assets/prop-mushaf.jpg",
  "./assets/prop-piring-rapi.jpg",
  "./assets/prop-rak-sandal.jpg",
  "./assets/prop-sajadah.jpg",
  "./assets/prop-salam-rumah.jpg",
  "./assets/prop-siram-tanaman.jpg",
  "./assets/prop-tas-buku.jpg",
  "./assets/prop-tempat-sampah.jpg",
  "./assets/prop-tempat-tidur.jpg",
  "./assets/ui-biji.jpg",
  "./assets/ui-medali.jpg",
  "./assets/ui-piala.jpg",
  "./assets/world-map.jpg",
  "./index.html",
  "./manifest.webmanifest"
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(resp => {
      if (resp && resp.status === 200 && resp.type === 'basic') {
        const clone = resp.clone();
        caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
      }
      return resp;
    }).catch(() => caches.match('./index.html')))
  );
});
