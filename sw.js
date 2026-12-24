const CACHE_NAME = 'ssc-math-quiz-v27';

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
  #auto-home-btn {
    display: inline-flex; align-items: center; gap: 4px;
    background: #facc15; color: #0f172a; padding: 5px 10px;
    border-radius: 7px; font-weight: 800; font-size: 12px;
    text-decoration: none; flex-shrink: 0; margin-right: 8px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.35);
  }
  @media (min-width: 769px) {
    .desk-nav-overlay {
      justify-content: flex-end !important;
      align-items: stretch !important;
      padding: 0 !important;
    }
    .desk-nav-card {
      width: 350px !important;
      max-width: 35vw !important;
      height: 100vh !important;
      max-height: 100vh !important;
      margin: 0 !important;
      border-radius: 16px 0 0 16px !important;
      overflow-y: auto !important;
    }
  }
  @media (max-width: 768px) {
    body { padding-bottom: 74px !important; }
    .mob-bottom-bar {
      position: fixed !important; bottom: 0 !important; left: 0 !important; right: 0 !important;
      width: 100% !important; z-index: 9990 !important; background: #0f172a !important;
      padding: 8px 6px !important; display: flex !important; justify-content: space-between !important;
      gap: 5px !important; border-top: 1px solid #334155 !important;
    }
    .mob-bottom-bar button {
      flex: 1 1 0 !important; min-width: 0 !important; padding: 9px 4px !important;
      font-size: 11.5px !important; white-space: nowrap !important;
      overflow: hidden !important; text-overflow: ellipsis !important;
    }
  }
</style>
<script>
  function applyQuizFixes() {
    document.querySelectorAll('.home-back-btn').forEach(function(el) { el.remove(); });
    if (!document.getElementById('auto-home-btn')) {
      var homeLink = document.createElement('a');
      homeLink.id = 'auto-home-btn';
      homeLink.href = './index.html';
      homeLink.textContent = '🏠 Home';
      var langBtn = Array.from(document.querySelectorAll('button, span, div')).find(function(el) {
        var txt = el.textContent.trim();
        return el.children.length === 0 && (txt === 'HI' || txt === 'EN');
      });
      var topBar = langBtn ? (langBtn.parentElement.parentElement || langBtn.parentElement) : document.querySelector('header');
      if (topBar) {
        topBar.style.display = 'flex';
        topBar.style.alignItems = 'center';
        topBar.insertBefore(homeLink, topBar.firstChild);
      }
    }
    var nextBtn = Array.from(document.querySelectorAll('button')).find(function(b) {
      var t = b.textContent.trim();
      return t.indexOf('अगला') !== -1 || t.indexOf('Next') !== -1 || t.indexOf('Save') !== -1;
    });
    if (nextBtn && nextBtn.parentElement) {
      nextBtn.parentElement.classList.add('mob-bottom-bar');
    }
    var navTitle = Array.from(document.querySelectorAll('h1, h2, h3, div, span')).find(function(el) {
      return el.children.length === 0 && el.textContent.trim() === 'Question Navigator';
    });
    if (navTitle) {
      var card = navTitle.parentElement;
      while (card && card.parentElement && card.parentElement !== document.body) {
        if (window.getComputedStyle(card.parentElement).position === 'fixed') {
          card.classList.add('desk-nav-card');
          card.parentElement.classList.add('desk-nav-overlay');
          break;
        }
        card = card.parentElement;
      }
    }
  }
  window.addEventListener('DOMContentLoaded', applyQuizFixes);
  setInterval(applyQuizFixes, 700);
</script>
`;

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.pathname.endsWith('.html') && !url.pathname.endsWith('index.html')) {
    e.respondWith(
      fetch(e.request).then(async (res) => {
        let html = await res.text();
        html = html.replace('</body>', AUTO_UI_FIX + '</body>');
        return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      })
    );
  }
});
