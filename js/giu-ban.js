// Giữ bản dự phòng tiến độ: nhắc nhẹ mỗi hai tuần, lưu mã thành tệp hoặc chia sẻ sang Ghi chú, Tin nhắn, và nạp lại từ tệp.
// Cần vậy vì sổ chỉ nằm trong trình duyệt: Safari có thể xóa dữ liệu của trang không mở trong bảy ngày, trừ khi đã thêm vào Màn hình chính.
export function giuBan(c){const{$,e,ic,K,bao}=c,CACH=14,HOAN=5,cd=()=>K.kho.d.cd;
const ngayHoc=()=>Object.keys(K.kho.d.ngay).length,dangKe=()=>c.tongThuoc()>=25||ngayHoc()>=4||K.kho.d.thi.length>0;
const cachDay=()=>cd().sl?K.homNay()-cd().sl:null;
const nhan=()=>{const n=cachDay();return n==null?'Chưa giữ bản nào.':n<=0?'Vừa giữ hôm nay.':`Giữ lần cuối ${n} ngày trước.`};
// khung nhắc ở trang Hôm nay, chỉ hiện khi đã có tiến độ đáng giữ, bản cũ đã quá hai tuần và sổ chưa được lưu lên tài khoản Google
const khung=()=>{const n=cachDay(),h=K.homNay();if(!dangKe()||c.yen()||n!=null&&n<CACH||(cd().slh||0)>h)return'';
  return`<section class="phan giub"><h2>Giữ một bản tiến độ<small>${n==null?'chưa giữ lần nào':`lần cuối ${n} ngày trước`}</small></h2><p>Tiến độ chỉ nằm trên máy này. Lưu một tệp nhỏ phòng khi đổi máy hoặc trình duyệt xóa dữ liệu.</p><div class="nutnhom"><button class="nut n" data-a="giutep">Lưu tệp</button><button class="nut p n" data-a="giusau">Để sau</button></div></section>`};
const daGiu=()=>{cd().sl=K.homNay();delete cd().slh;K.luu();$('.giub')?.remove();const n=$('#giun');if(n)n.textContent=nhan()};
async function tep(){const d=new Date(),ten=`tien-do-Quynh-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.txt`;let f;
  try{f=new File([await K.maSaoLuu()],ten,{type:'text/plain'})}catch(x){return bao('Chưa tạo được tệp. Vào Cài đặt rồi bấm Chép mã.')}
  // điện thoại, iPad: mở bảng chia sẻ để lưu vào Tệp hoặc gửi cho mình; máy tính: tải tệp về
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f]});daGiu();return bao('Đã giữ bản tiến độ')}catch(x){if(x.name=='AbortError')return}
  const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=ten;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);daGiu();bao(`Đã lưu tệp ${ten}`)}
// nạp từ tệp: chỉ đổ mã vào khung dán, vẫn phải bấm hai lần mới thay tiến độ
document.addEventListener('change',async ev=>{if(ev.target.id!='naptep')return;const f=ev.target.files?.[0];ev.target.value='';if(!f)return;if(f.size>3e6)return bao('Tệp này không phải tệp tiến độ.');const t=(await f.text()).trim();if(!/^CT[01]\./.test(t))return bao('Tệp này không phải tệp tiến độ.');const n=$('#nap');if(n){n.closest('details').open=true;n.value=t;n.scrollIntoView({block:'center'});bao('Đã đọc tệp. Bấm Thay tiến độ ở máy này để dùng.')}});
// xin trình duyệt đừng tự xóa sổ; Firefox sẽ hỏi người dùng nên không xin ở đó
const xin=()=>{if(dangKe()&&!/firefox/i.test(navigator.userAgent))navigator.storage?.persist?.().catch(()=>{})};
return{khung,nhan,daGiu,xin,HD:{giutep:tep,chontep:()=>$('#naptep')?.click(),giusau:()=>{cd().slh=K.homNay()+HOAN;K.luu();$('.giub')?.remove();bao(`Sẽ nhắc lại sau ${HOAN} ngày`)}}}}
