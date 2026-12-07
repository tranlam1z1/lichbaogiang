import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '../api/client.js';
import { useAuth } from '../auth/AuthContext.jsx';
import { CREATOR_ANNOUNCEMENT, creatorNoticeForPage, DISMISS_STORAGE_KEY, dismissedIds, loginKey, pendingModals, withDismissed } from '../lib/announcements.js';
import Markdown from './Markdown.jsx';
import CreatorPage from './CreatorPage.jsx';

function readStore() {
  try {
    return localStorage.getItem(DISMISS_STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStore(value) {
  try {
    localStorage.setItem(DISMISS_STORAGE_KEY, value);
  } catch {
    // Trình duyệt chặn lưu trữ: modal sẽ hiện lại khi tải lại trang, không ảnh hưởng gì khác.
  }
}

/** Tải thông báo đang hiệu lực; trả về modal chưa đóng + thẻ cột trái/phải. */
export function useAnnouncements() {
  const { user, settings } = useAuth();
  const login = loginKey(user);
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [dismissed, setDismissed] = useState(() => dismissedIds(readStore(), login));

  useEffect(() => {
    // Thông báo không bắt buộc: lỗi mạng thì bỏ qua, không chặn người dùng làm việc.
    api.get('/announcements').then((d) => setItems(d.items)).catch(() => {}).finally(() => setLoaded(true));
  }, []);

  // Chờ tải xong để không mở hai hộp thoại nối tiếp ngoài ý muốn khi mạng chậm.
  const creatorModals = creatorNoticeForPage.shouldShow(settings?.creator, login) ? [CREATOR_ANNOUNCEMENT] : [];
  const modals = loaded ? [...creatorModals, ...pendingModals(items, dismissed)] : [];
  const dismissModals = useCallback(() => {
    if (modals.some((a) => a.id === CREATOR_ANNOUNCEMENT.id)) creatorNoticeForPage.dismiss(login);
    const ids = modals.filter((a) => a.id !== CREATOR_ANNOUNCEMENT.id).map((a) => a.id);
    writeStore(withDismissed(readStore(), login, ids));
    setDismissed((prev) => [...prev, ...ids]);
  }, [modals, login]);

  return {
    modals,
    dismissModals,
    left: items.filter((a) => a.placement === 'LEFT'),
    right: items.filter((a) => a.placement === 'RIGHT'),
  };
}

const toneClass = (a) => `tone-${a.tone.toLowerCase()}`;

/** Modal dùng chung: liên hệ nhớ trong lần tải trang, thông báo quản trị nhớ theo lần đăng nhập. */
export function AnnouncementModal({ items, onClose }) {
  const [index, setIndex] = useState(0);
  const primaryRef = useRef(null);
  const dialogRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const open = items.length > 0;
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && closeRef.current();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [open]);
  useEffect(() => {
    if (open) primaryRef.current?.focus();
  }, [index, open]);
  if (!items.length) return null;
  const a = items[Math.min(index, items.length - 1)];
  const last = index >= items.length - 1;
  const creator = a.id === CREATOR_ANNOUNCEMENT.id;
  function trapFocus(e) {
    if (e.key !== 'Tab') return;
    const controls = dialogRef.current.querySelectorAll('button, a[href], input, select, textarea, [tabindex="0"]');
    const first = controls[0];
    const lastControl = controls[controls.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastControl?.focus(); }
    else if (!e.shiftKey && document.activeElement === lastControl) { e.preventDefault(); first?.focus(); }
  }
  return (
    <div className="modal-backdrop">
      <div ref={dialogRef} className={`modal ann-modal ${toneClass(a)}${creator ? ' creator-modal' : ''}`} role="dialog" aria-modal="true" aria-labelledby="ann-title" onKeyDown={trapFocus}>
        <div className="ann-modal-heading">
          <h2 id="ann-title">{a.title}</h2>
          <button ref={primaryRef} type="button" className="btn ann-close" onClick={onClose} aria-label="Đóng thông báo">Đóng <span aria-hidden="true">×</span></button>
        </div>
        {items.length > 1 && <p className="ann-count">Thông báo {index + 1}/{items.length}</p>}
        <div className="ann-body">{creator ? <CreatorPage compact /> : <Markdown source={a.body} />}</div>
        <div className="modal-actions">
          {index > 0 && <button type="button" className="btn" onClick={() => setIndex(index - 1)}>Quay lại</button>}
          <button type="button" className="btn btn-primary" onClick={last ? onClose : () => setIndex(index + 1)}>
            {last ? 'Đóng thông báo' : 'Xem tiếp'}
          </button>
        </div>
      </div>
    </div>
  );
}

function AnnouncementCard({ a }) {
  return (
    <article className={`ann-card ${toneClass(a)}`}>
      <h3>{a.title}</h3>
      <div className="ann-body"><Markdown source={a.body} /></div>
    </article>
  );
}

/** Cột thông báo hai bên — chỉ hiện trên màn hình rộng (xem CSS .ann-side). */
export function AnnouncementSide({ items, side }) {
  if (!items.length) return null;
  return (
    <aside className={`ann-side ann-side-${side}`} aria-label={`Thông báo bên ${side === 'left' ? 'trái' : 'phải'}`}>
      {items.map((a) => <AnnouncementCard key={a.id} a={a} />)}
    </aside>
  );
}

/** Màn hình hẹp: thông báo hai bên gom thành dải thu gọn được phía trên nội dung. */
export function AnnouncementStrip({ items }) {
  if (!items.length) return null;
  return (
    <details className="ann-strip" open>
      <summary>Thông báo ({items.length})</summary>
      <div className="ann-strip-list">
        {items.map((a) => <AnnouncementCard key={a.id} a={a} />)}
      </div>
    </details>
  );
}
