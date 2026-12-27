(() => {
  const drops = [...document.querySelectorAll('.pn-drop')];

  function closeAll(except = null) {
    drops.forEach((drop) => {
      if (drop === except) return;
      drop.classList.remove('open');
      drop.querySelector('.pn-drop-btn, .pn-user-btn')?.setAttribute('aria-expanded', 'false');
    });
  }

  drops.forEach((drop) => {
    const btn = drop.querySelector('.pn-drop-btn, .pn-user-btn');
    btn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !drop.classList.contains('open');
      closeAll(willOpen ? drop : null);
      drop.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.pn-drop')) closeAll();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAll();
      setMobile(false);
    }
  });

  // Mark active link and parent dropdown
  const path = window.location.pathname;
  document.querySelectorAll('.pn-header a[href^="/"]').forEach((link) => {
    const href = link.getAttribute('href');
    if (href && href !== '/' && path.startsWith(href)) {
      link.setAttribute('aria-current', 'page');
      link.closest('.pn-drop')?.classList.add('has-active');
    }
  });

  // Mobile drawer
  const burger = document.getElementById('pn-burger');
  const mobile = document.getElementById('pn-mobile');
  function setMobile(open) {
    if (!burger || !mobile) return;
    burger.setAttribute('aria-expanded', String(open));
    mobile.classList.toggle('open', open);
  }
  burger?.addEventListener('click', () => {
    setMobile(burger.getAttribute('aria-expanded') !== 'true');
  });
})();
