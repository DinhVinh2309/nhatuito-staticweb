/**
 * NHÀ TỤI TỚ — Article Detail Page Logic
 * Render nội dung bài viết theo ?slug=..., thanh tiến trình đọc bài,
 * nút sao chép liên kết chia sẻ + Toast, và bài viết liên quan.
 */

(function () {
  const data = window.NHA_TUI_TO_DATA;
  const { initScrollReveal, showToast, renderPostCard, escapeHtml } = window.NTT;

  if (!data) return;

  function initReadingProgress() {
    const bar = document.getElementById('reading-progress');
    if (!bar) return;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      bar.style.width = `${pct.toFixed(1)}%`;
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  function copyShareLink() {
    const url = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(url)
        .then(() => showToast('🔗 Đã sao chép liên kết bài viết!'))
        .catch(() => showToast('💛 Bạn hãy sao chép đường dẫn trên thanh địa chỉ nhé!'));
    } else {
      showToast('💛 Bạn hãy sao chép đường dẫn trên thanh địa chỉ nhé!');
    }
  }

  function renderArticle() {
    const container = document.getElementById('article-container');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    const post = data.posts.find((p) => p.slug === slug) || (!slug ? data.posts[0] : null);

    if (!post) {
      document.title = 'Không tìm thấy bài viết — Nhà Tụi Tớ';
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-emoji">💌</div>
          <h3>Ối! Bài viết này không tồn tại hoặc đã chuyển đi</h3>
          <p>Bạn quay lại trang Tin tức để khám phá những câu chuyện đáng yêu khác của Nhà Tụi Tớ nhé!</p>
          <a href="tin-tuc.html" class="btn btn-primary btn-sm">← Quay lại trang Tin tức</a>
        </div>
      `;
      renderRelated(null);
      return;
    }

    document.title = `${post.title} — Nhà Tụi Tớ`;

    const tagsHtml = (post.tags || [])
      .map((tag) => `<span class="tag-chip">#${escapeHtml(tag)}</span>`)
      .join('');

    container.innerHTML = `
      <nav class="breadcrumb reveal" aria-label="Đường dẫn">
        <a href="index.html">Trang chủ</a>
        <span>/</span>
        <a href="tin-tuc.html">Tin tức</a>
        <span>/</span>
        <span>${escapeHtml(post.category)}</span>
      </nav>

      <header class="article-header reveal">
        <span class="pill pill-${post.categoryTheme || 'peach'}">${escapeHtml(post.category)}</span>
        <h1>${escapeHtml(post.title)}</h1>
        <div class="article-meta-bar">
          <div class="article-meta-left">
            <span>✍️ ${escapeHtml(post.author)}</span>
            <span>📅 ${escapeHtml(post.dateDisplay)}</span>
            <span>⏱️ ${escapeHtml(post.readTime)}</span>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="copy-link-top">
            🔗 Chia sẻ
          </button>
        </div>
      </header>

      <div class="article-cover reveal reveal-scale">
        <img src="${post.cover}" alt="${escapeHtml(post.title)}" />
      </div>

      <article class="article-content reveal">
        ${post.content}
        <div class="article-tags">${tagsHtml}</div>
      </article>

      <div class="article-share-box reveal">
        <div>
          <strong style="font-family: var(--font-display); font-size: 1.05rem;">💛 Thấy câu chuyện này dễ thương?</strong>
          <p style="font-size: 0.9rem; color: var(--ink-soft);">Chia sẻ để lan tỏa năng lượng tích cực cùng Nhà Tụi Tớ nhé!</p>
        </div>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <button type="button" class="btn btn-primary btn-sm" id="copy-link-bottom">
            🔗 Sao chép liên kết
          </button>
          <a href="tin-tuc.html" class="btn btn-secondary btn-sm">
            ← Xem tin khác
          </a>
        </div>
      </div>
    `;

    initScrollReveal(container);

    document.getElementById('copy-link-top')?.addEventListener('click', copyShareLink);
    document.getElementById('copy-link-bottom')?.addEventListener('click', copyShareLink);

    renderRelated(post);
  }

  function renderRelated(currentPost) {
    const grid = document.getElementById('related-posts-grid');
    if (!grid) return;

    const others = data.posts.filter((p) => !currentPost || p.slug !== currentPost.slug);
    others.sort((a, b) => {
      const aSame = currentPost && a.category === currentPost.category ? 1 : 0;
      const bSame = currentPost && b.category === currentPost.category ? 1 : 0;
      return bSame - aSame;
    });

    const related = others.slice(0, 3);
    grid.innerHTML = related.map((p, idx) => renderPostCard(p, idx * 90)).join('');
    initScrollReveal(grid);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initReadingProgress();
    renderArticle();
  });
})();
