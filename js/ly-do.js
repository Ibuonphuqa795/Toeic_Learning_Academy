// Lý do sai và đánh dấu "Em đoán": chỉ dựng HTML, không nghe sự kiện, không ghi sổ.
export const LY=[
  {k:'tu',ten:'Thiếu từ'},
  {k:'np',ten:'Sai ngữ pháp'},
  {k:'nghe',ten:'Nghe không kịp'},
  {k:'nham',ten:'Đọc nhầm'},
  {k:'gio',ten:'Hết giờ'}
];
const GOI={
  tu:{href:'#tu',loi:'Ôn thêm ở <b>Từ vựng</b> để gặp từ mới đỡ khựng'},
  np:{href:'#ho-tu',loi:'Luyện thêm ở <b>Họ từ</b> để chắc từ loại, ngữ pháp'},
  nghe:{href:'#nghe-y',loi:'Tập thêm ở <b>Nghe hiểu ý</b> để bắt kịp nhịp nói'},
  nham:{href:'#dich-cum',loi:'Luyện ở <b>Dịch theo cụm</b> để đọc kỹ từng ý, đỡ nhầm'},
  gio:{href:'#thi',loi:'Tập canh giờ ở <b>Phòng thi</b> để quen nhịp làm bài'}
};
const GOI_DOAN={href:'#cau-sai',loi:'Xem lại trong <b>Sổ câu sai</b> để biến câu đoán thành chắc tay'};

export function lyDo({e,ic,K}){
  const loc=s=>e(String(s??''));
  const nutDoan=bat=>`<button type="button" class="ld-doan" data-a="doan" aria-pressed="${bat?'true':'false'}"><span class="ld-o" aria-hidden="true"></span><span>Em đoán</span></button>`;
  const hang=id=>{
    const dang=K.lyDoCua(id)||'',ma=loc(id);
    return`<div class="ld-hang" data-ld="${ma}"><p class="ld-hoi">Vì sao sai?</p><div class="ld-nhom">${LY.filter(x=>x.k!='nghe'||!/^p[567]-/.test(id)).map(x=>`<button type="button" class="ld-nut" data-a="lydo" data-id="${ma}" data-k="${x.k}" aria-pressed="${dang===x.k?'true':'false'}">${e(x.ten)}</button>`).join('')}</div></div>`;
  };
  const tongKet=()=>{
    const t=K.tongLyDo(7)||{},tong=t.tong||0,doan=t.doan||0;
    if(!tong&&!doan)return'';
    const ds=LY.map(x=>({...x,n:t[x.k]||0})).filter(x=>x.n>0).sort((a,b)=>b.n-a.n);
    if(!ds.length&&!doan)return'';
    const dau=ds[0],mau=tong||ds.reduce((s,x)=>s+x.n,0);
    const goi=dau?GOI[dau.k]:GOI_DOAN;
    let tom='';
    if(!dau)tom=`<p class="ld-tom">Chưa ghi lý do sai nào, nhưng có <b>${doan} câu</b> làm đúng nhờ đoán.</p>`;
    else if(ds.length===1)tom=`<p class="ld-tom">Đã ghi ${dau.n} câu sai vì <b>${e(dau.ten.toLowerCase())}</b>.</p>`;
    else{
      const cung=ds.filter(x=>x.n===dau.n);
      tom=cung.length>1
        ?`<p class="ld-tom">Nhiều nhất là ${cung.map(x=>`<b>${e(x.ten.toLowerCase())}</b>`).join(', ')} (mỗi lý do ${dau.n}/${mau} câu).</p>`
        :`<p class="ld-tom">Nhiều nhất là <b>${e(dau.ten.toLowerCase())}</b> (${dau.n}/${mau} câu đã ghi).</p>`;
    }
    const thanh=dau
      ?`<ul class="ld-ds">${ds.map(x=>{const pt=Math.round(x.n/mau*100);return`<li class="ld-muc${x.n===dau.n?' ld-nhat':''}"><div class="ld-dong"><span class="ld-ten">${e(x.ten)}</span><span class="ld-so">${x.n} câu (${pt}%)</span></div><span class="ld-thanh" aria-hidden="true"><i style="width:${Math.max(6,pt)}%"></i></span></li>`}).join('')}</ul>`
      :`<ul class="ld-ds"><li class="ld-muc ld-nhat"><div class="ld-dong"><span class="ld-ten">Đúng nhờ đoán</span><span class="ld-so">${doan} câu</span></div><span class="ld-thanh" aria-hidden="true"><i style="width:100%"></i></span></li></ul>`;
    const ghiDoan=dau&&doan?`<p class="ld-phu">Ngoài ra có <b>${doan} câu</b> làm đúng nhưng em bấm đoán, xem lại trong <a class="ld-link" href="#cau-sai">Sổ câu sai</a>.</p>`:'';
    return`<section class="phan ld-tk"><h2>Vì sao em mất điểm<small>7 ngày qua</small></h2>${tom}${thanh}${ghiDoan}<a class="ld-goi" href="${goi.href}"><span>${goi.loi}</span><span class="ld-mui" aria-hidden="true"></span></a></section>`;
  };
  return{nutDoan,hang,tongKet};
}
