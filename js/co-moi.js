// Bảng báo cập nhật: vừa vào bản mới thì nói có gì mới; bản mới tải xong lúc đang dùng thì mời đổi; bộ cài máy tính quá cũ thì nhắc tải lại.
// Mỗi lần ra bản: thêm một dòng ở đầu MOI, số bản phải trùng may-tinh/package.json (tools/tep.mjs kiểm tra).
export const MOI=[
['1.37.0',['Có bản mới là ứng dụng báo ngay, kèm danh sách có gì mới. Xem lại lúc nào cũng được trong Cài đặt.']],
['1.36.0',['Đăng nhập Google ngay từ ứng dụng Mac và Windows, trình duyệt mở ra rồi quay lại là vào luôn.','Mỗi tài khoản một sổ học riêng, hai người dùng chung máy không lẫn nhau.']],
['1.35.0',['Nút Đăng nhập ở đầu trang.','Mục Cài đặt riêng, mở bằng nút bánh răng.']],
['1.34.0',['Đăng nhập Google để điện thoại, iPad và máy tính tự đồng bộ tiến độ.']],
['1.33.0',['Lá thư đầu tiên, và ứng dụng máy tính tự vào bản mới.']]];
const O='chuyentau.ban',O2='chuyentau.bocai',TAI='https://github.com/Ibuonphuqa795/Toeic_Learning_Academy/releases/latest';
const so=v=>String(v).split('.').reduce((a,x)=>a*1000+(+x||0),0),lay=k=>{try{return localStorage.getItem(k)}catch(x){return null}},ghi=(k,v)=>{try{localStorage.setItem(k,v)}catch(x){}};
// ảnh ga lần trước có sẵn từ trước khi trang chạy nghĩa là máy này từng mở ứng dụng; người mới tinh thì không báo gì
const TUNG=!!lay('chuyentau.anh');
// chờ lúc rảnh (không giữa bài, không mở Cài đặt) mới hiện; mỗi lúc chỉ một bảng, bảng tới sau xếp hàng
export function coMoi({$,PB,APP,ranh}){const hang=[];let nhip=0;
const xet=()=>{clearTimeout(nhip);if(!hang.length)return;if(!$('#moi')&&!document.hidden&&ranh())return hien(hang.shift());nhip=setTimeout(xet,1500)};
const xep=f=>{hang.push(f);xet()};
function hien({t,than,nut,phu,lam}){const d=document.createElement('dialog');d.id='moi';d.setAttribute('aria-labelledby','moit');d.innerHTML=`<h2 id="moit">${t}</h2><div class="moithan">${than}</div><div class="nutnhom">${nut?`<button class="nut" id="moilam">${nut}</button>`:''}<button class="nut${nut?' p':''}" id="moidong">${phu||'Đã hiểu'}</button></div>`;
  const dong=()=>{if(d.close&&d.open)d.close();d.remove();xet()};d.addEventListener('cancel',e=>{e.preventDefault();dong()});d.addEventListener('click',e=>{if(e.target==d)dong()});document.body.append(d);d.showModal?d.showModal():d.setAttribute('open','');
  $('#moidong').onclick=dong;if(nut)$('#moilam').onclick=()=>{dong();lam()}}
const ds=L=>L.map(([v,x],i)=>`${L.length>1?`<h3>${i?'Bản '+v:'Mới nhất, bản '+v}</h3>`:''}<ul>${x.map(y=>`<li>${y}</li>`).join('')}</ul>`).join('');
const moTai=()=>open(TAI,'_blank','noopener'),CU='<p class="moicai"><b>Bộ cài trên máy này đã cũ.</b> Nội dung vẫn tự cập nhật, nhưng muốn đăng nhập và đồng bộ thì cần tải bộ cài mới và cài lại một lần. Tiến độ trên máy vẫn còn.</p>';
// bộ cài trước 1.34.0 không cho trang gọi ra mạng nên không đồng bộ được
const boCaiCu=async()=>{if(!APP)return false;try{const r=await fetch('data/ban.json');const c=r.headers.get('content-security-policy');return!!c&&!/googleapis/.test(c)}catch(x){return false}};
return{
  async batDau(){const cu=lay(O),caiCu=await boCaiCu();ghi(O,PB);
    if(cu!=PB&&(cu||TUNG)&&!(cu&&so(cu)>so(PB))){const L=cu?MOI.filter(([v])=>so(v)>so(cu)).slice(0,3):MOI.slice(0,1);if(caiCu)ghi(O2,Date.now());
      return xep({t:'Đã cập nhật bản '+PB,than:ds(L.length?L:MOI.slice(0,1))+(caiCu?CU:'<p class="mo">Tiến độ học vẫn còn nguyên.</p>'),...(caiCu?{nut:'Tải bộ cài mới',phu:'Để sau',lam:moTai}:{phu:'Học thôi'})})}
    if(caiCu&&Date.now()-(+lay(O2)||0)>2592e5){ghi(O2,Date.now());xep({t:'Có bộ cài mới',than:CU,nut:'Tải bộ cài mới',phu:'Để sau',lam:moTai})}},
  // k: 'moi' vỏ cũ, phải mở lại ứng dụng; 'vo' cần bộ cài mới; còn lại thì đổi ngay được
  toi(k,doi){if(k=='vo')return xep({t:'Có bộ cài mới',than:'<p>Bản mới cần bộ cài mới. Tải về rồi cài lại một lần, tiến độ trên máy vẫn còn.</p>',nut:'Tải bộ cài mới',phu:'Để sau',lam:moTai});
    if(k=='moi')return xep({t:'Đã tải xong bản mới',than:`<p>Thoát ứng dụng${/Mac/.test(navigator.platform)?' (Cmd + Q)':''} rồi mở lại là dùng bản mới.</p>`});
    xep({t:'Có bản mới',than:'<p>Bản mới đã tải xong. Cập nhật mất vài giây, tiến độ học được giữ nguyên.</p>',nut:'Cập nhật ngay',phu:'Để sau',lam:doi})},
  xem:()=>hien({t:'Có gì mới',than:ds(MOI),phu:'Đóng'})}}
