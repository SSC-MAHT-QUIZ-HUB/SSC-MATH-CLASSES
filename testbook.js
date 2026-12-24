(function () {
  function openRightPanel() {
    if (window.innerWidth >= 900) {
      document.body.classList.add('tb-open-mode');
    } else {
      document.body.classList.remove('tb-open-mode');
    }
  }
  function toggleNav() {
    const nav = document.querySelector('#navModal, .nav-modal, [id*="navModal"], [id*="navigator"]');
    if (nav) {
      const hidden = getComputedStyle(nav).display === 'none';
      nav.style.display = hidden ? 'flex' : 'none';
      nav.classList.toggle('open', hidden);
    }
    document.body.classList.toggle('tb-open-mode');
  }
  function addBtn() {
    if (document.getElementById('tbFloatToggle')) return;
    const b = document.createElement('button');
    b.id = 'tbFloatToggle';
    b.type = 'button';
    b.textContent = '☰ Palette';
    b.onclick = toggleNav;
    document.body.appendChild(b);
  }
  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    const clickText = (re) => Array.from(document.querySelectorAll('button')).find(x => re.test(x.textContent))?.click();
    if (e.key === 'ArrowRight' || k === 'n') clickText(/अगला|next|save & next/i);
    if (e.key === 'ArrowLeft' || k === 'p') clickText(/पिछला|prev|previous/i);
    if (k === 'm') clickText(/चिह्नित|mark/i);
    if (k === 'c') clickText(/हटाएँ|clear/i);
  });
  window.addEventListener('load', () => { openRightPanel(); addBtn(); });
  window.addEventListener('resize', openRightPanel);
})();
