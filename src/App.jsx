import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { BackToTop } from './components/UiHelpers';
import { TetPetalsOverlay } from './components/TetDecorations';
import HomePage from './pages/HomePage';
// Tạm ẩn trang Tin tức & Chi tiết bài viết nội bộ (mở lại khi cần dùng)
// import NewsPage from './pages/NewsPage';
// import ArticlePage from './pages/ArticlePage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    return localStorage.getItem('ntt-theme') === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('ntt-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const isDark = theme === 'dark';

  return (
    <>
      <ScrollManager />
      <TetPetalsOverlay />
      <Header isDark={isDark} onToggleTheme={toggleTheme} />

      <main>
        <Routes>
          <Route path="/" element={<HomePage isDark={isDark} />} />
          {/* Tạm ẩn route trang Tin tức & Chi tiết bài viết nội bộ
          <Route path="/tin-tuc" element={<NewsPage />} />
          <Route path="/bai-viet/:slug" element={<ArticlePage />} />
          */}
          <Route path="*" element={<HomePage isDark={isDark} />} />
        </Routes>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
