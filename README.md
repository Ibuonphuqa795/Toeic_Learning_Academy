# Chuyến tàu của Quỳnh

Ứng dụng ôn TOEIC Listening và Reading dành riêng cho Diễm Quỳnh, đi từ phố cổ Hội An qua Đà Nẵng đến Huế.

## Mở ở đâu

- **Trên web**: https://ibuonphuqa795.github.io/Toeic_Learning_Academy/
- **iPad, iPhone**: mở địa chỉ trên bằng Safari, bấm Chia sẻ, chọn **Thêm vào Màn hình chính**. Mở từ đó rồi bấm nút loa, chọn **Tải hết về máy** để học khi không có mạng.
- **Mac, Windows**: tải ở [trang phát hành](https://github.com/Ibuonphuqa795/Toeic_Learning_Academy/releases/latest). MacBook Air 2016 dùng bản **Mac-Intel**. Cách mở lần đầu ở [may-tinh/HUONG-DAN.md](may-tinh/HUONG-DAN.md).

Tiến độ lưu riêng trên từng máy. Muốn mang sang máy khác: vào Hành trình, chép mã rồi dán ở máy kia.

## Có gì bên trong

- **Từ vựng**: 28 chủ đề, 420 từ. Mỗi từ có phiên âm Mỹ và Anh, cách đọc gần giống, nghĩa, câu ví dụ có dịch, cách dùng, bốn đoạn đọc (Mỹ, Anh, chậm, câu ví dụ). Mỗi toa 5 từ đi theo thứ tự: đoán nghĩa, nghe và đọc to, ghép, gõ lại từ trí nhớ. Từ đã học quay lại sau 1, 2, 4, 8, 16, 32 ngày. Bốn chủ đề ở ga Hội An (60 từ) chưa có tệp thu sẵn nên dùng giọng đọc của máy.
- **Nghe**: Part 1 đến Part 4, 68 câu, có lời thoại, bản dịch và lý do đúng sai.
- **Đọc**: Part 5 đến Part 7, 100 câu, có bản dịch và lý do loại từng đáp án.
- **Thi thử**: đề ngắn tính giờ, và phiếu trả lời 200 câu để làm đề gốc trong thư mục Drive.
- **Bảy cảnh 3D**: phố cổ Hội An, Cầu Rồng, Cầu Vàng, đèo Hải Vân, Ngọ Môn, cầu Trường Tiền, chùa Thiên Mụ. Du khách đi dạo, xe chạy, thuyền trôi trong từng cảnh. Mỗi ga có một câu ca dao, mỗi từ đã học thắp một hoa đăng.
- **Âm thanh từng nơi**: nước sông Hoài và dế đêm, sóng ghềnh đá và tàu qua đèo, chuông Thiên Mụ, sáo diều sân Ngọ Môn, cùng đàn tranh, đàn bầu, đàn nguyệt, sáo trúc chơi thưa. Tự nhỏ lại khi đọc từ, im hẳn khi nghe bài và khi thi. Tất cả được tổng hợp bằng máy tính, không phải thu tại chỗ.

Toàn bộ câu hỏi trong ứng dụng là câu soạn mới, không chép từ sách. Điểm quy đổi là ước tính.

## Chạy trên máy

```bash
python3 -m http.server 8000
```

Rồi mở `http://localhost:8000`. Không cần cài gì thêm.

## Cấu trúc

- `js/app.js` giao diện và các dạng bài; `js/kho.js` lưu tiến độ; `js/am.js` giọng đọc và tiếng báo; `js/am-canh.js` âm thanh nền
- `js/canh-hoian.js`, `js/canh-danang.js`, `js/canh-hue.js` bảy cảnh; `js/canh.js` mục lục cảnh
- `js/nguoi.js` du khách đi dạo: mẫu người, chia đoàn, lối đi và dáng bước
- `js/nen3d.js` bộ dựng hình, chỉ tính toán nên chạy được ở luồng riêng; `js/tho.js` luồng riêng dựng cảnh
- `js/vat-lieu.js` vật liệu, nước, trời, sương; `js/hau-ky.js` ánh sáng nở và màn sương khi đổi cảnh
- `js/san-khau.js` quản lý cảnh: dựng trước ga kế bên, nạp dần lên card đồ họa để đổi ga không khựng, tự chuyển bản nhẹ trên card đời cũ
- `am/` âm thanh nền, tạo bằng `python3 tools/am-canh.py` (cần numpy, scipy, ffmpeg)
- `sw.js`, `js/ngoai-mang.js` học không cần mạng. Sửa bất kỳ tệp nào của trang thì chạy lại `node tools/tep.mjs`
- `may-tinh/` vỏ ứng dụng Mac và Windows; `.github/workflows/ung-dung.yml` đóng gói, mở thử trên máy thật rồi đưa lên trang phát hành
- `img/nen-*.webp` ảnh dùng khi máy không chạy được 3D; các ảnh còn lại là ảnh câu hỏi Part 1
- `data/` dữ liệu đã gộp; `tools/` văn bản gốc và công cụ tạo dữ liệu, giọng đọc
- `js/thu.html?c=hoiAn` trang thử từng cảnh, chỉ dùng khi chỉnh sửa

## Nguồn mở đã dùng

- Electron (MIT) cho bản Mac và Windows
- three.js 0.180 (MIT), xem `vendor/three.LICENSE.txt`
- Phiên âm đối chiếu từ ipa-dict (MIT), có sửa tay
- Giọng đọc tạo bằng Kokoro TTS (Apache 2.0)
- Phông chữ Yeseva One, Be Vietnam Pro, Noto Sans (SIL OFL) từ Google Fonts
