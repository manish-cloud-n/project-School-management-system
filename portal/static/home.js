(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  // Dynamic copyright year fallback
  const yearEl = document.getElementById('db-year');
  if (yearEl && !yearEl.textContent.trim()) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Toast helper
  const toastWrap = document.getElementById('db-toasts');
  function showToast(message) {
    if (!toastWrap) return;
    const node = document.createElement('div');
    node.className = 'db-toast';
    node.setAttribute('role', 'status');
    node.textContent = message;
    toastWrap.appendChild(node);
    setTimeout(() => {
      node.style.opacity = '0';
      node.style.transform = 'translateY(8px)';
      node.style.transition = 'opacity 240ms ease, transform 240ms ease';
      setTimeout(() => node.remove(), 260);
    }, 2400);
  }

  // Feedback toast when theme / language toggles are used (plus.js handles state)
  document.getElementById('theme')?.addEventListener('click', () => {
    setTimeout(() => {
      const dark = document.documentElement.dataset.theme === 'dark';
      showToast(dark ? 'Switched to dark mode' : 'Switched to light mode');
    }, 40);
  });
  document.getElementById('language')?.addEventListener('click', () => {
    setTimeout(() => {
      const ta = localStorage.getItem('daybook-lang') === 'ta';
      showToast(ta ? 'தமிழ் மொழி இயக்கப்பட்டது' : 'Switched to English');
    }, 40);
  });

  // Scroll Progress Bar + Navbar Scrolled State + Timeline Progress Line
  const progressBar = document.getElementById('db-progress-bar');
  const navWrap = document.getElementById('db-nav-wrap');
  const timeline = document.getElementById('db-timeline');
  const timelineLine = document.getElementById('db-timeline-line');
  const timelineSteps = [...document.querySelectorAll('.db-step')];

  let ticking = false;
  function updateScrollUI() {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

    if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;
    if (navWrap) navWrap.classList.toggle('scrolled', scrollY > 24);

    // Animated timeline progress line
    if (timeline && timelineLine) {
      const rect = timeline.getBoundingClientRect();
      const trigger = window.innerHeight * 0.68;
      const total = Math.max(1, rect.height - 24);
      const passed = Math.min(total, Math.max(0, trigger - rect.top));
      timelineLine.style.height = `${passed}px`;

      timelineSteps.forEach((step) => {
        const sRect = step.getBoundingClientRect();
        step.classList.toggle('active', sRect.top < window.innerHeight * 0.72);
      });
    }
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  updateScrollUI();

  // Active Section Indicator (Scroll Spy)
  const navLinks = [...document.querySelectorAll('.db-nav-links a[href^="#"]')];
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-32% 0px -55% 0px' });
    sections.forEach((sec) => spy.observe(sec));
  }

  // Mobile Menu Drawer (Animated Hamburger + Escape key)
  const burger = document.getElementById('db-burger');
  const mobileMenu = document.getElementById('db-mobile-menu');
  function setMenu(open) {
    if (!burger || !mobileMenu) return;
    burger.setAttribute('aria-expanded', String(open));
    mobileMenu.classList.toggle('open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
  }
  burger?.addEventListener('click', () => {
    setMenu(burger.getAttribute('aria-expanded') !== 'true');
  });
  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && burger?.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      burger.focus();
    }
  });

  // Mirror mobile theme/language buttons to primary #theme and #language
  document.getElementById('db-theme-mobile')?.addEventListener('click', () => {
    document.getElementById('theme')?.click();
  });
  document.getElementById('db-lang-mobile')?.addEventListener('click', () => {
    document.getElementById('language')?.click();
  });

  // Scroll-triggered reveal animations
  const revealEls = [...document.querySelectorAll('.db-reveal')];
  if (revealEls.length) {
    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('in'));
    } else {
      const rev = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revealEls.forEach((el) => rev.observe(el));
    }
  }

  // Animated Number Counters (only real DB statistics!)
  const counterEls = [...document.querySelectorAll('[data-count]')];
  function animateCount(el) {
    const target = Number(el.dataset.count || 0);
    if (!Number.isFinite(target) || target <= 0 || reducedMotion) {
      el.textContent = target.toLocaleString();
      return;
    }
    const duration = 1100;
    const start = performance.now();
    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString();
    }
    requestAnimationFrame(step);
  }
  if (counterEls.length) {
    if (reducedMotion || !('IntersectionObserver' in window)) {
      counterEls.forEach(animateCount);
    } else {
      const cObs = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.35 });
      counterEls.forEach((el) => cObs.observe(el));
    }
  }

  // Mouse-responsive spotlight & 3D stage tilt in Hero
  const hero = document.getElementById('hero');
  const spotlight = document.getElementById('db-spotlight');
  const stageCard = document.getElementById('db-stage-card');
  if (hero && finePointer && !reducedMotion) {
    hero.addEventListener('pointermove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      if (spotlight) {
        spotlight.style.setProperty('--mx', `${x.toFixed(1)}%`);
        spotlight.style.setProperty('--my', `${y.toFixed(1)}%`);
      }
      if (stageCard) {
        const rx = ((y - 50) / 50) * -4.5;
        const ry = ((x - 50) / 50) * 5.5;
        stageCard.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
        stageCard.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      }
    }, { passive: true });
    hero.addEventListener('pointerleave', () => {
      if (stageCard) {
        stageCard.style.setProperty('--rx', '3deg');
        stageCard.style.setProperty('--ry', '-4deg');
      }
    });
  }

  // Bento Card Mouse-Following Glow & Subtle 3D Tilt
  if (finePointer && !reducedMotion) {
    document.querySelectorAll('.db-bento-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        card.style.setProperty('--cx', `${px.toFixed(0)}px`);
        card.style.setProperty('--cy', `${py.toFixed(0)}px`);
        if (!card.classList.contains('db-no-tilt')) {
          const rx = ((py / rect.height) - 0.5) * -3.5;
          const ry = ((px / rect.width) - 0.5) * 3.5;
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
        }
      }, { passive: true });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  // Magnetic Buttons + Ripple Click Effect
  document.querySelectorAll('.db-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (reducedMotion) return;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'db-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 620);
    });

    if (btn.hasAttribute('data-magnetic') && finePointer && !reducedMotion) {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      }, { passive: true });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    }
  });

  // Interactive Product Preview Tabs (Click + Keyboard Arrows)
  const tabs = [...document.querySelectorAll('[role="tab"][data-tab]')];
  const panels = [...document.querySelectorAll('[role="tabpanel"][data-panel]')];
  const urlBar = document.getElementById('db-preview-url');

  function activateTab(tab, focus = false) {
    const key = tab.dataset.tab;
    tabs.forEach((t) => {
      const active = t === tab;
      t.setAttribute('aria-selected', String(active));
      t.setAttribute('tabindex', active ? '0' : '-1');
    });
    panels.forEach((p) => {
      p.hidden = p.dataset.panel !== key;
    });
    if (urlBar && tab.dataset.url) {
      urlBar.textContent = tab.dataset.url;
    }
    if (focus) tab.focus();
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (e) => {
      let next = -1;
      if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next >= 0) {
        e.preventDefault();
        activateTab(tabs[next], true);
      }
    });
  });

  // Roles / Use-Case Interactive Carousel (Arrows, Dots, Keyboard, Touch Swipe)
  const track = document.getElementById('db-carousel-track');
  const slides = track ? [...track.querySelectorAll('.db-role-slide')] : [];
  const dots = [...document.querySelectorAll('.db-dot[data-slide]')];
  const prevBtn = document.getElementById('db-prev-slide');
  const nextBtn = document.getElementById('db-next-slide');
  let activeSlide = 0;

  function goToSlide(index) {
    if (!slides.length || !track) return;
    activeSlide = (index + slides.length) % slides.length;
    track.style.transform = `translate3d(-${activeSlide * 100}%, 0, 0)`;
    dots.forEach((d, i) => d.setAttribute('aria-selected', String(i === activeSlide)));
  }

  prevBtn?.addEventListener('click', () => goToSlide(activeSlide - 1));
  nextBtn?.addEventListener('click', () => goToSlide(activeSlide + 1));
  dots.forEach((dot) => {
    dot.addEventListener('click', () => goToSlide(Number(dot.dataset.slide || 0)));
  });

  // Touch swipe support
  if (track) {
    let startX = 0;
    let deltaX = 0;
    track.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      deltaX = 0;
    }, { passive: true });
    track.addEventListener('touchmove', (e) => {
      deltaX = e.touches[0].clientX - startX;
    }, { passive: true });
    track.addEventListener('touchend', () => {
      if (Math.abs(deltaX) > 48) {
        goToSlide(deltaX < 0 ? activeSlide + 1 : activeSlide - 1);
      }
    }, { passive: true });
  }

  // Animated Accessible FAQ Accordion
  const faqItems = [...document.querySelectorAll('.db-faq-item')];
  faqItems.forEach((item, idx) => {
    const btn = item.querySelector('.db-faq-btn');
    btn?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.db-faq-btn')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
    btn?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        faqItems[(idx + 1) % faqItems.length].querySelector('.db-faq-btn')?.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        faqItems[(idx - 1 + faqItems.length) % faqItems.length].querySelector('.db-faq-btn')?.focus();
      }
    });
  });

  // Timetable Finder loading cue
  document.getElementById('db-finder-form')?.addEventListener('submit', (e) => {
    const btn = e.submitter;
    if (btn && btn.name === 'view') {
      const std = e.target.querySelector('[name="standard"]')?.value;
      const sec = e.target.querySelector('[name="section"]')?.value;
      if (std && sec) {
        btn.textContent = 'Opening…';
      }
    } else if (btn && btn.name === 'lookup') {
      btn.textContent = 'Searching…';
    }
  });

  // If the user just submitted the Timetable Finder GET form, scroll smoothly to it
  const params = new URLSearchParams(window.location.search);
  if (params.has('lookup') || params.has('view')) {
    const finder = document.getElementById('finder-card');
    if (finder) {
      setTimeout(() => finder.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' }), 120);
    }
  }

  // Animated Back to Top Button
  document.getElementById('db-back-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  });
})();
