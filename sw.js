const CACHE_NAME = 'ssc-math-quiz-v26';

self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

const AUTO_UI_FIX = `
<style>
  /* Home बटन (मोबाइल और डेस्कटॉप दोनों के लिए) */
  .home-back-btn {
    position: fixed; top: 10px; left: 10px; z-index: 99999;
    background: #facc15; color: #0f172a; padding: 6px 12px;
    border-radius: 8px; font-weight: 800; font-size: 13px;
    text-decoration: none; box-shadow: 0 2px 8px rgba(0,0,0,0.4);
    display: inline-flex; align-items: center; gap: 5px;
  }

  /* केवल डेस्कटॉप (लैपटॉप/कंप्यूटर) पर Right Side Navigator */
  @media (min-width: 769px) {
    [id*="navigator"], [class*="navigator"] {
      justify-content: flex-end !important; align-items: stretch !important; padding: 0 !important;
    }
    [id*="navigator"] > div, [class*="navigator"] > div {
      height: 100dvh !important; max-height: 100dvh !important;
      width: 310px !important; max-width: 35vw !important;
      border-radius: 16px 0 0 16px !important; margin: 0 !important; overflow-y: auto !important;
    }
  }

  /* केवल मोबाइल पर नीचे Save & Next बटन सेट करना */
  @media (max-width: 768px) {
    body { padding-bottom: 75px !important; }
    footer, [class*="footer"], [class*="bottom"] {
      position: fixed !important; bottom: 0 !important; left: 0 !important; right: 0 !important;
      width: 100% !important; z-index: 9998 !important; background: #0f172a !important;
      padding: 8px 10px !important; display: flex !important; justify-content: space-between !important; gap: 6px !important;
    }
    footer button, [class*="footer"] button, [class*="bottom"] button {
      padding: 8px 10px !important; font-size: 12px !important; flex: 1 !important; white-space: nowrap !important;
    }
  }
</style>
<a href="./index.html" class="home-back-btn">🏠 Home</a>
`;

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.pathname.includes('group_d_part_') && url.pathname.endsWith('.html')) {
    e.respondWith(
      fetch(e.request).then(async (res) => {
        let html = await res.text();
        html = html.replace('</body>', AUTO_UI_FIX + '</body>');
        return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      })
    );
  }
});
