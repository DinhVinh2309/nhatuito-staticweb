/**
 * NHÀ TỤI TỚ — News Page Logic
 * Spotlight bài mới nhất, lọc theo danh mục, tìm kiếm tiếng Việt không dấu, phân trang Xem thêm.
 */

(function () {
  const data = window.NHA_TUI_TO_DATA;
  const { initScrollReveal, renderPostCard, escapeHtml } = window.NTT;

  if (!data) return;

  // Sort newest first
  const allPosts = [...data.posts].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const PAGE_SIZE = 6;

  let activeCategory = 'Tất cả';
  let searchQuery = '';
  let visibleCount = PAGE_SIZE;

  function normalizeVietnamese(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function renderSpotlight() {
    const container = document.getElementById('news-spotlight');
    if (!container || !allPosts.length) return;

    const latest = allPosts[0];
    container.innerHTML = `
      <article class="featured-spotlight reveal">
        <a href="bai-viet.html?slug=${encodeURIComponent(latest.slug)}" class="spotlight-thumb" aria-label="${escapeHtml(latest.title)}">
          <img src="${latest.cover}" alt="${escapeHtml(latest.title)}" />
        </a>
        <div class="spotlight-body">
          <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
            <span class="pill pill-${latest.categoryTheme || 'peach'}">✨ Mới nhất · ${escapeHtml(latest.category)}</span>
            <span style="font-size: 0.86rem; color: var(--ink-muted);">📅 ${escapeHtml(latest.dateDisplay)} · ⏱️ ${escapeHtml(latest.readTime)}</span>
          </div>
          <h2>
            <a href="bai-viet.html?slug=${encodeURIComponent(latest.slug)}">${escapeHtml(latest.title)}</a>
          </h2>
          <p>${escapeHtml(latest.excerpt)}</p>
          <div>
            <a href="bai-viet.html?slug=${encodeURIComponent(latest.slug)}" class="btn btn-primary btn-sm">
              Đọc bài viết mới nhất <span class="arrow">→</span>
            </a>
          </div>
        </div>
      </article>
    `;
    initScrollReveal(container);
  }

  function renderCategoryFilters() {
    const container = document.getElementById('category-filters');
    if (!container) return;

    const categories = ['Tất cả', ...Array.from(new Set(allPosts.map((p) => p.category)))];

    container.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${cat === activeCategory ? 'active' : ''}"
          data-category="${escapeHtml(cat)}"
        >
          ${escapeHtml(cat)}
        </button>
      `
      )
      .join('');

    container.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.category;
        visibleCount = PAGE_SIZE;
        container.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderNewsList();
      });
    });
  }

  function getFilteredPosts() {
    const normQuery = normalizeVietnamese(searchQuery.trim());
    return allPosts.filter((post) => {
      const matchCat = activeCategory === 'Tất cả' || post.category === activeCategory;
      if (!matchCat) return false;
      if (!normQuery) return true;

      const haystack = normalizeVietnamese(
        `${post.title} ${post.excerpt} ${post.category} ${(post.tags || []).join(' ')}`
      );
      return haystack.includes(normQuery);
    });
  }

  function renderNewsList() {
    const grid = document.getElementById('news-grid');
    const emptyEl = document.getElementById('news-empty');
    const metaEl = document.getElementById('news-result-meta');
    const loadMoreWrap = document.getElementById('load-more-wrap');
    const spotlightEl = document.getElementById('news-spotlight');

    if (!grid) return;

    const isDefaultView = activeCategory === 'Tất cả' && !searchQuery.trim();
    if (spotlightEl) {
      spotlightEl.hidden = !isDefaultView;
    }

    const filtered = getFilteredPosts();

    if (!filtered.length) {
      grid.innerHTML = '';
      emptyEl.hidden = false;
      loadMoreWrap.hidden = true;
      metaEl.textContent = 'Không tìm thấy bài viết nào.';
      return;
    }

    emptyEl.hidden = true;
    const toDisplay = filtered.slice(0, visibleCount);

    metaEl.textContent = isDefaultView
      ? `Hiển thị ${toDisplay.length} / ${filtered.length} bài hoạt động của Nhà Tụi Tớ`
      : `Tìm thấy ${filtered.length} bài viết phù hợp`;

    grid.innerHTML = toDisplay.map((post, idx) => renderPostCard(post, (idx % 3) * 80)).join('');
    initScrollReveal(grid);

    loadMoreWrap.hidden = visibleCount >= filtered.length;
  }

  function initInteractions() {
    const searchInput = document.getElementById('news-search');
    const resetBtn = document.getElementById('reset-filters-btn');
    const loadMoreBtn = document.getElementById('load-more-btn');

    searchInput?.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      visibleCount = PAGE_SIZE;
      renderNewsList();
    });

    resetBtn?.addEventListener('click', () => {
      activeCategory = 'Tất cả';
      searchQuery = '';
      visibleCount = PAGE_SIZE;
      if (searchInput) searchInput.value = '';
      renderCategoryFilters();
      renderNewsList();
    });

    loadMoreBtn?.addEventListener('click', () => {
      visibleCount += PAGE_SIZE;
      renderNewsList();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderSpotlight();
    renderCategoryFilters();
    initInteractions();
    renderNewsList();
  });
})();
