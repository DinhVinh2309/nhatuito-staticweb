import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LuArrowRight,
  LuBookOpen,
  LuCalendar,
  LuCamera,
  LuCheck,
  LuClock,
  LuFlower2,
  LuGift,
  LuHeart,
  LuHeartHandshake,
  LuHourglass,
  LuHouse,
  LuLeaf,
  LuMapPin,
  LuNewspaper,
  LuPalette,
  LuShirt,
  LuSmile,
  LuSparkles,
  LuSprout,
  LuStar,
  LuUsers,
  LuZoomIn
} from 'react-icons/lu';
import NeighborhoodHero from '../components/NeighborhoodHero';
import { AnimatedCounter, Reveal } from '../components/UiHelpers';
import { LightboxModal } from '../components/Modals';
import {
  ABOUT_HIGHLIGHTS,
  GROUP_PHOTOS,
  NEWS_POSTS,
  PROJECT_BADGES,
  STATS,
  UPCOMING_EVENTS
} from '../data/siteData';

const PROJECT_ICON_MAP = {
  book: LuBookOpen,
  shirt: LuShirt,
  sparkles: LuSparkles,
  leaf: LuLeaf,
  palette: LuPalette
};

const STAT_ICON_MAP = {
  sprout: LuSprout,
  heart: LuHeart,
  gift: LuGift,
  home: LuHouse
};

export default function HomePage({ onOpenRegister }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    document.title = 'Nhà Tụi Tớ — Tổ chức Công tác Xã hội | Gom nắng nhỏ, gửi yêu thương to';
  }, []);

  const featuredPosts = NEWS_POSTS.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="page-enter">
      {/* 1. HERO: Flat-Vector Animated Pastel Neighborhood & Festival Plaza */}
      <NeighborhoodHero />

      {/* 2. PROJECT PILLARS STRIP */}
      <div className="pillars-strip">
        <div className="container pillars-inner">
          <span className="pillars-label">Các dự án thường niên</span>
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
                  src="/images/hero-illustration.jpg"
                  alt="Các tình nguyện viên trẻ trung của Nhà Tụi Tớ"
                  loading="lazy"
                />
              </div>
              <div className="about-stat-badge">
                <strong>28+</strong>
                <span>Chiến dịch yêu thương</span>
              </div>
            </Reveal>

            <Reveal delay={120} className="about-copy">
              <span className="kicker">
                <LuHeart size={14} /> Về Nhà Tụi Tớ
              </span>
              <h2>Mỗi đóng góp nhỏ bé đều tạo nên sự thay đổi dịu dàng</h2>
              <p>
                Ra đời từ mong muốn biến những ngày cuối tuần thành hành trình ý nghĩa, <strong>Nhà Tụi Tớ</strong> kết nối sinh viên và các bạn trẻ yêu công tác xã hội để cùng thực hiện các dự án giáo dục, tặng quà thiện nguyện và xây dựng không gian vui chơi an toàn cho trẻ em.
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
              <div className="campaign-progress-card">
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
              </div>

              <div className="about-actions-row">
                <button
                  type="button"
                  className="btn btn-butter"
                  onClick={() => onOpenRegister('')}
                >
                  Đồng hành ngay <LuArrowRight size={16} />
                </button>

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
                  <span>190+ Tình nguyện viên</span>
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
              Ba chương trình tiêu biểu mới nhất mà đại gia đình Nhà Tụi Tớ vừa cùng nhau thực hiện bằng tất cả sự nhiệt huyết.
            </p>
          </Reveal>

          <div className="color-cards-grid">
            {featuredPosts.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 100}>
                <article className={`color-card theme-${post.blockTheme || 'sky'}`} style={{ height: '100%' }}>
                  <Link to={`/bai-viet/${post.slug}`} className="color-card-media" aria-label={post.title}>
                    <img src={post.cover} alt={post.title} loading="lazy" />
                    <span className="color-card-date inline-icon">
                      <LuCalendar size={13} /> {post.dateDisplay}
                    </span>
                  </Link>
                  <div className="color-card-body">
                    <h3>
                      <Link to={`/bai-viet/${post.slug}`}>{post.shortTitle || post.title}</Link>
                    </h3>
                    <p>{post.excerpt}</p>
                    <Link to={`/bai-viet/${post.slug}`} className="color-card-cta">
                      Đọc chi tiết <LuArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 38 }}>
            <Link to="/tin-tuc" className="btn btn-outline btn-pill">
              Xem tất cả bài hoạt động <LuArrowRight size={16} />
            </Link>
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

      {/* 6. CÁC HOẠT ĐỘNG SẮP TỚI */}
      <section className="section section-mint" id="sap-toi">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="kicker">
              <LuCalendar size={14} /> Hẹn gặp nhau nhé
            </span>
            <h2>Các hoạt động sắp tới</h2>
            <p>
              Bạn muốn đồng hành cùng tụi tớ ở chuyến đi kế tiếp? Chọn chương trình phù hợp và để lại thông tin đăng ký ngay nhé!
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
                        <button
                          type="button"
                          className={`btn ${isOpen ? 'btn-coral' : 'btn-outline'} btn-sm`}
                          onClick={() => onOpenRegister(evt.title)}
                        >
                          {isOpen ? 'Đăng ký tham gia' : 'Nhận thông báo'} <LuArrowRight size={14} />
                        </button>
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
              <span className="kicker">
                <LuHeartHandshake size={14} /> Luôn mở cửa chào đón bạn
              </span>
              <h2>Muốn trở thành một mảnh ghép của Nhà Tụi Tớ?</h2>
              <p>
                Dù bạn thích chụp ảnh, vẽ vời, gói quà hay chỉ đơn giản muốn góp thêm một đôi tay và một nụ cười — Nhà Tụi Tớ luôn có một vị trí thật ấm dành cho bạn!
              </p>
              <div className="cta-actions">
                <button
                  type="button"
                  className="btn btn-coral btn-pill"
                  onClick={() => onOpenRegister('')}
                >
                  <LuHeart size={15} /> Đăng ký làm tình nguyện viên
                </button>
                <Link to="/tin-tuc" className="btn btn-outline btn-pill">
                  <LuNewspaper size={15} /> Ghé đọc trang Tin tức <LuArrowRight size={15} />
                </Link>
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
