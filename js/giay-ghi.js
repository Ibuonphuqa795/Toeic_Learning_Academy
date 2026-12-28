// Tờ giấy ghi chú: mở được ở mọi trang, tự lưu vào sổ học (K.ghiChu) nên theo người học sang máy khác. Đang thi tính giờ thì cất đi.
export function giayGhi({$,doc,luu,thi,bao,ic}) {
  const nut = $('#ghinut');
  const to = document.createElement('aside');
  to.id = 'ghi';
  to.hidden = true;
  to.setAttribute('aria-label', 'Giấy ghi chú');
  to.innerHTML = `<header class="ghidau"><h2>${ic('ghi')} Giấy ghi chú</h2><button type="button" class="tron" data-a="ghidong" aria-label="Cất giấy ghi">${ic('x')}</button></header><textarea id="ghichu" maxlength="4000" lang="vi" spellcheck="false" aria-label="Nội dung ghi chú" placeholder="Ghi lại điều cần nhớ. Ví dụ: only if là chỉ khi"></textarea><footer class="ghichan"><span id="ghitt" role="status">Tự lưu</span><button type="button" class="tron" data-a="ghitruoc" aria-label="Trang trước">${ic('lui')}</button><b id="ghiso" aria-live="polite"></b><button type="button" class="tron" data-a="ghisau"></button></footer>`;
  document.body.append(to);

  const o = $('#ghichu');
  const tt = $('#ghitt');
  const rong = () => window.innerWidth > 900;
  let nen = doc(), hen, mo = false, dangThi = false;
  let dangGo = false, dangLuu = false, choLuu = false, choMoi = false;
  // nen là cả tập giấy, các trang cách nhau bằng \f; ô chữ chỉ giữ trang tr
  let tr = 0;
  try { tr = Math.min(+localStorage.getItem('chuyentau.ghitr') || 0, nen.split('\f').length - 1); } catch {}
  const trangCua = s => s.split('\f')[tr] || '';
  const ca = () => {
    const p = nen.split('\f');
    while (p.length <= tr) p.push('');
    p[tr] = o.value.replace(/\f/g, '\n');
    return p.join('\f').replace(/\f+$/, '');
  };
  o.value = trangCua(nen);
  nut.setAttribute('aria-controls', 'ghi');
  try { mo = rong() && localStorage.getItem('chuyentau.ghi') === '1'; } catch {}

  function veTrang() {
    const n = Math.max(nen.split('\f').length, tr + 1), cuoi = tr == n - 1, [lui, toi] = to.querySelectorAll('.ghichan .tron');
    $('#ghiso').textContent = `Trang ${tr + 1}/${n}`;
    lui.disabled = !tr;
    toi.disabled = cuoi && (n >= 20 || !o.value.trim());
    const kieu = cuoi ? 'moi' : 'sau';
    if (toi.dataset.kieu != kieu) {
      toi.dataset.kieu = kieu;
      toi.innerHTML = ic(cuoi ? 'cong' : 'lui');
      toi.setAttribute('aria-label', cuoi ? 'Thêm trang mới' : 'Trang sau');
    }
  }

  function den(i) {
    luuNgay();
    tr = i;
    try { localStorage.setItem('chuyentau.ghitr', tr); } catch {}
    o.value = trangCua(nen);
    o.scrollTop = 0;
    veTrang();
  }

  function ghitruoc() { if (tr) den(tr - 1); }
  function ghisau() {
    const moiTinh = tr >= nen.split('\f').length - 1;
    if (tr >= 19 || moiTinh && !o.value.trim()) return;
    den(tr + 1);
    if (moiTinh) o.focus({preventScroll:true});
  }
  // sắp đổi sang sổ của tài khoản khác: lưu nốt rồi về trang đầu
  function doiSo() { dangGo = false; den(0); }

  function nho() {
    try { localStorage.setItem('chuyentau.ghi', mo ? '1' : '0'); } catch {}
  }

  function hien(v) {
    to.hidden = !v;
    nut.setAttribute('aria-expanded', String(v));
  }

  function thay(s) {
    const cu = o.value;
    if (s === cu) return;
    const {selectionStart, selectionEnd, selectionDirection, scrollTop, scrollLeft} = o;
    // Dịch vị trí con trỏ theo phần chữ được chèn hoặc thay đổi khi gộp.
    let dau = 0, cuoi = 0;
    const n = Math.min(cu.length, s.length);
    while (dau < n && cu[dau] === s[dau]) dau++;
    while (cuoi < n - dau && cu[cu.length - 1 - cuoi] === s[s.length - 1 - cuoi]) cuoi++;
    const vitri = i => i <= dau ? i : i >= cu.length - cuoi ? i + s.length - cu.length : Math.min(i, s.length - cuoi);
    o.value = s;
    o.setSelectionRange(vitri(selectionStart), vitri(selectionEnd), selectionDirection);
    o.scrollTop = scrollTop;
    o.scrollLeft = scrollLeft;
  }

  function luuNgay() {
    clearTimeout(hen);
    if (dangGo) { choLuu = true; return; }
    if (dangLuu) return;
    choLuu = false;
    if (ca() === nen) return;
    dangLuu = true;
    try {
      const r = luu(ca(), nen);
      if (r === null) {
        tt.textContent = 'Chưa lưu được';
        return;
      }
      thay(trangCua(r));
      nen = r;
      tt.textContent = 'Đã lưu';
    } finally { dangLuu = false; }
    if (choMoi) moi();
  }

  function moi() {
    if (dangGo || dangLuu) { choMoi = true; return; }
    choMoi = false;
    luuNgay();
    nen = doc();
    thay(trangCua(nen));
    veTrang();
  }

  function henLuu() {
    clearTimeout(hen);
    veTrang();
    if (ca() === nen) return;
    if (tt.textContent !== 'Tự lưu') tt.textContent = 'Tự lưu';
    if (!dangGo) hen = setTimeout(luuNgay, 400);
  }

  function xet() {
    const cam = thi();
    if (!cam && dangThi && !rong()) mo = false;
    dangThi = cam;
    const cat = cam && !to.hidden;
    nut.hidden = cam;
    hien(mo && !cam);
    if (cat) luuNgay();
  }

  function ghi() {
    xet();
    if (dangThi) {
      bao('Đang thi thì cất giấy ghi. Thi xong mở lại nhé.');
      return;
    }
    if (mo) { ghidong(); return; }
    mo = true;
    nho();
    hien(true);
    o.focus({preventScroll:true});
  }

  function ghidong() {
    if (thi()) { xet(); return; }
    if (to.hidden) return;
    mo = false;
    nho();
    luuNgay();
    hien(false);
    nut.focus({preventScroll:true});
  }

  o.addEventListener('input', e => {
    if (e.isComposing) dangGo = true;
    henLuu();
  });
  o.addEventListener('compositionstart', () => {
    dangGo = true;
    clearTimeout(hen);
  });
  o.addEventListener('compositionend', () => {
    dangGo = false;
    if (choMoi) moi();
    else if (choLuu) luuNgay();
    else henLuu();
  });
  o.addEventListener('blur', luuNgay);
  to.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.target === o && e.key === 'Escape' && !dangGo && !e.isComposing) {
      e.preventDefault();
      ghidong();
    }
  });
  window.addEventListener('pagehide', luuNgay);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) luuNgay();
  });

  veTrang();
  xet();
  return {HD:{ghi,ghidong,ghitruoc,ghisau},xet,moi,luuNgay,doiSo};
}
