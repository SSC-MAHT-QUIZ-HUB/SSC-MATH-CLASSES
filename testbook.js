(function () {
  const NAV_SEL = '#navModal, .nav-modal, [id*="navModal"], [id*="navigator"], [class*="navigator"]';

  function getNav() {
    return document.querySelector(NAV_SEL);
  }

  function syncBodyState() {
    const nav = getNav();
    const isVisible = nav && getComputedStyle(nav).display !== 'none' && !nav.classList.contains('hidden');
    if (window.innerWidth >= 900 && isVisible) {
      document.body.classList.add('tb-nav-open');
    } else {
      document.body.classList.remove('tb-nav-open');
    }
  }

  function togglePalette() {
    const topBtn = Array.from(document.querySelectorAll('button')).find(b => /\/\s*30|navigator|palette/i.test(b.textContent));
    const nav = getNav();

    if (topBtn && !nav) {
      topBtn.click();
      setTimeout(syncBodyState, 50);
      return;
    }

    if (nav) {
      const currentlyHidden = getComputedStyle(nav).display === 'none' || nav.classList.contains('hidden');
      nav.classList.toggle('hidden', !currentlyHidden);
      nav.style.display = currentlyHidden ? 'flex' : 'none';
      if (window.innerWidth >= 900) {
        document.body.classList.toggle('tb-nav-open', currentlyHidden);
      }
    }
  }

  function addBtn() {
    if (document.getElementById('tbFloatToggle')) return;
    const b = document.createElement('button');
    b.id = 'tbFloatToggle';
    b.type = 'button';
    b.textContent = '☰ Palette';
    b.onclick = togglePalette;
    document.body.appendChild(b);
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('#tbFloatToggle')) return;
    setTimeout(syncBodyState, 80);
  });

  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    const clickText = (re) => Array.from(document.querySelectorAll('button')).find(x => re.test(x.textContent))?.click();
    if (e.key === 'ArrowRight' || k === 'n') clickText(/अगला|next|save & next/i);
    if (e.key === 'ArrowLeft' || k === 'p') clickText(/पिछला|prev|previous/i);
    if (k === 'm') clickText(/चिह्नित|mark/i);
    if (k === 'c') clickText(/हटाएँ|clear/i);
  });

  function init() {
    addBtn();
    syncBodyState();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  window.addEventListener('load', init);
  window.addEventListener('resize', syncBodyState);
})();
