const CACHE_NAME = 'ssc-math-quiz-v43';
self.addEventListener('install', (e) => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.pathname.endsWith('.html') && !url.pathname.endsWith('index.html')) {
    e.respondWith(fetch(e.request).then(async (res) => {
      const html = await res.text();
      return new Response(html + '<script src="./cbt.js"></script>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }));
  }
});
