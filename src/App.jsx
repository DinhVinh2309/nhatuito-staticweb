import { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { RegisterModal } from './components/Modals';
import { BackToTop, Toast } from './components/UiHelpers';
import HomePage from './pages/HomePage';
import NewsPage from './pages/NewsPage';
import ArticlePage from './pages/ArticlePage';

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
  const [registerState, setRegisterState] = useState({ open: false, eventName: '' });
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(''), 3000);
  }, []);

  const openRegister = useCallback((eventName = '') => {
    setRegisterState({ open: true, eventName });
  }, []);

  const closeRegister = useCallback(() => {
    setRegisterState((prev) => ({ ...prev, open: false }));
  }, []);

  return (
    <>
      <ScrollManager />
      <Header onOpenRegister={openRegister} />

      <main>
        <Routes>
          <Route path="/" element={<HomePage onOpenRegister={openRegister} />} />
          <Route path="/tin-tuc" element={<NewsPage />} />
          <Route path="/bai-viet/:slug" element={<ArticlePage onShowToast={showToast} />} />
          <Route path="*" element={<HomePage onOpenRegister={openRegister} />} />
        </Routes>
      </main>

      <Footer />

      <RegisterModal
        isOpen={registerState.open}
        eventName={registerState.eventName}
        onClose={closeRegister}
        onSuccess={showToast}
      />

      <BackToTop />
      <Toast message={toastMessage} />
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
