import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  LuArrowLeft,
  LuArrowRight,
  LuCalendar,
  LuClock,
  LuFileX,
  LuHeart,
  LuPenLine,
  LuShare2,
  LuSparkles
} from 'react-icons/lu';
import PostCard from '../components/PostCard';
import { NEWS_POSTS } from '../data/siteData';

export default function ArticlePage({ onShowToast }) {
  const { slug } = useParams();
  const [readProgress, setReadProgress] = useState(0);

  const post = useMemo(
    () => NEWS_POSTS.find((p) => p.slug === slug) || (!slug ? NEWS_POSTS[0] : null),
    [slug]
  );

  const relatedPosts = useMemo(() => {
    const others = NEWS_POSTS.filter((p) => !post || p.slug !== post.slug);
    others.sort((a, b) => {
      const aSame = post && a.category === post.category ? 1 : 0;
      const bSame = post && b.category === post.category ? 1 : 0;
      return bSame - aSame;
    });
    return others.slice(0, 3);
  }, [post]);

  useEffect(() => {
    document.title = post ? `${post.title} — Nhà Tụi Tớ` : 'Không tìm thấy bài viết — Nhà Tụi Tớ';
  }, [post]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setReadProgress(pct);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, [slug]);

  const handleCopyLink = () => {
    const url = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(url)
        .then(() => onShowToast('Đã sao chép liên kết bài viết!'))
        .catch(() => onShowToast('Bạn hãy sao chép đường dẫn trên thanh địa chỉ nhé!'));
    } else {
      onShowToast('Bạn hãy sao chép đường dẫn trên thanh địa chỉ nhé!');
    }
  };

  return (
    <div className="page-enter">
      {/* Fixed Solid Pastel Reading Progress Bar */}
      <div
        className="reading-progress"
        style={{ width: `${readProgress.toFixed(1)}%` }}
        aria-hidden="true"
      />

      <section className="section" style={{ paddingTop: 42 }}>
        <div className="container">
          <div className="article-wrap">
            {post ? (
              <>
                <nav className="breadcrumb" aria-label="Đường dẫn">
                  <Link to="/">Trang chủ</Link>
                  <span>/</span>
                  <Link to="/tin-tuc">Tin tức</Link>
                  <span>/</span>
                  <span>{post.category}</span>
                </nav>

                <header className="article-header">
                  <span className={`pill pill-${post.categoryTheme || 'peach'}`}>{post.category}</span>
                  <h1>{post.title}</h1>
                  <div className="article-meta-bar">
                    <div className="article-meta-left">
                      <span className="inline-icon">
                        <LuPenLine size={15} /> {post.author}
                      </span>
                      <span className="inline-icon">
                        <LuCalendar size={15} /> {post.dateDisplay}
                      </span>
                      <span className="inline-icon">
                        <LuClock size={15} /> {post.readTime}
                      </span>
                    </div>
                    <button type="button" className="btn btn-outline btn-sm" onClick={handleCopyLink}>
                      <LuShare2 size={14} /> Chia sẻ
                    </button>
                  </div>
                </header>

                <div className="article-cover">
                  <img src={post.cover} alt={post.title} />
                </div>

                <article className="article-content">
                  <div dangerouslySetInnerHTML={{ __html: post.content }} />
                  <div className="article-tags">
                    {(post.tags || []).map((tag) => (
                      <span className="tag-chip" key={tag}>
                        #{tag}
                      </span>
                    ))}
                  </div>
                </article>

                <div className="article-share-box">
                  <div>
                    <strong className="inline-icon" style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                      <LuHeart size={16} color="var(--pastel-coral-cta)" /> Thấy câu chuyện này dễ thương?
                    </strong>
                    <p style={{ fontSize: '0.9rem', color: 'var(--ink-soft)', marginTop: 4 }}>
                      Chia sẻ để lan tỏa năng lượng tích cực cùng Nhà Tụi Tớ nhé!
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button type="button" className="btn btn-coral btn-sm" onClick={handleCopyLink}>
                      <LuShare2 size={14} /> Sao chép liên kết
                    </button>
                    <Link to="/tin-tuc" className="btn btn-outline btn-sm">
                      <LuArrowLeft size={14} /> Xem tin khác
                    </Link>
                  </div>
                </div>
              </>
            ) : (
              <div className="empty-state">
                <div style={{ display: 'inline-flex', padding: 14, borderRadius: 18, background: 'var(--bg-blush)', color: 'var(--pastel-coral-dark)', marginBottom: 12 }}>
                  <LuFileX size={34} />
                </div>
                <h3 style={{ fontSize: '1.35rem', marginBottom: 8 }}>
                  Ối! Bài viết này không tồn tại hoặc đã chuyển đi
                </h3>
                <p style={{ color: 'var(--ink-soft)', marginBottom: 20 }}>
                  Bạn quay lại trang Tin tức để khám phá những câu chuyện đáng yêu khác của Nhà Tụi Tớ nhé!
                </p>
                <Link to="/tin-tuc" className="btn btn-coral btn-sm">
                  <LuArrowLeft size={14} /> Quay lại trang Tin tức
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="section section-warm">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="kicker">
                <LuSparkles size={14} /> Đọc thêm nhé
              </span>
              <h2>Bài viết liên quan</h2>
            </div>
            <Link to="/tin-tuc" className="btn btn-outline btn-sm">
              Tất cả tin tức <LuArrowRight size={14} />
            </Link>
          </div>

          <div className="cards-grid">
            {relatedPosts.map((relPost, idx) => (
              <PostCard key={relPost.slug} post={relPost} delay={idx * 80} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
