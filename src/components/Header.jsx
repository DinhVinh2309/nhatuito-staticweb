import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LuCalendar,
  LuCamera,
  LuExternalLink,
  LuHeart,
  LuHouse,
  LuMenu,
  LuMoon,
  LuNewspaper,
  LuSparkles,
  LuSun,
  LuX
} from 'react-icons/lu';
import { SITE_INFO } from '../data/siteData';

export default function Header({ isDark, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleSectionClick = (e, sectionId) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isHome = location.pathname === '/';

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Trang chủ Nhà Tụi Tớ">
            <span className="brand-icon">
              <img src="/images/logo.png" alt="Logo Nhà Tụi Tớ" width="42" height="42" />
            </span>
            <span>
              {SITE_INFO.name}
              <span className="brand-sub">{SITE_INFO.subName}</span>
            </span>
          </Link>

          <nav aria-label="Điều hướng chính">
            <ul className="nav-links">
              <li>
                <Link to="/" className={isHome && !location.hash ? 'active' : ''}>
                  Trang chủ
                </Link>
              </li>
              <li>
                <a href="/#gioi-thieu" onClick={(e) => handleSectionClick(e, 'gioi-thieu')}>
                  Giới thiệu
                </a>
              </li>
              <li>
                <a href="/#hoat-dong-noi-bat" onClick={(e) => handleSectionClick(e, 'hoat-dong-noi-bat')}>
                  Hoạt động
                </a>
              </li>
              <li>
                <a href="/#hinh-tap-the" onClick={(e) => handleSectionClick(e, 'hinh-tap-the')}>
                  Hình tập thể
                </a>
              </li>
              <li>
                <a href="/#sap-toi" onClick={(e) => handleSectionClick(e, 'sap-toi')}>
                  Sắp tới
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-icon"
                >
                  Tin tức <LuExternalLink size={13} />
                </a>
              </li>
            </ul>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="header-icon-link"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối hoàng hôn'}
              title={isDark ? 'Chế độ ban ngày' : 'Chế độ hoàng hôn / tối'}
            >
              {isDark ? <LuSun size={18} /> : <LuMoon size={18} />}
            </button>
          </div>

          <div className="mobile-header-controls">
            <button
              type="button"
              className="header-icon-link"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối hoàng hôn'}
            >
              {isDark ? <LuSun size={18} /> : <LuMoon size={18} />}
            </button>
            <button
              type="button"
              className="menu-toggle"
              aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu điều hướng'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <LuX size={20} /> : <LuMenu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <nav className="mobile-nav" aria-label="Menu di động">
          <ul>
            <li>
              <Link to="/" className={isHome ? 'active' : ''}>
                <LuHouse size={18} /> Trang chủ
              </Link>
            </li>
            <li>
              <a href="/#gioi-thieu" onClick={(e) => handleSectionClick(e, 'gioi-thieu')}>
                <LuHeart size={18} /> Về Nhà Tụi Tớ
              </a>
            </li>
            <li>
              <a href="/#hoat-dong-noi-bat" onClick={(e) => handleSectionClick(e, 'hoat-dong-noi-bat')}>
                <LuSparkles size={18} /> Hoạt động nổi bật
              </a>
            </li>
            <li>
              <a href="/#hinh-tap-the" onClick={(e) => handleSectionClick(e, 'hinh-tap-the')}>
                <LuCamera size={18} /> Hình tập thể
              </a>
            </li>
            <li>
              <a href="/#sap-toi" onClick={(e) => handleSectionClick(e, 'sap-toi')}>
                <LuCalendar size={18} /> Hoạt động sắp tới
              </a>
            </li>
            <li>
              <a
                href={SITE_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LuNewspaper size={18} /> Tin tức (Facebook)
              </a>
            </li>
          </ul>
        </nav>
      )}
    </>
  );
}
