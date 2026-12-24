const CACHE_NAME = 'ssc-math-quiz-v36';
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))));
  self.clients.claim();
});

const INJECT_CODE = `
<style>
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
  #tb-calc { position:fixed; top:55px; right:15px; z-index:99995; width:220px; background:#1e293b; border:2px solid #facc15; border-radius:12px; padding:10px; display:none; }
  #tb-cd { width:100%; background:#0f172a; color:#4ade80; border:1px solid #334155; border-radius:6px; padding:6px; text-align:right; font-size:18px; font-weight:800; margin-bottom:6px; }
  .tb-cg { display:grid; grid-template-columns:repeat(4,1fr); gap:4px; }
  .tb-cg button { padding:8px 0; background:#334155; color:#fff; border:none; border-radius:5px; font-weight:800; cursor:pointer; }
  #tb-qbar { display:flex; justify-content:space-between; background:#1e293b; border:1px solid #334155; border-radius:8px; padding:6px 12px; margin-bottom:10px; font-size:12px; color:#e2e8f0; }
  @media (max-width:899px) {
    #tb-home span { display:none; }
    body { padding-bottom:68px!important; }
    .mob-bar { position:fixed!important; bottom:0!important; left:0!important; right:0!important; width:100%!important; z-index:9995!important; background:#0f172a!important; padding:6px!important; display:grid!important; grid-template-columns:repeat(4,1fr)!important; gap:4px!important; border-top:1px solid #334155!important; }
    .mob-bar button { width:100%!important; min-width:0!important; padding:9px 2px!important; font-size:11px!important; white-space:nowrap!important; overflow:hidden!important; }
  }
  @media (min-width:900px) {
    body.q-live { padding-right:335px!important; }
    main, .container, [class*="container"], [class*="wrapper"] { max-width:100%!important; width:100%!important; }
    .desk-ov { position:fixed!important; top:0!important; right:0!important; left:auto!important; bottom:0!important; width:330px!important; background:transparent!important; pointer-events:none!important; display:block!important; z-index:9000!important; }
    .desk-card { pointer-events:auto!important; position:fixed!important; top:0!important; right:0!important; left:auto!important; transform:none!important; margin:0!important; width:330px!important; max-width:330px!important; height:100vh!important; max-height:100vh!important; border-radius:0!important; border-left:2px solid #334155!important; overflow-y:auto!important; }
    .desk-card > div:first-child button { display:none!important; }
    body.q-done .desk-ov { display:none!important; }
  }
</style>
<div id="tb-inst">
  <div class="tb-ih"><span>🎓 SSC MATH CLASSES • CBT EXAM PORTAL</span><a href="./index.html" style="color:#facc15;text-decoration:none;">🏠 Home</a></div>
  <div class="tb-ib">
    <h2 style="color:#facc15;margin-top:0;">सामान्य निर्देश (General Instructions)</h2>
    <div class="tb-ic"><p>1. सही उत्तर: <b>+1.0 अंक</b> | गलत उत्तर: <b>-0.33 अंक</b>।</p><p>2. ऊपर <b>HI / EN / BN</b> से भाषा बदलें, <b>🧮</b> से कैलकुलेटर और <b>⛶</b> से फुल-स्क्रीन चलाएं।</p></div>
  </div>
  <div class="tb-if">
    <label style="font-size:13px;cursor:pointer;"><input type="checkbox" onchange="document.getElementById('tb-go').classList.toggle('ok',this.checked)"> मैंने सभी निर्देश पढ़ लिए हैं और परीक्षा शुरू करने के लिए तैयार हूँ।</label>
    <button id="tb-go" onclick="document.getElementById('tb-inst').style.display='none';window.tbRun=true;window.tbSec=0;">I am ready to begin →</button>
  </div>
</div>
<div id="tb-calc">
  <div style="display:flex;justify-content:space-between;color:#facc15;font-size:12px;font-weight:800;margin-bottom:4px;"><span>🧮 Calc</span><span style="cursor:pointer;color:#f87171;" onclick="document.getElementById('tb-calc').style.display='none'">✖</span></div>
  <input id="tb-cd" readonly value="0"><div class="tb-cg">
    <button onclick="cIn('7')">7</button><button onclick="cIn('8')">8</button><button onclick="cIn('9')">9</button><button onclick="cIn('/')">÷</button>
    <button onclick="cIn('4')">4</button><button onclick="cIn('5')">5</button><button onclick="cIn('6')">6</button><button onclick="cIn('*')">×</button>
    <button onclick="cIn('1')">1</button><button onclick="cIn('2')">2</button><button onclick="cIn('3')">3</button><button onclick="cIn('-')">-</button>
    <button onclick="document.getElementById('tb-cd').value='0'">C</button><button onclick="cIn('0')">0</button><button onclick="cEq()">=</button><button onclick="cIn('+')">+</button>
  </div>
</div>
<script>
  window.tbSec = 0; window.tbRun = false; var lastQ = '', opened = false;
  setInterval(function(){ if(window.tbRun) window.tbSec++; }, 1000);
  function cIn(v){ var d=document.getElementById('tb-cd'); d.value=(d.value==='0'||d.value==='Error')?v:d.value+v; }
  function cEq(){ var d=document.getElementById('tb-cd'); try{ d.value=Function('return ('+d.value+')')(); }catch(e){ d.value='Error'; } }
  setInterval(function(){
    var done = document.body.innerText.indexOf('ACCURACY')!==-1 || document.body.innerText.indexOf('Retake Quiz')!==-1;
    document.body.classList.toggle('q-done', done);
    document.body.classList.toggle('q-live', !done);
    if(done){ var i=document.getElementById('tb-inst'); if(i) i.style.display='none'; return; }
    var hi = Array.from(document.querySelectorAll('button,span,div')).find(function(e){ return e.children.length===0 && e.textContent.trim()==='HI'; });
    if(hi && hi.parentElement && !document.getElementById('tb-tools')){
      var p = hi.parentElement; p.id='tb-tools'; p.style.display='inline-flex'; p.style.alignItems='center'; p.style.gap='4px';
      var hasH = Array.from(document.querySelectorAll('a,button')).find(function(e){ return !e.closest('#tb-inst') && e.textContent.indexOf('Home')!==-1; });
      if(!hasH){ var a=document.createElement('a'); a.id='tb-home'; a.href='./index.html'; a.innerHTML='🏠<span>&nbsp;Home</span>'; p.insertBefore(a, hi); }
      var c=document.createElement('button'); c.className='tb-btn'; c.textContent='🧮'; c.onclick=function(){ var b=document.getElementById('tb-calc'); b.style.display=b.style.display==='block'?'none':'block'; };
      var f=document.createElement('button'); f.className='tb-btn'; f.textContent='⛶'; f.onclick=function(){ !document.fullscreenElement?document.documentElement.requestFullscreen().catch(function(){}):document.exitFullscreen().catch(function(){}); };
      p.appendChild(c); p.appendChild(f);
    }
    var qb = Array.from(document.querySelectorAll('span,div')).find(function(e){ return e.children.length===0 && /^Q\\d+$/.test(e.textContent.trim()); });
    if(qb && qb.parentElement && qb.parentElement.parentElement){
      if(qb.textContent.trim()!==lastQ){ lastQ=qb.textContent.trim(); window.tbSec=0; }
      var box = qb.parentElement.parentElement;
      if(!document.getElementById('tb-qbar')){
        var bar=document.createElement('div'); bar.id='tb-qbar';
        bar.innerHTML='<span style="color:#38bdf8;font-weight:800;">⏱ Question Time: <b id="tb-qt">00:00</b></span><span><b style="color:#4ade80;">+1.0</b> / <b style="color:#f87171;">-0.33</b></span>';
        box.insertBefore(bar, box.firstChild);
      }
      var qt=document.getElementById('tb-qt');
      if(qt) qt.textContent = String(Math.floor(window.tbSec/60)).padStart(2,'0')+':'+String(window.tbSec%60).padStart(2,'0');
    }
    var nb = Array.from(document.querySelectorAll('button')).find(function(b){ var t=b.textContent.trim(); return t==='अगला'||t.indexOf('Next')!==-1||t.indexOf('Save')!==-1; });
    if(nb && nb.parentElement) nb.parentElement.classList.add('mob-bar');
    var nt = Array.from(document.querySelectorAll('*')).find(function(e){ return e.children.length===0 && e.textContent.trim()==='Question Navigator'; });
    if(nt){
      var c = nt.parentElement;
      while(c && c.parentElement && c.parentElement!==document.body){
        if(window.getComputedStyle(c.parentElement).position==='fixed'){ c.classList.add('desk-card'); c.parentElement.classList.add('desk-ov'); break; }
        c = c.parentElement;
      }
    } else if(window.innerWidth>=900 && !opened){
      var tg = Array.from(document.querySelectorAll('button,div,span')).find(function(e){ return e.children.length===0 && /\\d+\\s*\\/\\s*\\d+/.test(e.textContent.trim()); });
      if(tg){ opened=true; tg.click(); }
    }
  }, 500);
</script>
`;

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.pathname.endsWith('.html') && !url.pathname.endsWith('index.html')) {
    e.respondWith(fetch(e.request).then(async (res) => {
      let html = await res.text();
