import { useEffect, useState } from 'react';
import { api } from '../../api/client.js';
import { useAuth } from '../../auth/AuthContext.jsx';

const FIELDS = [
  ['name', 'Họ và tên', 'text'],
  ['phone', 'Số điện thoại / Zalo', 'tel'],
  ['email', 'Email liên hệ', 'email'],
  ['facebook', 'Đường dẫn Facebook', 'url'],
  ['introduction', 'Lời giới thiệu', 'textarea'],
];

export default function CreatorSettings() {
  const { refreshSettings } = useAuth();
  const [values, setValues] = useState(null);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    api.get('/admin/creator').then((d) => setValues(d.values)).catch((e) => setMessage(e.message));
  }, []);
  async function save(e) {
    e.preventDefault();
    setBusy(true);
    setMessage('');
    setErrors({});
    try {
      const d = await api.put('/admin/creator', { values });
      setValues(d.values);
      setMessage('Đã lưu thông tin liên hệ và lời giới thiệu.');
      refreshSettings().catch(() => {});
    } catch (err) {
      setErrors(err.errors || {});
      setMessage(err.message);
    } finally { setBusy(false); }
  }
  return <section className="card">
    <h2>Thông báo, liên hệ và ủng hộ</h2>
    <p className="card-text">Thông tin này hiển thị ở mục “Liên hệ & ủng hộ”. Để trống email hoặc Facebook để ẩn mục tương ứng. Số điện thoại để trống sẽ dùng số Zalo đã cấu hình cho website.</p>
    {values && <form className="settings-form" onSubmit={save}>
      {FIELDS.map(([key, label, type]) => <label className="field" key={key}>
        <span>{label}</span>
        {type === 'textarea' ? <textarea rows="5" maxLength={3000} value={values[key]} disabled={busy} onChange={(e) => setValues({ ...values, [key]: e.target.value })} aria-invalid={!!errors[key]} /> : <input type={type} maxLength={200} value={values[key]} disabled={busy} onChange={(e) => setValues({ ...values, [key]: e.target.value })} aria-invalid={!!errors[key]} />}
        {errors[key] && <small className="field-error">{errors[key]}</small>}
      </label>)}
      <p className="hint">QR ủng hộ tự dùng tài khoản ngân hàng hiện có của website (BANK_ID, BANK_NAME, BANK_ACCOUNT_NO, BANK_ACCOUNT_NAME). Không cần tải lại ảnh QR. Khi đổi cấu hình ngân hàng trên máy chủ, hãy khởi động lại dịch vụ.</p>
      <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? 'Đang lưu…' : 'Lưu thông tin liên hệ'}</button>
    </form>}
    <p role="status">{message || (!values ? 'Đang tải…' : '')}</p>
  </section>;
}
