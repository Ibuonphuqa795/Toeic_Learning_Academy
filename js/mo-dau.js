// Chạy trước mọi mô-đun. Để ở tệp riêng vì ứng dụng cài trên máy tính (may-tinh/main.cjs) cấm mã viết thẳng trong index.html.
// Google trả về đây sau khi đăng nhập hộ ứng dụng máy tính: chuyển tiếp sang trang lo việc đó.
if(/[#&]state=may-/.test(location.hash))location.replace('vao.html?v=1'+location.hash);
if(/[#&]state=xem-/.test(location.hash))location.replace('xem.html?v=1'+location.hash);
// Lỡ tệp cũ lẫn tệp mới làm ứng dụng không lên được thì bỏ bản lưu, tải lại một lần.
addEventListener('error',function(e){try{if(!e.message||!document.querySelector('.cho')||sessionStorage.cuu||!navigator.serviceWorker)return;sessionStorage.cuu=1;navigator.serviceWorker.getRegistration().then(function(r){return r&&r.unregister()}).then(function(){location.reload()})}catch(x){}});
// Trong lúc chờ, hiện ngay ảnh của ga đang đứng lần trước.
try{(function(){var a=document.getElementById('anhnen'),g=localStorage['chuyentau.anh']||'hoian';if(/^[a-z]+$/.test(g))a.src='img/nen-'+g+(innerWidth/innerHeight<.75?'-d':'')+'.webp'})()}catch(e){}
