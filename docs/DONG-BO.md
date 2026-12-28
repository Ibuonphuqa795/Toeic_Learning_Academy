# Đồng bộ tiến độ giữa các máy

Người học đăng nhập Google một lần, sổ học đi theo tài khoản. Phần này chỉ hiện ra khi `js/cau-hinh.js` có đủ ba mã.

## Cách hoạt động

- **Đăng nhập**: trang chuyển sang Google rồi quay về với thẻ `id_token`. `js/dong-bo.js` đổi thẻ đó lấy phiên Firebase Auth. Không dùng bộ mã Firebase, chỉ gọi REST.
- **Mã ghép máy**: Google không cho đăng nhập trong ứng dụng máy tính, và có thể chặn cả biểu tượng trên Màn hình chính của iPhone. Máy đã đăng nhập bấm *Lấy mã ghép máy* để lấy mã 10 ký tự, máy mới nhập mã là vào cùng tài khoản. Mã dùng một lần, sống 10 phút. Trên mạng chỉ có dấu băm của mã và thẻ đã khóa bằng chính mã đó.
- **Ứng dụng Mac, Windows**: ứng dụng tự tạo một mã 20 chữ, mở `vao.html` ở trình duyệt kèm mã đó sau dấu `#`. Đăng nhập xong, `js/vao-may.js` khóa thẻ bằng mã rồi gửi qua `ghep/`, ứng dụng hỏi vài giây một lần và lấy về. Trang chỉ cho đăng nhập khi người dùng xác nhận bốn chữ đầu của mã giống trong ứng dụng, để người khác không gửi đường dẫn lừa lấy sổ được. Google trả về trang chính (địa chỉ đã khai), `js/mo-dau.js` chuyển tiếp sang `vao.html`.
- **Mỗi tài khoản một sổ trên máy**: đổi tài khoản thì sổ cũ cất ở `chuyentau.db.<uid>`, đăng nhập lại thì lấy ra gộp tiếp.
- **Sổ trên mạng**: mỗi tài khoản một tệp `so/<uid>`, trường `d` là mã sao lưu `CT1.` (khoảng 16 KB khi đã học 700 từ và 2.000 câu).
- **Khi nào đồng bộ**: lúc mở, lúc quay lại ứng dụng, 12 giây sau khi học, lúc rời ứng dụng và khi có mạng lại.
- **Gộp**: `js/gop-may.js` so ba bản: bản lần trước, bản trên máy, bản trên mạng. Hai máy cùng học thì giữ cả hai, số đếm cộng lại. Thử bằng `node tools/thu-gop.mjs`.
- **Không đi theo tài khoản**: âm lượng, nhạc, độ nét, và đề PDF, audio tự nạp.

## Tạo kho (làm một lần, tài khoản của chủ ứng dụng)

1. Vào https://console.firebase.google.com, tạo dự án mới, tắt Google Analytics. Dùng gói miễn phí Spark, không cần thẻ.
2. **Authentication**, bật cách đăng nhập **Google**.
3. **Firestore Database**, tạo cơ sở dữ liệu `(default)` ở chế độ production, vùng Singapore (`asia-southeast1`).
4. Trong Firestore, mở **Rules**, dán luật bên dưới, bấm Publish.
5. Vào https://console.cloud.google.com/apis/credentials của cùng dự án, mở *Web client (auto created by Google Service)*:
   - Authorized JavaScript origins: thêm `https://ibuonphuqa795.github.io`
   - Authorized redirect URIs: thêm `https://ibuonphuqa795.github.io/Toeic_Learning_Academy/`
6. Điền `js/cau-hinh.js`: `khoa` là Web API key, `du` là Project ID, `khach` là Client ID ở bước 5. Ba mã này không phải bí mật. **Không** đưa Client secret vào đâu cả.

## Luật bảo mật

Ai đăng nhập Google cũng có một sổ riêng và chỉ mở được sổ của mình. Mỗi sổ tối đa 300 KB; sổ đã học hết mọi thứ khoảng 144 KB. Hết lượt miễn phí trong ngày thì đồng bộ chờ sang hôm sau, tiến độ trên máy vẫn còn.

Muốn chỉ cho vài người dùng thì thêm `&& request.auth.token.email in ['...']` vào hàm `duoc()` ngay trên Firebase. Đừng ghi email vào repo vì repo công khai.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    function duoc() {
      return request.auth != null && request.auth.token.email_verified == true;
    }
    match /so/{uid} {
      allow read, delete: if duoc() && request.auth.uid == uid;
      allow create, update: if duoc() && request.auth.uid == uid
        && request.resource.data.keys().hasOnly(['d', 'v']) && request.resource.data.v is int
        && request.resource.data.d is string && request.resource.data.d.size() < 300000;
    }
    match /ghep/{ten} {
      allow get: if resource.data.han > request.time;
      allow delete: if true;
      allow create: if duoc() && ten.size() == 64
        && request.resource.data.keys().hasOnly(['d', 'han'])
        && request.resource.data.d is string && request.resource.data.d.size() < 6000
        && request.resource.data.han is timestamp
        && request.resource.data.han < request.time + duration.value(15, 'm');
    }
  }
}
```

## Xem tiến độ chỉ-đọc (`xem.html`)

Dữ liệu trong Firestore được nén dạng `CT1.`, nên không đọc trực tiếp trên giao diện Firebase Console được. Mở trang `xem.html` (ví dụ `https://ibuonphuqa795.github.io/Toeic_Learning_Academy/xem.html`), đăng nhập Google bằng tài khoản người xem, rồi nhập `UID` của người học. Trang chỉ gửi lệnh `GET` và không bao giờ đụng tới `localStorage['chuyentau.v1']` hay ghi lên Firestore.

Cách cấp quyền (chỉ làm trên Firebase Console, **không** ghi email hay UID thật vào repo công khai):

1. Mở Firebase Console → **Authentication** → **Users**, chép **User UID** của người học (`UID_NGUOI_HOC`).
2. Mở **Firestore Database** → **Rules**, sửa dòng `allow read, delete:` trong `match /so/{uid}` thành hai dòng sau rồi bấm **Publish**:

```
      allow delete: if duoc() && request.auth.uid == uid;
      allow read: if duoc() && (
        request.auth.uid == uid ||
        (uid == 'UID_NGUOI_HOC' && request.auth.token.email == 'EMAIL_NGUOI_XEM')
      );
```

Thay `UID_NGUOI_HOC` và `EMAIL_NGUOI_XEM` bằng giá trị thật ngay trên Firebase. Nếu dùng nhiều người xem, đổi `==` thành `in ['a@gmail.com', 'b@gmail.com']`.
