# Chuyến tàu của Quỳnh

Ứng dụng ôn TOEIC Listening và Reading dành riêng cho Diễm Quỳnh, đi theo tuyến tàu di sản Đà Nẵng - Huế.

Mở ứng dụng: https://ibuonphuqa795.github.io/Toeic_Learning_Academy/

## Có gì bên trong

- **Từ vựng**: 24 chủ đề, 360 từ. Mỗi từ có phiên âm Mỹ và Anh, cách đọc gần giống, nghĩa, câu ví dụ có dịch, cách dùng, bốn đoạn đọc (Mỹ, Anh, chậm, câu ví dụ). Mỗi toa 5 từ đi theo thứ tự: đoán nghĩa, nghe và đọc to, ghép, gõ lại từ trí nhớ. Từ đã học quay lại sau 1, 2, 4, 8, 16, 32 ngày.
- **Nghe**: Part 1 đến Part 4, 68 câu, có lời thoại, bản dịch và lý do đúng sai.
- **Đọc**: Part 5 đến Part 7, 100 câu, có bản dịch và lý do loại từng đáp án.
- **Thi thử**: đề ngắn tính giờ, và phiếu trả lời 200 câu để làm đề gốc trong thư mục Drive.
- **Sáu cảnh 3D**: Cầu Rồng, Cầu Vàng, đèo Hải Vân, Ngọ Môn, cầu Trường Tiền, chùa Thiên Mụ. Mỗi từ đã học thắp một hoa đăng.

Toàn bộ câu hỏi trong ứng dụng là câu soạn mới, không chép từ sách. Điểm quy đổi là ước tính.

## Chạy trên máy

```bash
python3 -m http.server 8000
```

Rồi mở `http://localhost:8000`. Không cần cài gì thêm.

## Cấu trúc

- `js/app.js` giao diện và các dạng bài; `js/kho.js` lưu tiến độ; `js/am.js` âm thanh
- `js/san-khau.js` quản lý cảnh; `js/canh-danang.js`, `js/canh-hue.js` sáu cảnh; `js/nen3d.js` bộ dựng hình
- `data/` dữ liệu đã gộp; `tools/` văn bản gốc và công cụ tạo dữ liệu, giọng đọc
- `js/thu.html` trang thử từng cảnh, chỉ dùng khi chỉnh sửa

## Nguồn mở đã dùng

- three.js 0.180 (MIT), xem `vendor/three.LICENSE.txt`
- Phiên âm đối chiếu từ ipa-dict (MIT), có sửa tay
- Giọng đọc tạo bằng Kokoro TTS (Apache 2.0)
- Phông chữ Yeseva One, Be Vietnam Pro, Noto Sans (SIL OFL) từ Google Fonts
