import { useId, useState } from 'react';
import { useAuth } from '../auth/AuthContext.jsx';
import { CREATOR_DEFAULTS } from '../../shared/creator.js';

export default function CreatorPage({ compact = false }) {
  const id = useId();
  const { settings } = useAuth();
  const profile = { ...CREATOR_DEFAULTS, ...settings?.creator };
  const donation = settings?.donation;
  const phone = profile.phone || (import.meta.env.VITE_ZALO_PHONE || '').trim();
  const digits = phone.replace(/\D/g, '');
  const [qrFailed, setQrFailed] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');

  async function copyAccount() {
    try {
      await navigator.clipboard.writeText(donation.accountNo);
      setCopyStatus('Đã sao chép số tài khoản.');
    } catch {
      setCopyStatus('Vui lòng chọn và sao chép số tài khoản bên trên.');
    }
  }

  return (
    <article className="creator-page">
      {!compact && <header className="creator-hero">
        <span className="creator-eyebrow">CÙNG THẦY CÔ MỖI NGÀY</span>
        <h2>Kết nối, góp ý và đồng hành</h2>
        <p>Những công cụ nhỏ, thêm thời gian cho điều ý nghĩa.</p>
      </header>}
      <section className="card creator-letter">
        <h3>Xin chào quý thầy cô và các bạn!</h3>
        {profile.name && <p>Tôi là <strong>{profile.name}</strong>.</p>}
        <p className="creator-intro">{profile.introduction}</p>
        <p>Mỗi lời góp ý từ thầy cô là một gợi ý quý giá để tôi tiếp tục hoàn thiện và phát triển thêm những công cụ hữu ích.</p>
      </section>
      <div className="creator-columns">
        <section className="card creator-contact" aria-labelledby={`${id}-contact-title`}>
          <span className="creator-badge" aria-hidden="true">✉</span>
          <h3 id={`${id}-contact-title`}>Liên hệ và góp ý</h3>
          <p>Cần hỗ trợ sử dụng, báo lỗi, đề xuất tính năng hoặc trao đổi về website, phần mềm theo nhu cầu? Hãy kết nối với tôi.</p>
          <div className="creator-links">
            {digits && <><a href={`https://zalo.me/${digits}`} target="_blank" rel="noopener noreferrer"><span>Zalo</span><strong>Nhắn tin trao đổi ↗</strong></a><a href={`tel:${phone.replace(/[^+\d]/g, '')}`}><span>Điện thoại</span><strong>{phone}</strong></a></>}
            {profile.email && <a href={`mailto:${profile.email}`}><span>Email</span><strong>{profile.email}</strong></a>}
            {profile.facebook && <a href={profile.facebook} target="_blank" rel="noopener noreferrer"><span>Facebook</span><strong>Ghé trang cá nhân ↗</strong></a>}
            {!digits && !profile.email && !profile.facebook && <p>Thông tin liên hệ đang được cập nhật. Cảm ơn thầy cô đã quan tâm!</p>}
          </div>
        </section>
        <section className="card creator-donate" aria-labelledby={`${id}-donate-title`}>
          <span className="creator-badge" aria-hidden="true">♡</span>
          <h3 id={`${id}-donate-title`}>Mời tôi một ly cà phê</h3>
          <p>Nếu thấy các sản phẩm hữu ích, thầy cô có thể chia sẻ đến đồng nghiệp hoặc tùy tâm ủng hộ để tôi duy trì và nâng cấp các công cụ.</p>
          {donation ? <>
            <div className="creator-transfer">
              {!qrFailed ? <img className="creator-qr" src={donation.qrUrl} alt="Mã QR ngân hàng ủng hộ phát triển công cụ; thầy cô tự nhập số tiền" width="220" height="260" onError={() => setQrFailed(true)} /> : <p className="hint">Chưa tải được mã QR. Thầy cô có thể chuyển khoản theo thông tin bên dưới.</p>}
              <dl><dt>Ngân hàng</dt><dd>{donation.bankName}</dd><dt>Số tài khoản</dt><dd className="creator-account">{donation.accountNo}</dd><dt>Chủ tài khoản</dt><dd>{donation.accountName}</dd><dt>Nội dung</dt><dd>{donation.content}</dd></dl>
            </div>
            <button type="button" className="btn" onClick={copyAccount}>Sao chép số tài khoản</button>
            <p className="hint" role="status">{copyStatus}</p>
            <p className="hint">Quét QR bằng ứng dụng ngân hàng và nhập số tiền tùy tâm. Khoản ủng hộ không quy đổi thành điểm sử dụng.</p>
          </> : <p className="creator-note">Thông tin ngân hàng đang được cập nhật. Thầy cô vẫn có thể đồng hành bằng cách chia sẻ sản phẩm hoặc gửi lời góp ý.</p>}
          <p className="creator-note">Ủng hộ hoàn toàn tự nguyện. Mỗi lượt sử dụng, lời góp ý và sự chia sẻ đều rất đáng quý đối với tôi.</p>
        </section>
      </div>
      <p className="creator-thanks">Cảm ơn quý thầy cô và các bạn đã tin tưởng, sử dụng và đồng hành!</p>
    </article>
  );
}
