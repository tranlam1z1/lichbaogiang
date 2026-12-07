export const CREATOR_DEFAULTS = {
  announcementEnabled: true,
  name: '',
  phone: '',
  email: '',
  facebook: '',
  introduction: 'Tôi xây dựng các trang web và phần mềm nhằm hỗ trợ thầy cô trong công việc giảng dạy, quản lý và xử lý các công việc hằng ngày. Tôi mong những công cụ này sẽ giúp thầy cô tiết kiệm thời gian và làm việc thuận tiện hơn.',
};

export function validateCreator(input) {
  const values = {};
  const errors = {};
  for (const key of Object.keys(CREATOR_DEFAULTS)) {
    const raw = input?.[key];
    if (key === 'announcementEnabled') {
      values[key] = raw === undefined ? CREATOR_DEFAULTS[key] : raw;
      if (typeof values[key] !== 'boolean') errors[key] = 'Trạng thái thông báo phải là bật hoặc tắt.';
      continue;
    }
    values[key] = typeof raw === 'string' ? raw.trim() : '';
    if (typeof raw !== 'string' || values[key].length > (key === 'introduction' ? 3000 : 200)) {
      errors[key] = 'Thông tin không hợp lệ hoặc quá dài.';
    }
  }
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Email không hợp lệ.';
  if (values.phone && !/^\+?[\d ().-]{8,25}$/.test(values.phone)) errors.phone = 'Số điện thoại không hợp lệ.';
  if (values.facebook) {
    try {
      const url = new URL(values.facebook);
      if (url.protocol !== 'https:' || url.username || url.password) throw new Error();
    } catch {
      errors.facebook = 'Nhập đường dẫn HTTPS đầy đủ.';
    }
  }
  return { values, errors };
}
