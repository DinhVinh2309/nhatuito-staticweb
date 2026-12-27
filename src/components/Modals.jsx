import { useEffect, useState } from 'react';
import {
  LuCalendar,
  LuChevronLeft,
  LuChevronRight,
  LuHeartHandshake,
  LuMapPin,
  LuSend,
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

export function RegisterModal({ isOpen, eventName, onClose, onSuccess }) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const submittedName = name.trim();
    setName('');
    setContact('');
    setNote('');
    onClose();
    onSuccess(`Cảm ơn ${submittedName || 'bạn'}! Nhà Tụi Tớ đã nhận thông tin đăng ký.`);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="register-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="register-dialog">
        <button type="button" className="icon-btn modal-close" aria-label="Đóng biểu mẫu" onClick={onClose}>
          <LuX size={18} />
        </button>

        <span className="pill pill-peach">
          <LuHeartHandshake size={14} /> Đăng ký đồng hành
        </span>
        <h3 id="register-modal-title">{eventName || 'Đăng ký làm tình nguyện viên'}</h3>
        <p className="modal-sub">
          {eventName
            ? 'Điền nhanh thông tin của bạn để Nhà Tụi Tớ giữ chỗ và gửi lịch chi tiết nhé!'
            : 'Chào mừng bạn đến với Nhà Tụi Tớ! Hãy để lại thông tin để tụi tớ kết nối nhé.'}
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="reg-name">Tên của bạn *</label>
            <input
              id="reg-name"
              type="text"
              autoComplete="name"
              placeholder="Ví dụ: Nguyễn Minh Anh"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="reg-contact">Email hoặc Số điện thoại / Zalo *</label>
            <input
              id="reg-contact"
              type="text"
              autoComplete="email"
              placeholder="Ví dụ: minhanh@gmail.com hoặc 09xx..."
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="reg-note">Lời nhắn nho nhỏ (tuỳ chọn)</label>
            <textarea
              id="reg-note"
              rows={3}
              placeholder="Bạn muốn tham gia ban Hậu cần, Truyền thông hay đi trao quà cùng tụi tớ?"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-coral" style={{ width: '100%' }}>
            <LuSend size={15} /> Gửi đăng ký
          </button>
        </form>
      </div>
    </div>
  );
}
