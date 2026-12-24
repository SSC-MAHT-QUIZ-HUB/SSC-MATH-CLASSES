const CACHE_NAME = 'ssc-math-quiz-v30';

self.addEventListener('install', (e) => { self.skipWaiting(); });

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
    display: inline-flex !important; align-items: center; justify-content: center;
    background: #facc15; color: #0f172a; padding: 4px 8px;
    border-radius: 6px; font-weight: 800; font-size: 12px;
    text-decoration: none; white-space: nowrap; flex-shrink: 0;
    box-shadow: 0 1px 4px rgba(0,0,0,0.4);
  }
  @media (max-width: 899px) {
    #auto-home-btn { padding: 4px 7px; font-size: 13px; }
    #auto-home-btn span { display: none; }
    body { padding-bottom: 68px !important; }
    .mob-bottom-bar {
      position: fixed !important; bottom: 0 !important; left: 0 !important; right: 0 !important;
      width: 100% !important; z-index: 9995 !important; background: #0f172a !important;
      padding: 6px !important; display: grid !important;
      grid-template-columns: repeat(4, 1fr) !important; gap: 4px !important;
      border-top: 1px solid #334155 !important;
    }
    .mob-bottom-bar button {
      width: 100% !important; min-width: 0 !important; padding: 9px 2px !important;
      font-size: 11px !important; white-space: nowrap !important;
      overflow: hidden !important; text-overflow: ellipsis !important;
    }
  }
  @media (min-width: 900px) {
    body.quiz-running { padding-right: 330px !important; }
    main, .container, [class*="container"], [class*="wrapper"] {
      max-width: 100% !important; width: 100% !important;
    }
    .desk-nav-overlay {
      position: fixed !important; top: 0 !important; right: 0 !important;
      left: auto !important; bottom: 0 !important; width: 325px !important;
      background: transparent !important; pointer-events: none !important;
      display: block !important; z-index: 9000 !important;
    }
    .desk-nav-card {
      pointer-events: auto !important; position: fixed !important;
      top: 0 !important; right: 0 !important; left: auto !important;
      transform: none !important; margin: 0 !important;
      width: 325px !important; max-width: 325px !important;
      height: 100vh !important; max-height: 100vh !important;
      border-radius: 0 !important; border-left: 2px solid #334155 !important;
      overflow-y: auto !important; display: flex !important; flex-direction: column !important;
    }
    .desk-nav-card > div:first-child button { display: none !important; }
    body.quiz-submitted .desk-nav-overlay { display: none !important; }
  }
</style>
<script>
  var navAutoOpened = false;
  function applyQuizFixes() {
    document.querySelectorAll('.home-back-btn').forEach(function(e) { e.remove(); });
    
    // चेक करें कि क्विज़ जमा (Submit) हो चुका है या नहीं
    var isResultPage = document.body.innerText.indexOf('ACCURACY') !== -1 || 
                       document.body.innerText.indexOf('Retake Quiz') !== -1;
    if (isResultPage) {
      document.body.classList.add('quiz-submitted');
      document.body.classList.remove('quiz-running');
    } else {
      document.body.classList.remove('quiz-submitted');
      document.body.classList.add('quiz-running');
    }

    var existingHome = Array.from(document.querySelectorAll('a, button')).find(function(el) {
      return el.id !== 'auto-home-btn' && el.textContent.indexOf('Home') !== -1;
    });
    if (!existingHome && !document.getElementById('auto-home-btn')) {
      var hiBtn = Array.from(document.querySelectorAll('button, span, div')).find(function(el) {
        return el.children.length === 0 && el.textContent.trim() === 'HI';
      });
      if (hiBtn && hiBtn.parentElement) {
        var homeLink = document.createElement('a');
        homeLink.id = 'auto-home-btn';
        homeLink.href = './index.html';
        homeLink.innerHTML = '🏠<span>&nbsp;Home</span>';
        var langBox = hiBtn.parentElement;
        langBox.style.display = 'inline-flex';
        langBox.style.alignItems = 'center';
        langBox.style.gap = '4px';
        langBox.insertBefore(homeLink, hiBtn);
      }
    }
    var nextBtn = Array.from(document.querySelectorAll('button')).find(function(b) {
      var t = b.textContent.trim();
      return t === 'अगला' || t.indexOf('Next') !== -1 || t.indexOf('Save') !== -1;
    });
    if (nextBtn && nextBtn.parentElement) {
      nextBtn.parentElement.classList.add('mob-bottom-bar');
    }
    var navTitle = Array.from(document.querySelectorAll('*')).find(function(el) {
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
    } else if (window.innerWidth >= 900 && !navAutoOpened && !isResultPage) {
      var toggleBtn = Array.from(document.querySelectorAll('button, div, span')).find(function(el) {
        return el.children.length === 0 && /\\d+\\s*\\/\\s*\\d+/.test(el.textContent.trim());
      });
      if (toggleBtn) {
        navAutoOpened = true;
        toggleBtn.click();
      }
    }
  }
  window.addEventListener('DOMContentLoaded', applyQuizFixes);
  setInterval(applyQuizFixes, 500);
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
