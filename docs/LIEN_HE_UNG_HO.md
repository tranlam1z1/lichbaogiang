# Thông báo, liên hệ và ủng hộ

Người dùng mở mục **Liên hệ & ủng hộ** trên thanh điều hướng, hoặc nút cùng tên ở đầu trang Hướng dẫn.

Thông báo này cũng tự mở khi vào trang kế hoạch sau khi đăng nhập. Có thể đóng bằng nút **Đóng** ở đầu hộp thoại, **Đóng thông báo** ở cuối hoặc phím **Esc**. Sau khi đóng, thông báo không hiện lại khi tải trang, đổi mục hay quay lại trang trong cùng lần đăng nhập trên trình duyệt đó. Đăng xuất rồi đăng nhập lại sẽ hiện lại. Trình duyệt cần cho phép lưu trữ cục bộ để nhớ trạng thái đóng qua các lần tải trang. Nội dung và QR dùng chung với mục Liên hệ & ủng hộ.

Để cập nhật nội dung, đăng nhập tài khoản quản trị → **Cài đặt** → **Thông báo, liên hệ và ủng hộ**. Có thể sửa họ tên, điện thoại/Zalo, email, đường dẫn Facebook và lời giới thiệu. Nhấn **Lưu thông tin liên hệ**; dữ liệu lưu trong database và có hiệu lực khi người dùng tải lại trang hoặc quay lại tab trình duyệt. Không cần build lại website.

Email và Facebook để trống sẽ không hiển thị. Điện thoại để trống sẽ dùng `VITE_ZALO_PHONE` đang cấu hình cho nút hỗ trợ; nếu cả hai đều trống thì ẩn điện thoại và Zalo.

QR ủng hộ tự lấy cùng tài khoản ngân hàng với chức năng nạp điểm, từ cấu hình máy chủ: `BANK_ID`, `BANK_NAME`, `BANK_ACCOUNT_NO`, `BANK_ACCOUNT_NAME`, `VIETQR_TEMPLATE`. Thay đổi các biến này cần khởi động lại máy chủ. Không cần tải lên ảnh QR riêng.

QR không đặt sẵn số tiền và dùng nội dung `UNG HO PHAT TRIEN`. Người ủng hộ tự nhập số tiền. Donate không tạo yêu cầu nạp điểm, không cộng điểm sử dụng. Nếu bật SePay, giao dịch ủng hộ có thể xuất hiện trong danh sách đối soát chưa khớp để quản trị viên kiểm tra.

Chưa cấu hình ngân hàng thì hiển thị lời mời góp ý/chia sẻ, không hiển thị QR. Nếu ảnh QR lỗi, thông tin tài khoản vẫn có thể dùng để chuyển khoản thủ công.
