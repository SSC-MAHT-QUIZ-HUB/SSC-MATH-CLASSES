const CACHE_NAME = 'ssc-math-quiz-v40';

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
  #auto-home-btn, .tb-top-tool {
    display: inline-flex !important; align-items: center; justify-content: center;
    padding: 4px 8px; border-radius: 6px; font-weight: 800; font-size: 12px;
    text-decoration: none; white-space: nowrap; flex-shrink: 0; cursor: pointer; border: none;
  }
  #auto-home-btn { background: #facc15; color: #0f172a; box-shadow: 0 1px 4px rgba(0,0,0,0.4); }
  .tb-top-tool { background: #334155; color: #f8fafc; border: 1px solid #475569; margin-left: 4px; }
  .tb-top-tool:hover { background: #475569; }
  #tb-inst-screen {
    position: fixed; inset: 0; z-index: 999999; background: #0f172a; color: #f8fafc;
    display: flex; flex-direction: column; font-family: system-ui, sans-serif;
  }
  .tb-inst-head {
    background: #1e1b4b; padding: 14px 18px; border-bottom: 3px solid #facc15;
    display: flex; justify-content: space-between; align-items: center; font-weight: 900;
  }
  .tb-inst-body {
    flex: 1; overflow-y: auto; padding: 18px; max-width: 820px; margin: 0 auto; width: 100%; line-height: 1.6;
  }
  .tb-inst-card {
    background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 16px; margin-bottom: 14px;
  }
  .tb-legend { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-top: 10px; font-size: 13px; }
  .tb-dot { display: inline-block; width: 14px; height: 14px; border-radius: 4px; margin-right: 6px; vertical-align: middle; }
  .tb-inst-foot {
    background: #1e293b; padding: 14px 18px; border-top: 1px solid #334155;
    display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px;
  }
  #tb-start-btn {
    background: #16a34a; color: #fff; border: none; padding: 11px 22px; border-radius: 8px;
    font-weight: 900; font-size: 14px; cursor: pointer; opacity: 0.5; pointer-events: none;
  }
  #tb-start-btn.ready { opacity: 1; pointer-events: auto; }
  #tb-calc-box {
    position: fixed; top: 55px; right: 15px; z-index: 99995; width: 230px;
    background: #1e293b; border: 2px solid #facc15; border-radius: 12px;
    padding: 10px; box-shadow: 0 10px 25px rgba(0,0,0,0.6); display: none;
  }
  #tb-calc-disp {
    width: 100%; background: #0f172a; color: #4ade80; border: 1px solid #334155;
    border-radius: 6px; padding: 8px; text-align: right; font-size: 18px; font-weight: 800; margin-bottom: 8px;
  }
  .tb-calc-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; }
  .tb-calc-grid button {
    padding: 10px 0; background: #334155; color: #fff; border: none; border-radius: 6px;
    font-weight: 800; font-size: 14px; cursor: pointer;
  }
  .tb-calc-grid button.op { background: #4f46e5; }
  .tb-calc-grid button.eq { background: #16a34a; grid-column: span 2; }
  #tb-q-bar {
    display: flex; align-items: center; justify-content: space-between;
    background: #1e293b; border: 1px solid #334155; border-radius: 8px;
    padding: 6px 12px; margin-bottom: 10px; font-size: 12px; color: #e2e8f0;
  }
  .tb-marks { display: flex; gap: 6px; font-weight: 800; }
  .tb-plus { background: rgba(34,197,94,0.2); color: #4ade80; padding: 2px 7px; border-radius: 4px; }
  .tb-minus { background: rgba(239,68,68,0.2); color: #f87171; padding: 2px 7px; border-radius: 4px; }
  .tb-qtimer { font-weight: 800; color: #38bdf8; }
  #tb-nav-summary {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px;
    background: #0f172a; padding: 8px; border-radius: 8px; margin: 8px 0;
    text-align: center; font-size: 11px; font-weight: 700; border: 1px solid #334155;
  }
  #tb-nav-summary span { display: block; font-size: 15px; font-weight: 900; }
  #tb-side-submit {
    width: 100%; margin-top: auto; padding: 12px; background: #16a34a;
    color: #fff; border: none; border-radius: 8px; font-weight: 900; font-size: 14px; cursor: pointer;
  }
  @media (max-width: 899px) {
    #auto-home-btn { padding: 4px 7px; font-size: 13px; }
    #auto-home-btn span { display: none; }
    body { padding-bottom: 68px !important; }
    .mob-bottom-bar {
      position: fixed !important; bottom: 0 !important; left: 0 !important; right: 0 !important;
      width: 100% !important; z-index: 9995 !important; background: #0f172a !important;
      padding: 6px !important; display: grid !important; grid-template-columns: repeat(4, 1fr) !important;
      gap: 4px !important; border-top: 1px solid #334155 !important;
    }
    .mob-bottom-bar button {
      width: 100% !important; min-width: 0 !important; padding: 9px 2px !important;
      font-size: 11px !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important;
    }
  }
  @media (min-width: 900px) {
    body.quiz-running.tb-nav-docked { padding-right: 335px !important; }
    body.quiz-running main,
    body.quiz-running .container { max-width: 100% !important; width: 100% !important; }
    .desk-nav-overlay {
      position: fixed !important; top: 0 !important; right: 0 !important; left: auto !important;
      bottom: 0 !important; width: 330px !important; background: transparent !important;
      pointer-events: none !important; display: block !important; z-index: 9000 !important;
    }
    .desk-nav-card {
      pointer-events: auto !important; position: fixed !important; top: 0 !important; right: 0 !important;
      left: auto !important; bottom: 0 !important; transform: none !important; margin: 0 !important;
      width: 330px !important; max-width: 330px !important; height: 100vh !important; max-height: 100vh !important;
      border-radius: 0 !important; border-left: 2px solid #facc15 !important;
      overflow-y: auto !important; display: flex !important; flex-direction: column !important;
      background: #0f172a !important;
    }
    .desk-nav-card > div:first-child button { display: none !important; }
    body.quiz-submitted .desk-nav-overlay,
    body.quiz-submitted .desk-nav-card { display: none !important; }
  }
</style>
<div id="tb-inst-screen">
  <div class="tb-inst-head">
    <span>🎓 SSC MATH CLASSES • CBT EXAM PORTAL</span>
    <a href="./index.html" style="color:#facc15;text-decoration:none;font-size:13px;">🏠 Home</a>
  </div>
  <div class="tb-inst-body">
    <h2 style="margin-top:0;color:#facc15;">सामान्य निर्देश (General Instructions)</h2>
    <div class="tb-inst-card">
      <p style="margin:0 0 8px;">1. प्रत्येक सही उत्तर के लिए <b>+1.0 अंक</b> और गलत उत्तर के लिए <b>-0.33 नकारात्मक अंक</b> लागू होंगे।</p>
      <p style="margin:0 0 8px;">2. ऊपर दिए गए भाषा बटन (<b>HI / EN / BN</b>) से किसी भी समय भाषा बदल सकते हैं।</p>
      <p style="margin:0;">3. गणना के लिए <b>🧮</b> और पूरी स्क्रीन के लिए <b>⛶</b> बटन का उपयोग करें।</p>
    </div>
    <div class="tb-inst-card">
      <b>प्रश्न पैलेट के रंगों का अर्थ:</b>
      <div class="tb-legend">
        <div><span class="tb-dot" style="background:#16a34a;"></span>उत्तर दिया गया (Answered)</div>
        <div><span class="tb-dot" style="background:#eab308;"></span>चिह्नित (Marked)</div>
        <div><span class="tb-dot" style="background:#334155;"></span>अनुत्तरित (Unattempted)</div>
        <div><span class="tb-dot" style="border:2px solid #6366f1;"></span>वर्तमान प्रश्न (Current)</div>
      </div>
    </div>
  </div>
  <div class="tb-inst-foot">
    <label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;">
      <input type="checkbox" id="tb-agree-chk" onchange="document.getElementById('tb-start-btn').classList.toggle('ready', this.checked)" />
      मैंने सभी निर्देश पढ़ लिए हैं और परीक्षा शुरू करने के लिए तैयार हूँ।
    </label>
    <button id="tb-start-btn" onclick="startCBTTest()">I am ready to begin →</button>
  </div>
</div>
<div id="tb-calc-box">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:12px;font-weight:800;color:#facc15;">
    <span>🧮 Calculator</span>
    <span style="cursor:pointer;color:#f87171;" onclick="document.getElementById('tb-calc-box').style.display='none'">✖</span>
  </div>
  <input id="tb-calc-disp" type="text" readonly value="0" />
  <div class="tb-calc-grid">
    <button onclick="calcIn('7')">7</button><button onclick="calcIn('8')">8</button><button onclick="calcIn('9')">9</button><button class="op" onclick="calcIn('/')">÷</button>
    <button onclick="calcIn('4')">4</button><button onclick="calcIn('5')">5</button><button onclick="calcIn('6')">6</button><button class="op" onclick="calcIn('*')">×</button>
    <button onclick="calcIn('1')">1</button><button onclick="calcIn('2')">2</button><button onclick="calcIn('3')">3</button><button class="op" onclick="calcIn('-')">-</button>
    <button onclick="calcClr()">C</button><button onclick="calcIn('0')">0</button><button onclick="calcIn('.')">.</button><button class="op" onclick="calcIn('+')">+</button>
    <button class="eq" onclick="calcEq()">=</button>
  </div>
</div>
<script>
  var navAutoOpened = false, lastQ = '', qSec = 0, testStarted = false;
  setInterval(function() { if (testStarted) qSec++; }, 1000);
  function startCBTTest() {
    testStarted = true; qSec = 0;
    var inst = document.getElementById('tb-inst-screen');
    if (inst) inst.style.display = 'none';
  }
  function toggleFullScreen() {
    if (!document.fullscreenElement) { document.documentElement.requestFullscreen().catch(function(){}); }
    else { document.exitFullscreen().catch(function(){}); }
  }
  function calcIn(v) {
    var d = document.getElementById('tb-calc-disp');
    d.value = (d.value === '0' || d.value === 'Error') ? v : d.value + v;
  }
  function calcClr() { document.getElementById('tb-calc-disp').value = '0'; }
  function calcEq() {
    var d = document.getElementById('tb-calc-disp');
    try { d.value = Function('"use strict";return (' + d.value + ')')(); } catch(e) { d.value = 'Error'; }
  }
  function applyTestbookUI() {
    var inst = document.getElementById('tb-inst-screen');
    var instVisible = inst && window.getComputedStyle(inst).display !== 'none';
    var isResultPage = document.body.innerText.indexOf('ACCURACY') !== -1 || document.body.innerText.indexOf('Retake Quiz') !== -1;
    if (isResultPage) {
      document.body.classList.add('quiz-submitted');
      document.body.classList.remove('quiz-running', 'tb-nav-docked');
      if (inst) inst.style.display = 'none';
      return;
    }
    document.body.classList.remove('quiz-submitted');
    document.body.classList.toggle('quiz-running', !instVisible);

    var hiBtn = Array.from(document.querySelectorAll('button, span, div')).find(function(el) {
      return el.children.length === 0 && el.textContent.trim() === 'HI';
    });
    if (hiBtn && hiBtn.parentElement && !document.getElementById('tb-tools-added')) {
      var langBox = hiBtn.parentElement;
      langBox.id = 'tb-tools-added';
      langBox.style.display = 'inline-flex';
      langBox.style.alignItems = 'center';
      langBox.style.gap = '4px';
      var existingHome = Array.from(document.querySelectorAll('a, button')).find(function(el) {
        return el.closest('#tb-inst-screen') === null && el.textContent.indexOf('Home') !== -1;
      });
      if (!existingHome) {
        var homeLink = document.createElement('a');
        homeLink.id = 'auto-home-btn';
        homeLink.href = './index.html';
        homeLink.innerHTML = '🏠<span>&nbsp;Home</span>';
        langBox.insertBefore(homeLink, hiBtn);
      }
      var calcBtn = document.createElement('button');
      calcBtn.className = 'tb-top-tool'; calcBtn.textContent = '🧮'; calcBtn.title = 'Calculator';
      calcBtn.onclick = function() {
        var box = document.getElementById('tb-calc-box');
        box.style.display = (box.style.display === 'block') ? 'none' : 'block';
      };
      var fsBtn = document.createElement('button');
      fsBtn.className = 'tb-top-tool'; fsBtn.textContent = '⛶'; fsBtn.title = 'Full Screen';
      fsBtn.onclick = toggleFullScreen;
      langBox.appendChild(calcBtn);
      langBox.appendChild(fsBtn);
    }

    var qBadge = Array.from(document.querySelectorAll('span, div')).find(function(el) {
      return el.children.length === 0 && /^Q\d+$/.test(el.textContent.trim());
    });
    if (qBadge && qBadge.parentElement) {
      var curQ = qBadge.textContent.trim();
      if (curQ !== lastQ) { lastQ = curQ; qSec = 0; }
      var qBox = qBadge.parentElement.parentElement;
      if (qBox && !document.getElementById('tb-q-bar')) {
        var bar = document.createElement('div');
        bar.id = 'tb-q-bar';
        bar.innerHTML = '<div class="tb-qtimer">⏱ Question Time: <b id="tb-qt">00:00</b></div>' +
                        '<div class="tb-marks"><span class="tb-plus">+1.0</span><span class="tb-minus">-0.33</span></div>';
        qBox.insertBefore(bar, qBox.firstChild);
      }
      var qtEl = document.getElementById('tb-qt');
      if (qtEl) {
        qtEl.textContent = String(Math.floor(qSec / 60)).padStart(2, '0') + ':' + String(qSec % 60).padStart(2, '0');
      }
    }

    var nextBtn = Array.from(document.querySelectorAll('button')).find(function(b) {
      var t = b.textContent.trim();
      return t === 'अगला' || t.indexOf('Next') !== -1 || t.indexOf('Save') !== -1;
    });
    if (nextBtn && nextBtn.parentElement) { nextBtn.parentElement.classList.add('mob-bottom-bar'); }

    var navTitle = Array.from(document.querySelectorAll('*')).find(function(el) {
      return el.children.length === 0 && el.textContent.trim() === 'Question Navigator';
    });
    if (navTitle) {
      var card = navTitle.parentElement;
      var docked = false;
      while (card && card.parentElement && card.parentElement !== document.body) {
        if (window.getComputedStyle(card.parentElement).position === 'fixed') {
          card.classList.add('desk-nav-card');
          card.parentElement.classList.add('desk-nav-overlay');
          docked = true;
          if (!document.getElementById('tb-nav-summary')) {
            var sum = document.createElement('div');
            sum.id = 'tb-nav-summary';
            sum.innerHTML = '<div style="color:#4ade80"><span>CBT</span>Live Mode</div><div style="color:#facc15"><span>SSC</span>Pattern</div><div style="color:#38bdf8"><span>AUTO</span>Save</div>';
            navTitle.parentElement.insertAdjacentElement('afterend', sum);
          }
          var origSubmit = Array.from(card.querySelectorAll('button')).find(function(b) {
            return b.textContent.indexOf('जमा') !== -1 || b.textContent.indexOf('Submit') !== -1;
          });
          if (origSubmit) { origSubmit.id = 'tb-side-submit'; }
          break;
        }
        card = card.parentElement;
      }
      document.body.classList.toggle('tb-nav-docked', window.innerWidth >= 900 && docked && !instVisible);
    } else {
      document.body.classList.remove('tb-nav-docked');
      if (window.innerWidth >= 900 && !instVisible && !navAutoOpened) {
        var toggleBtn = Array.from(document.querySelectorAll('button, div, span')).find(function(el) {
          return el.children.length === 0 && /\d+\s*\/\s*\d+/.test(el.textContent.trim());
        });
        if (toggleBtn) { navAutoOpened = true; toggleBtn.click(); }
      }
    }
  }
  window.addEventListener('DOMContentLoaded', applyTestbookUI);
  setInterval(applyTestbookUI, 500);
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
