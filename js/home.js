/**
 * NHÀ TỤI TỚ — Home Page Logic
 * Render: Stats Counters, Featured Activities, Polaroid Group Gallery + Lightbox,
 * Upcoming Events + Registration Modal.
 */

(function () {
  const data = window.NHA_TUI_TO_DATA;
  const { initScrollReveal, initCounters, showToast, renderPostCard, escapeHtml } = window.NTT;

  if (!data) return;

  /* 1. Render Stats Counters */
  function renderStats() {
    const container = document.getElementById('stats-grid');
    if (!container) return;

    container.innerHTML = data.stats
      .map(
        (stat, idx) => `
        <div class="stat-card reveal" data-theme="${stat.theme}" style="--delay: ${idx * 90}ms">
          <span class="stat-emoji" aria-hidden="true">${stat.emoji}</span>
          <div class="stat-number" data-counter data-target="${stat.target}" data-suffix="${stat.suffix}">0${stat.suffix}</div>
          <div class="stat-label">${escapeHtml(stat.label)}</div>
        </div>
      `
      )
      .join('');

    initScrollReveal(container);
    initCounters(container);
  }

  /* 2. Render Featured Activities */
  function renderFeaturedPosts() {
    const container = document.getElementById('featured-posts-grid');
    if (!container) return;

    const featured = data.posts.filter((p) => p.featured).slice(0, 3);
    container.innerHTML = featured.map((post, idx) => renderPostCard(post, idx * 100)).join('');
    initScrollReveal(container);
  }

  /* 3. Render Polaroid Group Photos + Lightbox */
  let currentPhotoIndex = 0;

  function renderPolaroidGallery() {
    const container = document.getElementById('polaroid-grid');
    if (!container) return;

    container.innerHTML = data.groupPhotos
      .map(
        (photo, idx) => `
        <article
          class="polaroid-card reveal"
          style="--tilt: ${photo.tilt}; --delay: ${idx * 80}ms"
          tabindex="0"
          role="button"
          aria-label="Phóng to ảnh: ${escapeHtml(photo.title)}"
          data-photo-index="${idx}"
        >
          <span class="washi-tape ${photo.tapeColor}" style="--tape-tilt: ${photo.tapeTilt}" aria-hidden="true"></span>
          <div class="polaroid-photo">
            <img src="${photo.src}" alt="${escapeHtml(photo.title)}" loading="lazy" />
            <span class="polaroid-zoom-hint" aria-hidden="true">🔍</span>
          </div>
          <div class="polaroid-caption">
            <h3>${escapeHtml(photo.title)}</h3>
            <p>📅 ${escapeHtml(photo.date)} · 📍 ${escapeHtml(photo.location)}</p>
          </div>
        </article>
      `
      )
      .join('');

    initScrollReveal(container);

    container.querySelectorAll('.polaroid-card').forEach((card) => {
      const openHandler = () => openLightbox(Number(card.dataset.photoIndex));
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });
    });
  }

  function openLightbox(index) {
    const modal = document.getElementById('lightbox-modal');
    if (!modal) return;
    currentPhotoIndex = (index + data.groupPhotos.length) % data.groupPhotos.length;
    updateLightboxContent();
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add('open'));
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
      modal.hidden = true;
    }, 280);
  }

  function updateLightboxContent() {
    const photo = data.groupPhotos[currentPhotoIndex];
    if (!photo) return;
    document.getElementById('lightbox-img').src = photo.src;
    document.getElementById('lightbox-img').alt = photo.title;
    document.getElementById('lightbox-title').textContent = photo.title;
    document.getElementById('lightbox-meta').textContent = `📅 ${photo.date} · 📍 ${photo.location} (${currentPhotoIndex + 1}/${data.groupPhotos.length})`;
    document.getElementById('lightbox-desc').textContent = photo.caption;
  }

  function initLightboxEvents() {
    const modal = document.getElementById('lightbox-modal');
    if (!modal) return;

    document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
    document.getElementById('lightbox-prev')?.addEventListener('click', () => {
      currentPhotoIndex = (currentPhotoIndex - 1 + data.groupPhotos.length) % data.groupPhotos.length;
      updateLightboxContent();
    });
    document.getElementById('lightbox-next')?.addEventListener('click', () => {
      currentPhotoIndex = (currentPhotoIndex + 1) % data.groupPhotos.length;
      updateLightboxContent();
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') {
        currentPhotoIndex = (currentPhotoIndex - 1 + data.groupPhotos.length) % data.groupPhotos.length;
        updateLightboxContent();
      }
      if (e.key === 'ArrowRight') {
        currentPhotoIndex = (currentPhotoIndex + 1) % data.groupPhotos.length;
        updateLightboxContent();
      }
    });
  }

  /* 4. Render Upcoming Activities + Registration Modal */
  function renderUpcomingEvents() {
    const container = document.getElementById('upcoming-grid');
    if (!container) return;

    container.innerHTML = data.upcomingEvents
      .map((evt, idx) => {
        const isOpen = evt.status === 'open';
        return `
        <article class="event-card reveal" style="--delay: ${idx * 90}ms">
          <div class="event-date-box theme-${evt.theme}">
            <span class="event-day">${escapeHtml(evt.day)}</span>
            <span class="event-month">${escapeHtml(evt.month)}</span>
          </div>
          <div class="event-body">
            <div class="event-top-row">
              <span class="pill pill-${evt.categoryTheme}">${escapeHtml(evt.category)}</span>
              <span class="status-badge ${isOpen ? 'status-open' : 'status-soon'}">
                ${isOpen ? '<span class="status-dot" aria-hidden="true"></span>' : '⏳'}
                ${escapeHtml(evt.statusLabel)}
              </span>
            </div>
            <h3>${escapeHtml(evt.title)}</h3>
            <p>${escapeHtml(evt.description)}</p>
            <div class="event-details">
              <span>🕒 ${escapeHtml(evt.time)}</span>
              <span>📍 ${escapeHtml(evt.location)}</span>
            </div>
            <div class="event-footer">
              <span class="event-slots">✨ ${escapeHtml(evt.slots)}</span>
              <button
                type="button"
                class="btn ${isOpen ? 'btn-primary' : 'btn-secondary'} btn-sm"
                data-register-event="${escapeHtml(evt.title)}"
              >
                ${isOpen ? 'Đăng ký tham gia' : 'Nhận thông báo'} <span class="arrow">→</span>
              </button>
            </div>
          </div>
        </article>
      `;
      })
      .join('');

    initScrollReveal(container);

    container.querySelectorAll('[data-register-event]').forEach((btn) => {
      btn.addEventListener('click', () => openRegisterModal(btn.dataset.registerEvent));
    });
  }

  function openRegisterModal(eventName) {
    const modal = document.getElementById('register-modal');
    if (!modal) return;
    const titleEl = document.getElementById('register-modal-title');
    const subEl = document.getElementById('register-modal-sub');

    if (eventName) {
      titleEl.textContent = eventName;
      subEl.textContent = 'Điền nhanh thông tin của bạn để Nhà Tụi Tớ giữ chỗ và gửi lịch chi tiết nhé!';
    } else {
      titleEl.textContent = 'Đăng ký làm tình nguyện viên';
      subEl.textContent = 'Chào mừng bạn đến với Nhà Tụi Tớ! Hãy để lại thông tin để tụi tớ kết nối nhé.';
    }

    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add('open'));
    document.body.style.overflow = 'hidden';
  }

  function closeRegisterModal() {
    const modal = document.getElementById('register-modal');
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
      modal.hidden = true;
    }, 280);
  }

  function initRegisterModal() {
    const modal = document.getElementById('register-modal');
    const form = document.getElementById('register-form');
    if (!modal || !form) return;

    document.getElementById('open-general-register')?.addEventListener('click', () => openRegisterModal(''));
    document.getElementById('register-close')?.addEventListener('click', closeRegisterModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeRegisterModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeRegisterModal();
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('reg-name').value.trim();
      form.reset();
      closeRegisterModal();
      showToast(`💛 Cảm ơn ${name || 'bạn'}! Nhà Tụi Tớ đã nhận thông tin đăng ký.`);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderStats();
    renderFeaturedPosts();
    renderPolaroidGallery();
    initLightboxEvents();
    renderUpcomingEvents();
    initRegisterModal();
  });
})();
