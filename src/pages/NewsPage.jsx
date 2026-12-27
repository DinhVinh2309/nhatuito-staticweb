import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LuArrowRight,
  LuCalendar,
  LuClock,
  LuNewspaper,
  LuSearch,
  LuSearchX,
  LuSparkles
} from 'react-icons/lu';
import PostCard from '../components/PostCard';
import { Reveal } from '../components/UiHelpers';
import { NEWS_POSTS } from '../data/siteData';

const PAGE_SIZE = 6;

function normalizeVietnamese(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    document.title = 'Tin tức & Hoạt động — Nhà Tụi Tớ';
  }, []);

  const sortedPosts = useMemo(
    () => [...NEWS_POSTS].sort((a, b) => (b.date || '').localeCompare(a.date || '')),
    []
  );

  const categories = useMemo(
    () => ['Tất cả', ...Array.from(new Set(sortedPosts.map((p) => p.category)))],
    [sortedPosts]
  );

  const filteredPosts = useMemo(() => {
    const query = normalizeVietnamese(searchQuery.trim());
    return sortedPosts.filter((post) => {
      const matchCat = activeCategory === 'Tất cả' || post.category === activeCategory;
      if (!matchCat) return false;
      if (!query) return true;
      const haystack = normalizeVietnamese(
        `${post.title} ${post.excerpt} ${post.category} ${(post.tags || []).join(' ')}`
      );
      return haystack.includes(query);
    });
  }, [sortedPosts, activeCategory, searchQuery]);

  const isDefaultView = activeCategory === 'Tất cả' && !searchQuery.trim();
  const latestPost = sortedPosts[0];
  const visiblePosts = filteredPosts.slice(0, visibleCount);

  const resetFilters = () => {
    setActiveCategory('Tất cả');
    setSearchQuery('');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="page-enter">
      {/* Page Banner */}
      <section className="page-banner">
        <div className="container">
          <span className="kicker">
            <LuNewspaper size={14} /> Bảng tin yêu thương
          </span>
          <h1>Tin tức & Hoạt động Nhà Tụi Tớ</h1>
          <p>
            Nơi tụi tớ kể lại những chuyến đi thiện nguyện, các phiên chợ gây quỹ đáng yêu và biết bao câu chuyện hậu trường ấm áp của cả nhà.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 42 }}>
        <div className="container">
          {/* Spotlight Latest Post */}
          {isDefaultView && latestPost && (
            <Reveal>
              <article className="featured-spotlight">
                <Link to={`/bai-viet/${latestPost.slug}`} className="spotlight-thumb" aria-label={latestPost.title}>
                  <img src={latestPost.cover} alt={latestPost.title} />
                </Link>
                <div className="spotlight-body">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <span className={`pill pill-${latestPost.categoryTheme || 'peach'}`}>
                      <LuSparkles size={13} /> Mới nhất · {latestPost.category}
                    </span>
                    <span className="inline-icon" style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
                      <LuCalendar size={14} /> {latestPost.dateDisplay} · <LuClock size={14} /> {latestPost.readTime}
                    </span>
                  </div>
                  <h2>
                    <Link to={`/bai-viet/${latestPost.slug}`}>{latestPost.title}</Link>
                  </h2>
                  <p>{latestPost.excerpt}</p>
                  <div>
                    <Link to={`/bai-viet/${latestPost.slug}`} className="btn btn-coral btn-sm">
                      Đọc bài viết mới nhất <LuArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* Filter & Search Toolbar */}
          <div className="news-toolbar">
            <div className="filter-pills" role="group" aria-label="Lọc theo danh mục">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => {
                    setActiveCategory(cat);
                    setVisibleCount(PAGE_SIZE);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="search-box">
              <LuSearch size={17} className="search-icon" aria-hidden="true" />
              <label htmlFor="news-search" className="sr-only">
                Tìm kiếm bài viết
              </label>
              <input
                id="news-search"
                type="search"
                placeholder="Tìm bài viết (Trung Thu, sách...)"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
              />
            </div>
          </div>

          <p style={{ fontSize: '0.92rem', color: 'var(--ink-muted)', marginBottom: 20 }}>
            {filteredPosts.length === 0
              ? 'Không tìm thấy bài viết nào.'
              : isDefaultView
                ? `Hiển thị ${visiblePosts.length} / ${filteredPosts.length} bài hoạt động của Nhà Tụi Tớ`
                : `Tìm thấy ${filteredPosts.length} bài viết phù hợp`}
          </p>

          {/* Grid or Empty State */}
          {filteredPosts.length > 0 ? (
            <>
              <div className="cards-grid">
                {visiblePosts.map((post, idx) => (
                  <PostCard key={post.slug} post={post} delay={(idx % 3) * 70} />
                ))}
              </div>

              {visibleCount < filteredPosts.length && (
                <div style={{ textAlign: 'center', marginTop: 38 }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-pill"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  >
                    <LuSparkles size={15} /> Xem thêm bài viết
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="empty-state">
              <div style={{ display: 'inline-flex', padding: 14, borderRadius: 18, background: 'var(--bg-blush)', color: 'var(--pastel-coral-dark)', marginBottom: 12 }}>
                <LuSearchX size={34} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: 8 }}>Chưa tìm thấy bài viết phù hợp rồi!</h3>
              <p style={{ color: 'var(--ink-soft)', marginBottom: 20 }}>
                Bạn thử tìm bằng từ khóa khác hoặc chọn lại mục "Tất cả" để xem toàn bộ tin tức của Nhà Tụi Tớ nhé.
              </p>
              <button type="button" className="btn btn-coral btn-sm" onClick={resetFilters}>
                Xem tất cả bài viết
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
