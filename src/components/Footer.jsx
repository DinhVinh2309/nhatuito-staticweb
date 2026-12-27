import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa6';
import { LuClock, LuGlobe, LuHeart, LuMail, LuMapPin } from 'react-icons/lu';
import { SITE_INFO } from '../data/siteData';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (e, sectionId) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Link to="/" className="brand">
              <span className="brand-icon">
                <img src="/favicon.svg" alt="" width="30" height="30" />
              </span>
              <span>
                {SITE_INFO.name}
                <span className="brand-sub">{SITE_INFO.tagline}</span>
              </span>
            </Link>
            <p>
              Tổ chức công tác xã hội của những bạn trẻ nhiệt huyết, cùng nhau kiến tạo những chuyến đi thiện nguyện ấm áp, gần gũi và đầy sắc màu.
            </p>
            <div className="social-links">
              <a className="social-pill" href={SITE_INFO.social.facebook} target="_blank" rel="noopener noreferrer">
                <FaFacebookF size={14} /> Facebook
              </a>
              <a className="social-pill" href={SITE_INFO.social.instagram} target="_blank" rel="noopener noreferrer">
                <FaInstagram size={15} /> Instagram
              </a>
              <a className="social-pill" href={SITE_INFO.social.tiktok} target="_blank" rel="noopener noreferrer">
                <FaTiktok size={14} /> TikTok
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h3>Khám phá nhanh</h3>
            <ul>
              <li><Link to="/">Trang chủ</Link></li>
              <li><a href="/#gioi-thieu" onClick={(e) => handleSectionLink(e, 'gioi-thieu')}>Về Nhà Tụi Tớ</a></li>
              <li><a href="/#hoat-dong-noi-bat" onClick={(e) => handleSectionLink(e, 'hoat-dong-noi-bat')}>Các hoạt động nổi bật</a></li>
              <li><a href="/#hinh-tap-the" onClick={(e) => handleSectionLink(e, 'hinh-tap-the')}>Hình tập thể</a></li>
              <li><a href="/#sap-toi" onClick={(e) => handleSectionLink(e, 'sap-toi')}>Hoạt động sắp tới</a></li>
              <li><Link to="/tin-tuc">Trang Tin tức</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Liên hệ tụi tớ</h3>
            <ul>
              <li>
                <a href={`mailto:${SITE_INFO.email}`} className="inline-icon">
                  <LuMail size={15} /> {SITE_INFO.email}
                </a>
              </li>
              <li>
                <a href={SITE_INFO.domain} className="inline-icon">
                  <LuGlobe size={15} /> nhatuito.io.vn
                </a>
              </li>
              <li>
                <span className="inline-icon" style={{ color: 'var(--ink-soft)', fontSize: '0.94rem' }}>
                  <LuMapPin size={15} /> {SITE_INFO.location}
                </span>
              </li>
              <li>
                <span className="inline-icon" style={{ color: 'var(--ink-soft)', fontSize: '0.94rem' }}>
                  <LuClock size={15} /> {SITE_INFO.schedule}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 {SITE_INFO.name}. Mọi quyền được bảo lưu.</span>
          <span className="inline-icon">
            Làm bằng tất cả sự dịu dàng <LuHeart size={14} color="var(--pastel-coral-cta)" fill="var(--pastel-coral-cta)" /> dành cho cộng đồng
          </span>
        </div>
      </div>
    </footer>
  );
}
