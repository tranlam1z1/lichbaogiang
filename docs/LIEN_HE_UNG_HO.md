# Thông báo, liên hệ và ủng hộ

Người dùng mở mục **Liên hệ & ủng hộ** trên thanh điều hướng, hoặc nút cùng tên ở đầu trang Hướng dẫn.

Trong **Quản trị → Cài đặt → Thông báo, liên hệ và ủng hộ**, dùng công tắc **Bật thông báo liên hệ và ủng hộ khi vào website**, rồi nhấn **Lưu cài đặt liên hệ**. Mặc định bật để giữ cách hiển thị hiện có. Tắt công tắc chỉ ẩn hộp thông báo tự động; mục Liên hệ & ủng hộ vẫn truy cập được.

Khi bật, thông báo tự mở khi vào trang kế hoạch sau khi đăng nhập và mỗi lần tải lại trang. Có thể đóng bằng nút **Đóng** ở đầu hộp thoại, **Đóng thông báo** ở cuối hoặc phím **Esc**. Sau khi đóng, thông báo không hiện lại khi chuyển mục hoặc quay lại trang kế hoạch trong cùng lần tải trang. Nội dung và QR dùng chung với mục Liên hệ & ủng hộ. Các thông báo khác do quản trị viên tạo vẫn giữ cơ chế nhớ theo lần đăng nhập.

Để cập nhật nội dung, đăng nhập tài khoản quản trị → **Cài đặt** → **Thông báo, liên hệ và ủng hộ**. Có thể sửa họ tên, điện thoại/Zalo, email, đường dẫn Facebook và lời giới thiệu. Nhấn **Lưu cài đặt liên hệ**; dữ liệu lưu trong database và có hiệu lực khi người dùng tải lại trang hoặc quay lại tab trình duyệt. Không cần build lại website.

Email và Facebook để trống sẽ không hiển thị. Điện thoại để trống sẽ dùng `VITE_ZALO_PHONE` đang cấu hình cho nút hỗ trợ; nếu cả hai đều trống thì ẩn điện thoại và Zalo.

QR ủng hộ tự lấy cùng tài khoản ngân hàng với chức năng nạp điểm, từ cấu hình máy chủ: `BANK_ID`, `BANK_NAME`, `BANK_ACCOUNT_NO`, `BANK_ACCOUNT_NAME`, `VIETQR_TEMPLATE`. Thay đổi các biến này cần khởi động lại máy chủ. Không cần tải lên ảnh QR riêng.

QR không đặt sẵn số tiền và dùng nội dung `UNG HO PHAT TRIEN`. Người ủng hộ tự nhập số tiền. Donate không tạo yêu cầu nạp điểm, không cộng điểm sử dụng. Nếu bật SePay, giao dịch ủng hộ có thể xuất hiện trong danh sách đối soát chưa khớp để quản trị viên kiểm tra.

Chưa cấu hình ngân hàng thì hiển thị lời mời góp ý/chia sẻ, không hiển thị QR. Nếu ảnh QR lỗi, thông tin tài khoản vẫn có thể dùng để chuyển khoản thủ công.
