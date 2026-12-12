# Thiệp cưới online · Phạm Mạnh & Lã Phương

Trang tĩnh một file (`index.html` + `img/`), không cần build, không framework. Chỉ cần đưa lên GitHub Pages.

## Đưa lên GitHub Pages
1. Tạo repo **public** (ví dụ `thiep-cuoi`), đẩy toàn bộ nội dung thư mục này lên nhánh `main`, đặt `index.html` ở gốc repo.
2. **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, thư mục `/ (root)`.
3. Link sẽ là `https://<user>.github.io/thiep-cuoi/`. Có sẵn file `.nojekyll` nên GitHub không xử lý Jekyll.

## Sau khi có link: sửa ảnh xem trước (Zalo / Messenger / Facebook)
Các trang này cần URL tuyệt đối. Trong `<head>` của `index.html`, thay:
```html
<meta property="og:image" content="img/06.jpg">
```
bằng:
```html
<meta property="og:image" content="https://<user>.github.io/thiep-cuoi/img/06.jpg">
<meta property="og:url" content="https://<user>.github.io/thiep-cuoi/">
<meta property="og:type" content="website">
```
Sau đó dán link vào https://developers.facebook.com/tools/debug/ và bấm *Scrape Again* để Messenger cập nhật ảnh.

## Link gửi khách
- Khách nhà trai: `.../thiep-cuoi/?nha=trai`
- Khách nhà gái: `.../thiep-cuoi/?nha=gai`
- Kèm tên khách: thêm `&ten=Gia%20đình%20chú%20Hùng` (dấu cách thành `%20`)

## Sửa nội dung
Toàn bộ thông tin nằm trong object `CONFIG` gần cuối `index.html`: tên, giờ, địa chỉ, link Maps, album, tài khoản mừng cưới, `rsvpEndpoint`, `music`.
- Album và hộp mừng cưới đã được viết sẵn vào HTML để hiện ngay cả khi JS chạy chậm. Nếu đổi `CONFIG.albums` hoặc `CONFIG.gift`, JS sẽ tự dựng lại theo CONFIG mới, không cần sửa HTML.
- Font: Google Fonts (Be Vietnam Pro, Playfair Display, Ephesis).

## Lời chúc (chưa bật)
Lời chúc của khách bắn lên như pháo hoa. Hiện chưa nối nơi lưu nên chỉ chạy bằng câu mẫu `sampleWishes`.
Để lưu thật, làm theo `rsvp-apps-script.gs`:
1. Tạo Google Sheet, mở **Tiện ích mở rộng → Apps Script**, dán file vào.
2. Triển khai thành **Ứng dụng web**: *Thực thi với tư cách: Tôi*, *Ai có quyền truy cập: Bất kỳ ai*.
3. Dán URL `/exec` vào `CONFIG.rsvpEndpoint`.

Lời chúc có từ tục, nói gở, link hoặc số điện thoại bị chặn cả ở trang lẫn ở Apps Script. Sheet có cột **Hiện**: bỏ tích là lời đó ẩn khỏi thiệp.

## Kiểm tra nhanh
Mở trên điện thoại:
- Bấm mở thiệp, cánh cổng mở ra và hoa rơi.
- Nút Nhà gái / Nhà trai đổi lịch.
- "Chỉ đường" mở đúng Google Maps.
- Album vuốt ngang được.
- Hộp mừng cưới mở ra và hiện 2 mã QR.
- Gửi thử một lời chúc thì pháo hoa bay lên.
