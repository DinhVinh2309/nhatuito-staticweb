import { useEffect, useState } from 'react';
import {
  LuCalendar,
  LuCamera,
  LuCheck,
  LuClock,
  LuExternalLink,
  LuFlower2,
  LuGift,
  LuHeart,
  LuHeartHandshake,
  LuHourglass,
  LuHouse,
  LuLeaf,
  LuMapPin,
  LuNewspaper,
  LuSmile,
  LuSparkles,
  LuSprout,
  LuStar,
  LuStore,
  LuTent,
  LuUsers,
  LuUtensils,
  LuZoomIn
} from 'react-icons/lu';
import NeighborhoodHero from '../components/NeighborhoodHero';
import { AnimatedCounter, Reveal } from '../components/UiHelpers';
import { LightboxModal } from '../components/Modals';
import { TetCornerBranch } from '../components/TetDecorations';
import {
  ABOUT_HIGHLIGHTS,
  GROUP_PHOTOS,
  NEWS_POSTS,
  PROJECT_BADGES,
  SITE_INFO,
  STATS,
  UPCOMING_EVENTS
} from '../data/siteData';

const PROJECT_ICON_MAP = {
  utensils: LuUtensils,
  flower: LuFlower2,
  sprout: LuSprout,
  tent: LuTent,
  store: LuStore
};

const STAT_ICON_MAP = {
  sprout: LuSprout,
  heart: LuHeart,
  gift: LuGift,
  home: LuHouse
};

export default function HomePage({ isDark }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    document.title = 'Nhà Tụi Tớ - Tổ chức Công tác Xã hội | Đoàn kết - Đồng sức - Đồng lòng';
  }, []);

  const featuredPosts = NEWS_POSTS.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="page-enter">
      {/* 1. HERO: Flat-Vector Animated Pastel Neighborhood & Festival Plaza */}
      <NeighborhoodHero isDark={isDark} />

      {/* 2. PROJECT PILLARS STRIP */}
      <div className="pillars-strip">
        <div className="container pillars-inner">
          <span className="pillars-label">Các hoạt động thường niên</span>
          <div className="pillars-list">
            {PROJECT_BADGES.map((project) => {
              const Icon = PROJECT_ICON_MAP[project.iconKey] || LuSparkles;
              return (
                <span className="pillar-badge" key={project.name}>
                  <Icon size={17} color="var(--pastel-coral-cta)" />
                  {project.name}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. GIỚI THIỆU (ABOUT US — Asymmetric Editorial Split) */}
      <section className="section" id="gioi-thieu">
        <div className="container">
          <div className="about-split">
            <Reveal className="about-visual">
              <div className="about-backdrop-shape" aria-hidden="true" />
              <div className="about-photo-frame">
                <img
                  src="/images/hinhtapthe.jpg"
                  alt="Các tình nguyện viên trẻ trung của Nhà Tụi Tớ"
                  loading="lazy"
                />
              </div>
              <div className="about-stat-badge">
                <strong>20+</strong>
                <span>Hoạt động cộng đồng</span>
              </div>
            </Reveal>

            <Reveal delay={120} className="about-copy">
              <span className="kicker">
                <LuHeart size={14} /> Về Nhà Tụi Tớ
              </span>
              <h2>Xây nhiệt huyết - Dựng tuổi trẻ - Kết ý chí - Nối vòng tay</h2>
              <p>
                <strong>Nhà Tụi Tớ</strong> ra đời với mong muốn tạo ra một “ngôi nhà nhỏ” - nơi lưu giữ, chia sẻ và lan tỏa những khoảnh khắc đẹp, hoạt động sôi nổi và câu chuyện ý nghĩa của tập thể.
              </p>

              <ul className="about-checklist">
                {ABOUT_HIGHLIGHTS.map((item) => (
                  <li key={item}>
                    <span className="check-dot" aria-hidden="true">
                      <LuCheck size={13} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Signature Campaign Progress Bar (Solid Pastel, No Gradient) */}
              {/* <div className="campaign-progress-card">
                <div className="progress-head">
                  <span className="inline-icon">
                    <LuShirt size={16} color="var(--pastel-coral-dark)" /> Tiến độ quỹ Áo Ấm Mùa Đông 2026
                  </span>
                  <span style={{ color: 'var(--pastel-coral-dark)' }}>82%</span>
                </div>
                <div
                  className="progress-track"
                  role="progressbar"
                  aria-valuenow={82}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div className="progress-fill" style={{ width: '82%' }} />
                </div>
              </div> */}

              <div className="about-actions-row">
                <div className="volunteer-avatars">
                  <div className="avatar-stack" aria-hidden="true">
                    <span className="avatar-dot" style={{ background: '#FDE1DC', color: '#A34542' }}>
                      <LuFlower2 size={16} />
                    </span>
                    <span className="avatar-dot" style={{ background: '#DAF0FF', color: '#2F6A9A' }}>
                      <LuSmile size={16} />
                    </span>
                    <span className="avatar-dot" style={{ background: '#D7F2E7', color: '#276B53' }}>
                      <LuLeaf size={16} />
                    </span>
                    <span className="avatar-dot" style={{ background: '#EAE2FA', color: '#5D449B' }}>
                      <LuStar size={16} />
                    </span>
                  </div>
                  <span>20+ Tình nguyện viên</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Animated Stats Counters */}
          <div className="stats-grid">
            {STATS.map((stat, idx) => {
              const Icon = STAT_ICON_MAP[stat.iconKey] || LuHeart;
              return (
                <Reveal key={stat.label} delay={idx * 80}>
                  <div className="stat-card" data-theme={stat.theme}>
                    <div className="stat-icon-wrap" aria-hidden="true">
                      <Icon size={22} />
                    </div>
                    <div className="stat-number">
                      <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                    </div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CÁC HOẠT ĐỘNG NỔI BẬT (3-Column Pastel Color-Blocked Cards) */}
      <section className="section section-warm" id="hoat-dong-noi-bat">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="kicker">
              <LuSparkles size={14} /> Dấu ấn yêu thương
            </span>
            <h2>
              Cùng tụi tớ lan tỏa <span>những hoạt động nổi bật</span>
            </h2>
            <p>
              Những chương trình tiêu biểu mới nhất mà đại gia đình Nhà Tụi Tớ vừa cùng nhau thực hiện bằng tất cả sự nhiệt huyết.
            </p>
          </Reveal>

          <div className="color-cards-grid">
            {featuredPosts.map((post, idx) => {
              const postUrl = post.facebookUrl || SITE_INFO.social.facebook;
              return (
                <Reveal key={post.slug} delay={idx * 100}>
                  <article className={`color-card theme-${post.blockTheme || 'sky'}`} style={{ height: '100%' }}>
                    <a
                      href={postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="color-card-media"
                      aria-label={post.title}
                    >
                      <img src={post.cover} alt={post.title} loading="lazy" />
                      <span className="color-card-date inline-icon">
                        <LuCalendar size={13} /> {post.dateDisplay}
                      </span>
                    </a>
                    <div className="color-card-body">
                      <h3>
                        <a href={postUrl} target="_blank" rel="noopener noreferrer">
                          {post.shortTitle || post.title}
                        </a>
                      </h3>
                      <p>{post.excerpt}</p>
                      <a
                        href={postUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="color-card-cta"
                      >
                        Đọc chi tiết <LuExternalLink size={14} />
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 38 }}>
            <a
              href={SITE_INFO.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-pill"
            >
              Xem thêm tin tức <LuExternalLink size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* 5. HÌNH TẬP THỂ (Polaroid Scrapbook Gallery + Lightbox) */}
      <section className="section" id="hinh-tap-the">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="kicker">
              <LuCamera size={14} /> Góc kỷ niệm
            </span>
            <h2>Hình tập thể Nhà Tụi Tớ</h2>
            <p>
              Mỗi tấm ảnh là một chuyến đi ngập tràn tiếng cười. Nhấn vào từng khung Polaroid để xem phóng to và câu chuyện phía sau nhé!
            </p>
          </Reveal>

          <div className="polaroid-grid">
            {GROUP_PHOTOS.map((photo, idx) => (
              <Reveal key={photo.id} delay={(idx % 3) * 80}>
                <article
                  className="polaroid-card"
                  style={{ '--tilt': photo.tilt }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Phóng to ảnh: ${photo.title}`}
                  onClick={() => setLightboxIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxIndex(idx);
                    }
                  }}
                >
                  <span
                    className={`washi-tape ${photo.tapeColor}`}
                    style={{ '--tape-tilt': photo.tapeTilt }}
                    aria-hidden="true"
                  />
                  <div className="polaroid-photo">
                    <img src={photo.src} alt={photo.title} loading="lazy" />
                    <span className="polaroid-zoom-hint" aria-hidden="true">
                      <LuZoomIn size={16} />
                    </span>
                  </div>
                  <div className="polaroid-caption">
                    <h3>{photo.title}</h3>
                    <p className="inline-icon" style={{ justifyContent: 'center' }}>
                      <LuCalendar size={13} /> {photo.date} · <LuMapPin size={13} /> {photo.location}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CÁC HOẠT ĐỘNG SẮP TỚI (Màu sắc Tết Pastel & Cành hoa mai/đào + Pháo Tết) */}
      <section className="section section-tet" id="sap-toi">
        <TetCornerBranch side="left" variant="mai" showFirecracker className="section-tet-branch" />
        <TetCornerBranch side="right" variant="dao" showFirecracker={false} className="section-tet-branch" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <Reveal className="section-header-center">
            <span className="kicker">
              <LuCalendar size={14} /> Đón Xuân cùng tụi tớ
            </span>
            <h2>Các hoạt động sắp tới</h2>
            <p>
              Cùng theo dõi lịch các chương trình và chiến dịch mùa Tết sắp diễn ra của đại gia đình Nhà Tụi Tớ nhé!
            </p>
          </Reveal>

          <div className="upcoming-grid">
            {UPCOMING_EVENTS.map((evt, idx) => {
              const isOpen = evt.status === 'open';
              return (
                <Reveal key={evt.id} delay={(idx % 2) * 90}>
                  <article className="event-card" style={{ height: '100%' }}>
                    <div className={`event-date-box theme-${evt.theme}`}>
                      <span className="event-day">{evt.day}</span>
                      <span className="event-month">{evt.month}</span>
                    </div>

                    <div className="event-body">
                      <div className="event-top-row">
                        <span className={`pill pill-${evt.categoryTheme}`}>{evt.category}</span>
                        <span className={`status-badge ${isOpen ? 'status-open' : 'status-soon'}`}>
                          {isOpen ? (
                            <span className="status-dot" aria-hidden="true" />
                          ) : (
                            <LuHourglass size={13} />
                          )}
                          {evt.statusLabel}
                        </span>
                      </div>

                      <h3>{evt.title}</h3>
                      <p>{evt.description}</p>

                      <div className="event-details">
                        <span className="event-detail-item">
                          <LuClock size={14} /> {evt.time}
                        </span>
                        <span className="event-detail-item">
                          <LuMapPin size={14} /> {evt.location}
                        </span>
                      </div>

                      <div className="event-footer">
                        <span className="event-slots inline-icon">
                          <LuUsers size={14} /> {evt.slots}
                        </span>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. CTA BANNER */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="cta-banner">
              <TetCornerBranch side="left" variant="dao" showFirecracker={false} className="cta-tet-branch" />
              <TetCornerBranch side="right" variant="mai" showFirecracker className="cta-tet-branch" />
              <div style={{ position: 'relative', zIndex: 2 }}>
                <span className="kicker">
                  <LuHeartHandshake size={14} /> Luôn mở cửa chào đón bạn
                </span>
                <h2>Muốn trở thành một mảnh ghép của Nhà Tụi Tớ?</h2>
                <p>
                  Dù bạn thích chụp ảnh, vẽ vời, gói quà hay chỉ đơn giản muốn góp thêm một đôi tay và một nụ cười - Nhà Tụi Tớ luôn có một vị trí thật ấm dành cho bạn!
                </p>
                <div className="cta-actions">
                  <a
                    href={SITE_INFO.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-coral btn-pill"
                  >
                    <LuNewspaper size={15} /> Ghé Fanpage Nhà Tụi Tớ <LuExternalLink size={15} />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Lightbox Modal for Polaroid Photos */}
      <LightboxModal
        photos={GROUP_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
