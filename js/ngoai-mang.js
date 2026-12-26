// Đăng ký bộ nhớ ngoại tuyến cho bản web (iPad thêm vào Màn hình chính vẫn mở được khi mất mạng).
// Ứng dụng luôn mở bằng bản đã lưu cho nhanh. Bản mới tải ngầm; tải xong thì báo, và dùng từ lần mở sau
// hoặc ngay khi quay lại ứng dụng lúc đang ở màn hình ga, để không cắt ngang bài đang làm.
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol)){const S=navigator.serviceWorker,cu=!!S.controller;let moi=false,luc=Date.now();const xem=(r,cach)=>{if(Date.now()-luc<cach)return;luc=Date.now();r.update().catch(()=>{})};
  S.addEventListener('controllerchange',()=>{if(!cu||moi)return;moi=true;dispatchEvent(new CustomEvent('ban-moi'))});
  addEventListener('load',()=>S.register('sw.js',{updateViaCache:'none'}).then(r=>{if(cu)xem(r,0);/* mở trang là hỏi ngay, không chờ trình duyệt tự hỏi */document.addEventListener('visibilitychange',()=>{if(document.hidden)return;
    if(moi&&document.querySelector('.ga')){location.reload();return}xem(r,6e5)});setInterval(()=>{if(!document.hidden)xem(r,18e5)},3e5)}).catch(()=>{}))}
// vẽ ảnh mở máy lúc rảnh, sau khi cảnh đã lên
addEventListener('load',()=>setTimeout(()=>import('./anh-mo.js').then(m=>m.anhMo()).catch(()=>{}),2500));
