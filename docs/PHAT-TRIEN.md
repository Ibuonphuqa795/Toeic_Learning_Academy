# Dành cho người sửa mã

[Về trang chính](../README.md)

Trang web tĩnh, viết bằng JavaScript thuần (ES modules) và three.js 0.180 kèm sẵn trong `vendor/`. Không có bước build.

## Chạy thử

```bash
python3 -m http.server 8000
```

Rồi mở `http://localhost:8000`. Trang thử từng cảnh 3D: `http://localhost:8000/js/thu.html?c=hoiAn`.

## Sau khi sửa

Sửa bất kỳ tệp nào của trang (`index.html`, `js/`, `css/`, `data/`, `img/`, `audio/`, `am/`, `font/`, `icon/`, `vendor/`) thì chạy lại lệnh dưới đây trước khi commit. Lệnh ghi danh sách tệp và đổi mã phiên bản trong `sw.js`; nếu quên, người dùng có thể vẫn thấy tệp cũ.

```bash
node tools/tep.mjs
```

## Cấu trúc

| Đường dẫn | Vai trò |
|---|---|
| `js/app.js` | Giao diện và các dạng bài |
| `js/mo-dau.js` | Chạy trước mọi mô-đun: ảnh chờ của ga lần trước, tự cứu khi tệp cũ lẫn tệp mới. Không viết mã thẳng trong `index.html`, vỏ máy tính sẽ chặn |
| `js/anh-mo.js` | Vẽ ảnh mở máy đúng cỡ iPhone, iPad khi đang ở Safari, để iOS cất vào biểu tượng lúc thêm vào Màn hình chính |
| `js/dong-bo.js`, `js/gop-may.js`, `js/cau-hinh.js` | Đăng nhập Google, đồng bộ sổ học giữa các máy và luật gộp; xem [DONG-BO.md](DONG-BO.md) |
| `js/la-thu.js`, `js/hop-thu.js` | Lời các lá thư ở trang `#thu` và luật lá nào tới lúc nào. Muốn sửa lời thì chỉ sửa `la-thu.js`. Thêm thư chặng vào `CHANG` (kèm điều kiện trong `tien()`), thư hỏi thăm vào `NHAC`, thư động viên bấm nút vào `NAN`. Mã `id` đã phát hành thì đừng đổi: sổ nhớ thư theo mã ở `thu:{mã:{n:ngày tới, m:đã mở, s:con số}}` |
| `js/kho.js` | Lưu tiến độ, lịch ôn từ, lịch hỏi lại câu sai, mã chuyển máy. `luu()` gộp với phần tab khác vừa ghi trước khi lưu, nên đừng ghi thẳng vào `localStorage` |
| `js/ke-hoach.js` | Chia việc mỗi ngày, chấm chép chính tả. Chỉ tính toán, không đụng tới trang |
| `js/luyen-yeu.js` | Đo kỹ năng yếu và ghép lượt luyện 10 phút |
| `js/loc-tu.js` | Lọc nhanh từ đã biết. Từ ở hộp nhớ 3 trở lên coi là đã biết, bài học bỏ qua; `l` trong sổ là từ đã hỏi mà chưa biết |
| `js/tu-sai.js` | Từ trong câu sai: tìm từ của kho có trong câu đã sai mà chưa học, xếp theo số câu gặp, đưa vào lịch ôn. Dùng chung cách nhận từ với `luyen-them.js` (`tim`) |
| `js/nhip-doc.js` | Nhịp đọc Part 6, 7: bấm giờ ngầm khi luyện từng bài, so với nhịp phòng thi. Lưu ở `nd` trong sổ, tối đa 80 bài |
| `js/luyen-tai.js` | Luyện tai: số, giờ, giá, ngày (câu tự ghép trong `LOAI`) và cặp từ nghe giống (`data/tai.json`: khuôn câu, dịch, các từ, mẹo). Lưu ở `tai` trong sổ: mã loại hoặc `c` + số thứ tự nhóm, giá trị [đúng, tổng]. Chỉ thêm nhóm mới vào cuối tệp |
| `js/nghe-y.js` | Nghe hiểu ý: nghe một câu, chọn nghĩa. Câu lấy từ Part 2, câu ví dụ của từ vựng, lời thoại Part 3 và 4 (`khoMo`, nên đề chưa nộp thì chưa lộ); `chonSai` tự chọn ba nghĩa sai. Lưu ở `tai` với mã `yhoi`, `ycau`, `ynoi` |
| `js/di-chung.js` | Từ đi chung: 200 câu trong năm nhóm (`data/di-chung.json`, ghi ra từ `tools/di-chung.txt`). Lưu trong sổ câu với mã `dc-` + số thứ tự tính suốt năm nhóm, nên chỉ sửa chữ tại chỗ hoặc thêm vào cuối nhóm cuối |
| `js/chuyen.js` | Truyện dài kỳ “Ghế số 41”: 84 tập (`data/chuyen.json`, ghi ra từ `tools/chuyen.txt` bằng `node tools/chuyen.mjs`, lệnh này kiểm tra mỗi tập có đủ đúng 5 từ của toa). Tập nào mở thì suy ra từ sổ `bai`, không lưu gì thêm |
| `js/cum.js` | Dịch theo cụm: 160 câu trong 16 bài (`data/cum.json`, ghi ra từ `tools/cum.txt` bằng `node tools/cum.mjs`). Lưu ở `cu` với khóa `bài.câu`, 2 là làm đúng ngay, 1 là còn sai; chỉ sửa chữ tại chỗ hoặc thêm vào cuối |
| `js/ngat-cum.js` | Đoán chỗ ngắt cụm trong bài đọc Part 6 và 7 bằng luật, không cần dữ liệu soạn sẵn. Sửa luật xong chạy `node tools/thu-ngat.mjs 40` để đọc lại vài chục câu và chắc rằng chữ của bài không đổi |
| `js/ghep-cau.js` | Ghép câu: xếp từ rời theo câu ví dụ của từ vựng và Part 5 lẻ. Lưu ở `gc` (mức: [đúng, tổng]) và `gs` (mã câu từng sai: `chủ đề.từ` hoặc `p5-số`) |
| `js/giu-ban.js` | Nhắc giữ bản tiến độ, lưu và đọc tệp mã, xin trình duyệt đừng xóa dữ liệu. Lưu ở `cd.sl` (ngày giữ), `cd.slh` (hoãn tới ngày) |
| `js/nghe-tu.js` | Nghe từ rảnh tay: đọc từ, nghĩa, câu ví dụ nối tiếp |
| `js/phong-thi.js` | Phòng thi 200 câu soạn sẵn; danh sách đề là `SODE` trong `js/app.js` |
| `js/de-drive.js` | Đề PDF và audio do người dùng nạp, lưu trong IndexedDB, đọc đáp án bằng OCR |
| `js/may-doc.js` | Bài nghe chưa có tệp thu thì nhờ giọng của máy đọc; `MayNghe` dùng y như thẻ `Audio`. Có tệp `audio/<mã>.mp3` hay `tieng/<mã>.m4a` kèm mốc thì tự chuyển sang phát tệp |
| `js/tieng.js` | Giọng thu sẵn trong `tieng/<mã>.m4a`, mốc nén ở `data/moc-xa.json`. Không nằm trong bộ cài: web giữ trong ngăn `tieng-1` của `sw.js`, bản máy tính tải về thư mục `tieng` cạnh sổ học. Tệp không tải được thì `thay` trong `js/app.js` giao bài đó cho `may-doc.js` |
| `js/am.js`, `js/am-canh.js` | Giọng đọc, tiếng báo; nhạc và âm thanh nền |
| `js/canh.js` | Mục lục cảnh |
| `js/canh-*.js` | Chín cảnh 3D, mỗi cảnh một tệp; `nan-khoi.js`, `thuyen-rong.js` là phần dùng chung |
| `js/meo.js`, `js/meo-nha.js` | Hai bé mèo trên vé: hình vẽ, tâm trạng theo ngày học, lời nói theo giờ, ngày lễ và từng ga |
| `js/meo3d.js`, `js/meo-canh.js` | Hai bé mèo 3D: mẫu và xương; bảng chỗ đứng trong cảnh (`CH`, màn ngang và màn dọc), món đồ đi kèm và cử động ở từng ga (phần uốn lưới chạy trên card đồ họa, trong `js/vat-lieu.js`) |
| `js/nen3d.js`, `js/tho.js` | Bộ dựng hình, chạy ở luồng riêng |
| `js/nguoi.js` | Người đi dạo: mẫu người, chia đoàn, lối đi, dáng bước. Người ở bãi biển Vũng Tàu dùng chi tiết `tam` trong `js/vat-lieu.js`: bơi, nhún sóng, té nước, nằm phơi nắng đều tính trong shader từ thời gian, không nạp lại số liệu mỗi khung hình. Mỗi lối ghi khoảng trống hai bên bằng `loi(...).rong(trái, phải)`; sửa lối hay thêm đồ vật thì chạy `node tools/thu-nguoi.mjs` (đếm người chạm người, chạm vật, hụt chân; `DO=1` in bề rộng còn trống) |
| `js/tro-choi.js` | Sáu trò chơi, nhiệm vụ ngày, điểm và vé giữ chuỗi. Lưu ở `tc`: `ngay` (điểm từng ngày), `kl` (kỷ lục), `ve`, `giu` (ngày đã dùng vé), `tieu` (điểm đã đổi), `ch` (truyện đã đọc). Trạng thái ván đang chơi chỉ nằm trong bộ nhớ |
| `js/vat-lieu.js`, `js/hau-ky.js` | Vật liệu, nước, trời, sương; ánh sáng nở và chuyển cảnh |
| `js/tha-den.js` | Thả hoa đăng: nhớ lại từ học trong ngày. Từ lấy từ `K.vuaHoc()` (suy từ hộp nhớ, không lưu thêm gì); đèn đậu đúng mặt sông nhờ `chieu()` của `js/san-khau.js` |
| `js/trong-khung.js` | Góc máy theo cỡ màn hình, và dồn những cây, dù, người nằm trong khung nhìn lên đầu để card khỏi vẽ phần ngoài khung. Thêm vật lặp lại không cần khai báo gì; nhóm có đặt tên thì được chừa ra vì có thể chuyển động |
| `js/san-khau.js` | Quản lý cảnh: dựng trước hai ga mỗi bên trên điện thoại, đủ chín ga trên máy mạnh (`GIU`), nạp dần lên card đồ họa rồi vẽ ngầm một khung đúng cỡ để lúc bấm khỏi khựng, chọn bậc hình (nhẹ, thường, cao) và tự hạ khi máy chậm. Màn hình 120 Hz thì vẽ 120 hình/giây khi card theo kịp và vừa có người chạm. Trước khi hạ độ nét luôn đo sức card thật (`doCard`), vì nhịp thấp có khi do hệ điều hành ghìm. Trời vẽ vào một tấm nền, mỗi khung chỉ làm mới 1/24 (`XUONG.troi`) |
| `sw.js`, `js/ngoai-mang.js` | Học không cần mạng, mở bằng bản đã lưu cho nhanh. Bản mới tải ngầm trọn gói, tải xong mà đang ở màn hình ga và chưa chạm gì thì vào bản mới luôn, không thì hiện bảng mời *Cập nhật ngay* (`js/co-moi.js`). Đừng thêm `modulepreload`: Safari giữ tệp cũ trong bộ nhớ, bản mới sẽ lẫn tệp cũ và không mở được. Chạy ở `localhost` thì luôn lấy tệp vừa sửa |
| `data/` | Dữ liệu đã gộp, trang web đọc trực tiếp |
| `tools/` | Văn bản gốc và công cụ tạo dữ liệu, giọng đọc, âm thanh nền |
| `img/nen-*.webp` | Ảnh hiện trong lúc chờ cảnh 3D hoặc khi máy không chạy được 3D, bản `-d` cho màn hình dọc; các ảnh còn lại trong `img/` là ảnh câu hỏi Part 1 |
| `may-tinh/` | Vỏ Electron cho Mac và Windows |
| `docs/` | Tài liệu, không nằm trong ứng dụng |

Thêm câu hỏi: Part 5 ở `tools/p5.txt` (mỗi dòng một câu, thêm vào **cuối** tệp vì mã câu tính theo thứ tự dòng), Part 6 và 7 ở `tools/doc-hieu.mjs`. Bài lẻ thêm sau của Part 3, 4, 7 ở `tools/de/de-0-*.txt`, cùng cách viết với đề 200 câu, chạy `node tools/de.mjs` để ghi ra `data/them.json`; cũng chỉ thêm vào cuối tệp. Cách xếp loại câu hỏi Part 3, 4, 7 nằm trong `js/loai-cau.js`, Part 2 trong `js/part2.js`. Câu lẻ Part 2 ở `tools/p2.txt` (thêm vào **cuối** tệp, chạy `node tools/p2.mjs`; loại câu hỏi do `js/part2.js` tự xếp). Họ từ ở `tools/ho-tu.txt` (họ mới thêm vào **cuối** tệp), rồi chạy `node tools/ho-tu.mjs`. Từ đi chung ở `tools/di-chung.txt`, chạy `node tools/di-chung.mjs`. Cụm đồng nghĩa ở `tools/dong-nghia.txt` (cũng thêm vào cuối phần danh sách). Rồi gộp lại:

```bash
node tools/gop.mjs
```

Từ vựng mở rộng (chủ đề 29 trở đi) ở `tools/tu-5.txt` về sau, mỗi chủ đề 15 từ, mỗi dòng 9 ô. Loại từ gồm n, v, adj, adv, pron, prep, conj và phr (cụm từ, câu nói trọn vẹn). Đổi câu ví dụ thì phải thu lại giọng của chủ đề đó rồi chạy `node tools/gop-tieng.mjs`, lệnh này tự đặt tên tệp mới để máy đã lưu giọng cũ tải lại. Lệnh sau kiểm tra rồi ghép vào `data/tu.json`, giữ nguyên 28 chủ đề đầu; cứ 4 chủ đề mới vào một ga. Ga Sơn Trà chỉ có từ mở rộng:

```
python3 tools/tu-moi.py
```

Đề 200 câu ở `tools/de/de-<n>-nghe.txt` và `de-<n>-doc.txt`. Lệnh sau kiểm tra số câu, định dạng rồi ghi `data/de-<n>.json`; thêm `viec <tệp.json>` để xuất việc tạo giọng đọc cho `tools/thu.py`:

```bash
node tools/de.mjs
```

Từ Part 3 trở đi, đáp án đúng luôn viết đầu tiên. Lệnh báo lỗi nếu quá 30% câu có đáp án đúng dài nhất, vì như vậy đoán được mà không cần đọc. Đề mới thì thêm số vào `SODE` trong `js/app.js`.

Thu giọng đọc bằng [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0), chỉ cần máy Mac có `afconvert`. Cần thư viện `kokoro-onnx`, tệp `model.onnx` và `voices.bin` để chung một thư mục ngoài repo:

```bash
node tools/viec-them.mjs viec.json            # từ vựng, truyện, trò luyện nghe
node tools/de.mjs viec viec-de.json           # các đề 200 câu và bài lẻ
python3 tools/thu.py <thư mục model> viec.json ra
node tools/gop-tieng.mjs ra                   # chép vào tieng/ và ghi data/moc-xa.json
```

Đang thu mà dừng thì chạy lại là làm tiếp. Thu lại một tệp đã phát hành thì đổi tên ngăn `TIENG` trong `sw.js` để máy người học tải bản mới. Từ đọc sai thì sửa ở `tools/phat-am.py`.

Cẩm nang sửa thẳng ở `data/cam-nang.json`.

Xem bậc hình cao nhất trên máy bất kỳ: thêm `?cao=1` vào địa chỉ. Trang thử cảnh cũng nhận `&cao=1`, `&ko=1` (tắt bóng ở kẽ), `&p3=1`.

Tạo lại âm thanh nền (cần numpy, scipy, ffmpeg):

```bash
python3 tools/am-canh.py
node tools/am-vungtau.mjs   # riêng Vũng Tàu, chỉ cần máy Mac
```

Tạo lại nhạc (cần thêm fluidsynth và bộ tiếng MuseScore General):

```bash
python3 tools/nhac.py <thư mục tạm>
```

## Đóng gói cho máy tính

Chạy trong thư mục `may-tinh/`, trên đúng hệ điều hành của bản cần tạo:

```bash
npm install
```

| Lệnh | Tạo ra |
|---|---|
| `npm run intel` | `ra/ChuyenTauCuaQuynh-Mac-Intel.dmg` |
| `npm run chipm` | `ra/ChuyenTauCuaQuynh-Mac-ChipM.dmg` |
| `npm run win` | `ra/ChuyenTauCuaQuynh-Windows.exe` |

Bản Mac Intel dùng Electron 26 vì đây là dòng cuối chạy được trên macOS 10.13 và 10.14. Hai bản còn lại dùng Electron mới hơn. Ứng dụng chỉ nạp tệp có sẵn trong gói; liên kết ngoài mở bằng trình duyệt của máy.

## Phát hành

[`ung-dung.yml`](../.github/workflows/ung-dung.yml) chạy mỗi khi trang hoặc vỏ ứng dụng thay đổi:

1. Đóng gói trên máy macOS Intel, macOS chip M và Windows của GitHub.
2. Cài, mở thử ứng dụng, đổi một ga và báo lỗi nếu có. Trên máy chip M còn đo số hình mỗi giây ở độ nét Retina.
3. Riêng nhánh `main`: đưa ba tệp cùng `SHA256.txt` lên trang phát hành, kèm ghi chú trong `may-tinh/PHAT-HANH.md`.

**Bảng báo cập nhật.** Mỗi bản thêm một dòng ở đầu `MOI` trong `js/co-moi.js`, số bản trùng `may-tinh/package.json`; thiếu thì `tools/tep.mjs` báo lỗi và dừng.

**Nội dung tự cập nhật.** Bản đã cài so `data/ban.json` trong máy với bản trên trang web sau khi mở 5 giây, mỗi khi quay lại cửa sổ (cách nhau ít nhất 10 phút), rồi mỗi nửa giờ. Tệp nào đổi mã băm thì tải về, kiểm lại mã. Bản nội dung chỉ được chọn lúc mở cửa sổ, nên tải lại trang không đổi được gì: vỏ từ 1.33.0 gửi `ban-moi` với `moi-ngay`, trang mở `tau://app/doi-ban` để vỏ đổi bản tại chỗ (tự đổi khi đang ở màn hình ga và chưa chạm gì, còn lại hiện nút *Dùng ngay*). Vỏ cũ gửi `moi`, trang nhắc đóng rồi mở lại ứng dụng. Mã ở `may-tinh/cap-nhat.cjs`, bài thử ở `may-tinh/thu-cap-nhat.mjs`.

- Sửa câu hỏi, nhạc, giao diện: chạy `node tools/tep.mjs` rồi đẩy lên `main`. Máy đã cài tự nhận, không cần bản phát hành mới.
- Nội dung cần vỏ mới (ví dụ dùng tính năng mới trong `main.cjs`): tăng `VO` ở cả `tools/ban.mjs` và `may-tinh/cap-nhat.cjs`. Máy cũ sẽ giữ bản đang có và báo cần tải bộ cài.

**Ứng dụng tự thay bộ cài** (`may-tinh/bo-cai.cjs`, từ 1.38.0). Sửa `main.cjs`, `cap-nhat.cjs`, `bo-cai.cjs` hay đổi bản Electron thì nâng `version` và đặt `boCai` bằng đúng số đó trong `may-tinh/package.json`; quên thì `tools/tep.mjs` báo lỗi. Nếu chỉ sửa phần tự kiểm (`thu()` trong `main.cjs`, người dùng không chạy tới) thì giữ `boCai` cũ và chỉ ghi `maVo` mới, để máy đã cài khỏi tải lại cả bộ. Số này vào `data/ban.json` (`may`), máy có vỏ cũ hơn sẽ hỏi trang GitHub và mời cập nhật khi bộ cài đã đóng gói xong. Chỉ đổi nội dung thì giữ nguyên `boCai`, máy đã cài khỏi phải tải lại 190 MB. Thử bằng `may-tinh/thu-bo-cai.mjs`, GitHub chạy trên cả ba loại máy trước khi phát hành.

Để ra bộ cài mới, đổi `version` trong `may-tinh/package.json` và viết lại `may-tinh/PHAT-HANH.md`, rồi đẩy lên `main`. Nếu giữ nguyên `version`, các tệp của bản đó được thay bằng tệp mới.

Trang web do GitHub Pages phục vụ từ nhánh `main`.
