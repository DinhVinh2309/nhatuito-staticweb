/**
 * NHÀ TỤI TỚ — Shared UI & Motion Engine
 * Gồm: Header/Mobile Menu, Scroll Reveal so le, Parallax Hero,
 * Animated Counters, Back-to-top và Toast Notification.
 */

(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
   * 1. Header Scroll Effect & Mobile Menu Drawer
   * ------------------------------------------------------------------ */
  function initHeader() {
    const header = document.querySelector('.site-header');
    const menuBtn = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');

    if (header) {
      const onScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 18);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (menuBtn && mobileNav) {
      const toggleMenu = (forceState) => {
        const isOpen = typeof forceState === 'boolean' ? forceState : !mobileNav.classList.contains('open');
        menuBtn.classList.toggle('open', isOpen);
        mobileNav.classList.toggle('open', isOpen);
        menuBtn.setAttribute('aria-expanded', String(isOpen));
      };

      menuBtn.addEventListener('click', () => toggleMenu());

      mobileNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => toggleMenu(false));
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
          toggleMenu(false);
        }
      });
    }
  }

  /* ------------------------------------------------------------------
   * 2. Scroll Reveal (IntersectionObserver + Stagger)
   * ------------------------------------------------------------------ */
  function initScrollReveal(root = document) {
    const elements = root.querySelectorAll('.reveal:not(.is-visible)');
    if (!elements.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------
   * 3. Animated Number Counters
   * ------------------------------------------------------------------ */
  function initCounters(root = document) {
    const counters = root.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const formatNumber = (num) => num.toLocaleString('vi-VN');

    const animateCounter = (el) => {
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || '';

      if (prefersReducedMotion) {
        el.textContent = formatNumber(target) + suffix;
        return;
      }

      const duration = 1400;
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = formatNumber(current) + suffix;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = formatNumber(target) + suffix;
        }
      };

      requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------
   * 4. Gentle Mouse Parallax for Hero Stickers (Desktop)
   * ------------------------------------------------------------------ */
  function initHeroParallax() {
    if (prefersReducedMotion || window.innerWidth < 1024) return;
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const items = hero.querySelectorAll('[data-parallax]');
    if (!items.length) return;

    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;

      items.forEach((el) => {
        const depth = Number(el.dataset.parallax || 12);
        const moveX = relX * depth;
        const moveY = relY * depth;
        el.style.translate = `${moveX.toFixed(1)}px ${moveY.toFixed(1)}px`;
      });
    });

    hero.addEventListener('mouseleave', () => {
      items.forEach((el) => {
        el.style.translate = '0px 0px';
      });
    });
  }

  /* ------------------------------------------------------------------
   * 5. Back to Top Floating Button
   * ------------------------------------------------------------------ */
  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    const onScroll = () => {
      btn.classList.toggle('visible', window.scrollY > 380);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------
   * 6. Toast Helper
   * ------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    let toast = document.getElementById('site-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'site-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  /* ------------------------------------------------------------------
   * 7. Shared Post Card Template
   * ------------------------------------------------------------------ */
  function renderPostCard(post, delayMs = 0) {
    return `
      <article class="post-card reveal" style="--delay: ${delayMs}ms">
        <a href="bai-viet.html?slug=${encodeURIComponent(post.slug)}" class="post-card-thumb" aria-label="${escapeHtml(post.title)}">
          <img src="${post.cover}" alt="${escapeHtml(post.title)}" loading="lazy" />
          <span class="pill pill-${post.categoryTheme || 'peach'} post-card-pill">${escapeHtml(post.category)}</span>
        </a>
        <div class="post-card-body">
          <div class="post-meta">
            <span>📅 ${escapeHtml(post.dateDisplay)}</span>
            <span>⏱️ ${escapeHtml(post.readTime)}</span>
          </div>
          <h3 class="post-card-title">
            <a href="bai-viet.html?slug=${encodeURIComponent(post.slug)}">${escapeHtml(post.title)}</a>
          </h3>
          <p class="post-card-excerpt">${escapeHtml(post.excerpt)}</p>
          <a href="bai-viet.html?slug=${encodeURIComponent(post.slug)}" class="post-card-link">
            Đọc tiếp câu chuyện <span class="arrow">→</span>
          </a>
        </div>
      </article>
    `;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Expose utilities globally for page scripts
  window.NTT = {
    initScrollReveal,
    initCounters,
    showToast,
    renderPostCard,
    escapeHtml
  };

  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initScrollReveal();
    initCounters();
    initHeroParallax();
    initBackToTop();
  });
})();
