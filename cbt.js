(function() {
  const css = `
    #tb-home, .tb-btn { display:inline-flex!important; align-items:center; justify-content:center; padding:4px 8px; border-radius:6px; font-weight:800; font-size:12px; text-decoration:none; cursor:pointer; border:none; }
    #tb-home { background:#facc15; color:#0f172a; }
    .tb-btn { background:#334155; color:#fff; margin-left:4px; }
    #tb-inst { position:fixed; inset:0; z-index:999999; background:#0f172a; color:#fff; display:flex; flex-direction:column; font-family:sans-serif; }
    .tb-ih { background:#1e1b4b; padding:14px 18px; border-bottom:3px solid #facc15; display:flex; justify-content:space-between; font-weight:900; }
    .tb-ib { flex:1; overflow-y:auto; padding:18px; max-width:800px; margin:0 auto; width:100%; line-height:1.6; }
    .tb-ic { background:#1e293b; border:1px solid #334155; border-radius:12px; padding:15px; margin-bottom:12px; }
    .tb-if { background:#1e293b; padding:14px 18px; border-top:1px solid #334155; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; }
    #tb-go { background:#16a34a; color:#fff; border:none; padding:10px 20px; border-radius:8px; font-weight:900; cursor:pointer; opacity:0.5; pointer-events:none; }
    #tb-go.ok { opacity:1; pointer-events:auto; }
    #tb-calc { position:fixed; top:55px; right:350px; z-index:99995; width:220px; background:#1e293b; border:2px solid #facc15; border-radius:12px; padding:10px; display:none; }
    #tb-cd { width:100%; background:#0f172a; color:#4ade80; border:1px solid #334155; border-radius:6px; padding:6px; text-align:right; font-size:18px; font-weight:800; margin-bottom:6px; }
    .tb-cg { display:grid; grid-template-columns:repeat(4,1fr); gap:4px; }
    .tb-cg button { padding:8px 0; background:#334155; color:#fff; border:none; border-radius:5px; font-weight:800; cursor:pointer; }
    #tb-qbar { display:flex; justify-content:space-between; background:#1e293b; border:1px solid #334155; border-radius:8px; padding:6px 12px; margin-bottom:10px; font-size:12px; color:#e2e8f0; }
    @media (max-width:899px) {
      #tb-home span { display:none; }
      #tb-calc { right:15px; }
      body { padding-bottom:68px!important; }
      .mob-bar { position:fixed!important; bottom:0!important; left:0!important; right:0!important; width:100%!important; z-index:9995!important; background:#0f172a!important; padding:6px!important; display:grid!important; grid-template-columns:repeat(4,1fr)!important; gap:4px!important; border-top:1px solid #334155!important; }
      .mob-bar button { width:100%!important; min-width:0!important; padding:9px 2px!important; font-size:11px!important; white-space:nowrap!important; overflow:hidden!important; }
    }
    @media (min-width:900px) {
      body.q-live { padding-right:340px!important; }
      body.q-live main, body.q-live .container, body.q-live [class*="container"], body.q-live [class*="wrapper"] { max-width:100%!important; width:100%!important; }
      .desk-ov { position:fixed!important; top:0!important; right:0!important; left:auto!important; bottom:0!important; width:335px!important; background:transparent!important; pointer-events:none!important; z-index:9000!important; }
      .desk-card { pointer-events:auto!important; position:fixed!important; top:0!important; right:0!important; left:auto!important; transform:none!important; margin:0!important; width:335px!important; max-width:335px!important; height:100vh!important; max-height:100vh!important; border-radius:0!important; border-left:2px solid #334155!important; overflow-y:auto!important; }
      .desk-card > div:first-child button { display:none!important; }
      body.q-done .desk-ov { display:none!important; }
    }
  `;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div id="tb-inst">
      <div class="tb-ih"><span>🎓 SSC MATH CLASSES • CBT EXAM PORTAL</span><a href="./index.html" style="color:#facc15;text-decoration:none;">🏠 Home</a></div>
      <div class="tb-ib">
        <h2 style="color:#facc15;margin-top:0;">सामान्य निर्देश (General Instructions)</h2>
        <div class="tb-ic"><p>1. प्रत्येक सही उत्तर: <b>+1.0 अंक</b> | गलत उत्तर: <b>-0.33 अंक</b>।</p><p>2. ऊपर <b>HI / EN / BN</b> से भाषा बदलें, <b>🧮</b> से कैलकुलेटर और <b>⛶</b> से फुल-स्क्रीन चलाएं।</p></div>
      </div>
      <div class="tb-if">
        <label style="font-size:13px;cursor:pointer;"><input type="checkbox" id="tb-chk"> मैंने सभी निर्देश पढ़ लिए हैं और परीक्षा शुरू करने के लिए तैयार हूँ।</label>
        <button id="tb-go">I am ready to begin →</button>
      </div>
    </div>
    <div id="tb-calc">
      <div style="display:flex;justify-content:space-between;color:#facc15;font-size:12px;font-weight:800;margin-bottom:4px;"><span>🧮 Calc</span><span id="tb-cx" style="cursor:pointer;color:#f87171;">✖</span></div>
      <input id="tb-cd" readonly value="0"><div class="tb-cg">
        <button data-k="7">7</button><button data-k="8">8</button><button data-k="9">9</button><button data-k="/">÷</button>
        <button data-k="4">4</button><button data-k="5">5</button><button data-k="6">6</button><button data-k="*">×</button>
        <button data-k="1">1</button><button data-k="2">2</button><button data-k="3">3</button><button data-k="-">-</button>
        <button data-k="C">C</button><button data-k="0">0</button><button data-k="=">=</button><button data-k="+">+</button>
      </div>
    </div>
  `;
  document.body.appendChild(wrap);

  let tbSec = 0, tbRun = false, lastQ = '', opened = false;
  setInterval(() => { if (tbRun) tbSec++; }, 1000);

  document.getElementById('tb-chk').onchange = (e) => document.getElementById('tb-go').classList.toggle('ok', e.target.checked);
  document.getElementById('tb-go').onclick = () => { document.getElementById('tb-inst').style.display = 'none'; tbRun = true; tbSec = 0; };
  document.getElementById('tb-cx').onclick = () => document.getElementById('tb-calc').style.display = 'none';
  document.querySelectorAll('.tb-cg button').forEach(b => {
    b.onclick = () => {
      const k = b.dataset.k, d = document.getElementById('tb-cd');
      if (k === 'C') d.value = '0';
      else if (k === '=') { try { d.value = Function('return (' + d.value + ')')(); } catch { d.value = 'Error'; } }
      else d.value = (d.value === '0' || d.value === 'Error') ? k : d.value + k;
    };
  });

  setInterval(() => {
    const done = document.body.innerText.includes('ACCURACY') || document.body.innerText.includes('Retake Quiz');
    document.body.classList.toggle('q-done', done);
    document.body.classList.toggle('q-live', !done);
    if (done) { document.getElementById('tb-inst').style.display = 'none'; return; }

    const hi = Array.from(document.querySelectorAll('button,span,div')).find(e => e.children.length === 0 && e.textContent.trim() === 'HI');
    if (hi && hi.parentElement && !document.getElementById('tb-tools')) {
      const p = hi.parentElement; p.id = 'tb-tools'; p.style.display = 'inline-flex'; p.style.alignItems = 'center'; p.style.gap = '4px';
      const hasH = Array.from(document.querySelectorAll('a,button')).find(e => !e.closest('#tb-inst') && e.textContent.includes('Home'));
      if (!hasH) { const a = document.createElement('a'); a.id = 'tb-home'; a.href = './index.html'; a.innerHTML = '🏠<span>&nbsp;Home</span>'; p.insertBefore(a, hi); }
      const c = document.createElement('button'); c.className = 'tb-btn'; c.textContent = '🧮';
      c.onclick = () => { const box = document.getElementById('tb-calc'); box.style.display = box.style.display === 'block' ? 'none' : 'block'; };
      const f = document.createElement('button'); f.className = 'tb-btn'; f.textContent = '⛶';
      f.onclick = () => { !document.fullscreenElement ? document.documentElement.requestFullscreen().catch(()=>{}) : document.exitFullscreen().catch(()=>{}); };
      p.append(c, f);
    }

    const qb = Array.from(document.querySelectorAll('span,div')).find(e => e.children.length === 0 && /^Q\d+$/.test(e.textContent.trim()));
    if (qb && qb.parentElement && qb.parentElement.parentElement) {
      if (qb.textContent.trim() !== lastQ) { lastQ = qb.textContent.trim(); tbSec = 0; }
      const box = qb.parentElement.parentElement;
      if (!document.getElementById('tb-qbar')) {
        const bar = document.createElement('div'); bar.id = 'tb-qbar';
        bar.innerHTML = '<span style="color:#38bdf8;font-weight:800;">⏱ Question Time: <b id="tb-qt">00:00</b></span><span><b style="color:#4ade80;">+1.0</b> / <b style="color:#f87171;">-0.33</b></span>';
        box.insertBefore(bar, box.firstChild);
      }
      const qt = document.getElementById('tb-qt');
      if (qt) qt.textContent = String(Math.floor(tbSec / 60)).padStart(2, '0') + ':' + String(tbSec % 60).padStart(2, '0');
    }

    const nb = Array.from(document.querySelectorAll('button')).find(b => ['अगला', 'Next', 'Save'].some(w => b.textContent.includes(w)));
    if (nb && nb.parentElement) nb.parentElement.classList.add('mob-bar');

    const nt = Array.from(document.querySelectorAll('*')).find(e => e.children.length === 0 && e.textContent.trim() === 'Question Navigator');
    if (nt) {
      let c = nt.parentElement;
      while (c && c.parentElement && c.parentElement !== document.body) {
        const pos = window.getComputedStyle(c.parentElement).position;
        if (pos === 'fixed' || pos === 'absolute' || c.parentElement.tagName === 'DIALOG') {
          c.classList.add('desk-card');
          c.parentElement.classList.add('desk-ov');
          break;
        }
        c = c.parentElement;
      }
    }
    if (window.innerWidth >= 900 && !opened) {
      const tg = Array.from(document.querySelectorAll('button')).find(e => e.textContent.trim().length < 15 && /\d+\s*\/\s*\d+/.test(e.textContent));
      if (tg) { opened = true; tg.click(); }
    }
  }, 500);
})();
