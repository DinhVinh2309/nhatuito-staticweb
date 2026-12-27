import { useEffect } from 'react';
import {
  LuCalendar,
  LuChevronLeft,
  LuChevronRight,
  LuMapPin,
  LuX
} from 'react-icons/lu';

export function LightboxModal({ photos, activeIndex, onClose, onNavigate }) {
  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + photos.length) % photos.length);
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % photos.length);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, photos.length, onClose, onNavigate]);

  if (activeIndex === null) return null;
  const photo = photos[activeIndex];
  if (!photo) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-dialog">
        <button type="button" className="icon-btn modal-close" aria-label="Đóng ảnh" onClick={onClose}>
          <LuX size={18} />
        </button>

        <div className="lightbox-img-wrap">
          <img src={photo.src} alt={photo.title} />
        </div>

        <div className="lightbox-caption">
          <div>
            <h3 id="lightbox-title">{photo.title}</h3>
            <p className="inline-icon" style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginTop: 4 }}>
              <LuCalendar size={14} /> {photo.date} · <LuMapPin size={14} /> {photo.location} ({activeIndex + 1}/{photos.length})
            </p>
            <p style={{ marginTop: 6, fontSize: '0.92rem', color: 'var(--ink-soft)' }}>
              {photo.caption}
            </p>
          </div>
          <div className="lightbox-nav">
            <button
              type="button"
              className="icon-btn"
              aria-label="Ảnh trước"
              onClick={() => onNavigate((activeIndex - 1 + photos.length) % photos.length)}
            >
              <LuChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label="Ảnh tiếp theo"
              onClick={() => onNavigate((activeIndex + 1) % photos.length)}
            >
              <LuChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
