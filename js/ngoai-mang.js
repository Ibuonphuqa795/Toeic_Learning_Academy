// Đăng ký bộ nhớ ngoại tuyến cho bản web (iPad thêm vào Màn hình chính vẫn mở được khi mất mạng).
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{}));
