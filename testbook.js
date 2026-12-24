/* SSC MATH CLASSES - Master Testbook Controller */
(function () {
  function applyMode() {
    if (window.innerWidth >= 900) {
      document.body.classList.add('tb-open-mode');
    } else {
      document.body.classList.remove('tb-open-mode');
    }
  }

  document.addEventListener('keydown', function (e) {
    if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

    const k = e.key.toLowerCase();
    if (e.key === 'ArrowRight' || k === 'n') {
      const nextBtn = Array.from(document.querySelectorAll('button'))
        .find(b => /अगला|next|save & next/i.test(b.textContent));
      if (nextBtn) nextBtn.click();
    }
    if (e.key === 'ArrowLeft' || k === 'p') {
      const prevBtn = Array.from(document.querySelectorAll('button'))
        .find(b => /पिछला|prev|previous/i.test(b.textContent));
      if (prevBtn) prevBtn.click();
    }
    if (k === 'm') {
      const markBtn = Array.from(document.querySelectorAll('button'))
        .find(b => /चिह्नित|mark/i.test(b.textContent));
      if (markBtn) markBtn.click();
    }
    if (k === 'c') {
      const clearBtn = Array.from(document.querySelectorAll('button'))
        .find(b => /हटाएँ|clear/i.test(b.textContent));
      if (clearBtn) clearBtn.click();
    }
  });

  window.addEventListener('click', function (e) {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (/अगला|पिछला|next|prev/i.test(btn.textContent)) {
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 60);
    }
  });

  function addToggleBtn() {
    if (document.getElementById('tbFloatToggle')) return;
    const btn = document.createElement('button');
    btn.id = 'tbFloatToggle';
    btn.type = 'button';
    btn.textContent = '☰ Palette';
    btn.onclick = function () {
      const nav = document.querySelector('#navModal, .nav-modal, [id*="navModal"], [id*="navigator"]');
      if (nav) {
        nav.style.display = (nav.style.display === 'none') ? 'flex' : 'none';
      } else {
        document.body.classList.toggle('tb-open-mode');
      }
    };
    document.body.appendChild(btn);
  }

  window.addEventListener('resize', applyMode);
  document.addEventListener('DOMContentLoaded', function () {
    applyMode();
    addToggleBtn();
  });
})();
