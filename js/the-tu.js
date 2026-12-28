// Ôn từ vựng bằng thẻ lật hai mặt và kiểm tra nhanh ba dạng câu hỏi.
const TOI = 30, NGUONG = 80;
const chuan = s => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
const tach = s => chuan(s).split(/[;,]/).map(t => t.trim()).filter(Boolean);
const posChinh = s => String(s || '').split(',')[0].trim();

export function theTu(c) {
  const { $, e, ic, K, bang, bao, tron, day, w, giong, nutSao, loaiVi, gat, phat, dung, loaT } = c;
  let hen = 0, boCam = null, vuaKeo = 0;
  let theDOM = null, datLaiCam = null, xongBay = null;
  const giamDong = matchMedia('(prefers-reduced-motion: reduce)');
  const manNho = matchMedia('(max-width: 900px)');
  let uuLuc = -Infinity;
  const uuTienThe = () => {
    if (!manNho.matches) return;
    const now = performance.now();
    if (now - uuLuc < 32) return;
    uuLuc = now;
    window.dispatchEvent(new Event('the-tu-tuong-tac'));
  };

  const P = () => { const v = c.V(); return v?.loai == 'the' ? v : null; };
  const loc = f => Object.entries(K.kho.d.tu)
    .filter(([, o]) => f(o))
    .map(([k]) => k.split('.').map(Number))
    .filter(([b, i]) => c.TU()[b - 1]?.w[i]);

  const NGUON = {
    han: ['Đến hạn hôm nay', () => K.denHan().filter(([b, i]) => c.TU()[b - 1]?.w[i])],
    sai: ['Hay sai', () => loc(o => o.x > 0).sort((a, b) => (K.tu(...b)?.x || 0) - (K.tu(...a)?.x || 0))],
    sao: ['Đánh dấu', () => loc(o => o.s)],
    hoc: ['Đã học', () => loc(o => o.b > 0)],
    chude: ['Theo chủ đề', () => {
      const t = c.TU()[cd().cd - 1];
      return t ? day(t.w.length).map(i => [t.id, i]) : [];
    }]
  };
  const demNguon = k => NGUON[k][1]().length;

  // Kiểm lại mọi giá trị lưu trong sổ, sai kiểu hoặc ngoài phạm vi thì về mặc định
  function cd() {
    const r = K.kho.d.cd.the, t = r && typeof r == 'object' && !Array.isArray(r) ? r : {};
    const tu = c.TU(), cdSo = typeof t.cd == 'number' && Number.isInteger(t.cd) && tu[t.cd - 1] ? t.cd : 1;
    return K.kho.d.cd.the = {
      nguon: NGUON[t.nguon] ? t.nguon : 'han',
      cd: cdSo,
      mat: t.mat == 'vi' ? 'vi' : 'en',
      xao: t.xao === 1 || t.xao === true ? 1 : 0,
      doc: t.doc === 0 || t.doc === false ? 0 : 1,
      kieu: t.kieu == 'kt' ? 'kt' : 'lat'
    };
  }

  const docTu = x => {
    const g = giong();
    dung();
    try { return Promise.resolve(phat('t' + x.b, x.i * 4 + g, x.en, g == 1)).catch(() => false); } catch (_) { return Promise.resolve(false); }
  };

  function huyDoc() {
    clearTimeout(hen);
    hen = 0;
  }

  function henDoc(p, x, sauLat = false, moBang = false) {
    huyDoc();
    const n = p.n, matLat = p.lat, the = theDOM;
    const hienAnh = (p.mat == 'en' && !matLat) || (p.mat == 'vi' && matLat);
    if (!sauLat && (!p.doc || !hienAnh)) return;
    const cho = () => {
      hen = 0;
      if (P() !== p || p.pha != 'lat' || p.n !== n || p.lat !== matLat || !the?.isConnected || document.hidden) return;
      if (the.closest('.thekeo')?.classList.contains('dangkeo')) {
        hen = setTimeout(cho, 32);
        return;
      }
      if (p.doc && hienAnh) docTu(x);
    };
    hen = setTimeout(cho, giamDong.matches ? 0 : sauLat ? 340 : moBang ? 340 : 40);
  }

  function don() {
    huyDoc();
    boCam?.();
    boCam = datLaiCam = xongBay = theDOM = null;
  }

  // Mỗi từ chỉ ghi một lần khi hết lượt hoặc rời trang, nhờ vậy lùi lại sửa được câu vừa bấm
  function ghiOn(p = P()) {
    if (!p?.tl) return;
    const han = new Set(K.denHan().map(([b, i]) => b + '.' + i));
    for (let k = 0; k < p.ds.length; k++) {
      const dg = p.tl[k];
      if (dg == null) continue;
      const [b, i] = p.ds[k], key = b + '.' + i;
      if (p.daGhi.has(key)) continue;
      p.daGhi.add(key);
      const o = K.tu(b, i);
      if (o?.b > 0) {
        if (han.has(key)) K.on(b, i, dg);
        else if (!dg) K.on(b, i, false);
      } else if (!dg) {
        K.them(b, i);
      }
    }
  }

  function roi() {
    c.nhuong?.(false);
    ghiOn();
    don();
    dung();
  }

  /* ---------- trang chọn ---------- */
  function veChon() {
    c.nhuong?.(false);
    don();
    const o = cd();
    if (!demNguon(o.nguon)) o.nguon = demNguon('han') ? 'han' : 'chude';
    const n = Math.min(TOI, demNguon(o.nguon));
    bang('Thẻ từ', `<p>Ôn từ bằng thẻ lật hai mặt hoặc bài kiểm tra ngắn, mỗi lượt tối đa ${TOI} thẻ.</p>
    <h3>Nguồn từ</h3><div class="loc" role="group" aria-label="Nguồn từ">${Object.entries(NGUON).map(([k, [t]]) => {
      const s = demNguon(k);
      return `<button data-a="thenguon" data-k="${k}" aria-pressed="${o.nguon == k}"${s ? '' : ' disabled'}>${t}${k == 'chude' ? '' : ' ' + s}</button>`;
    }).join('')}</div>
    ${o.nguon == 'chude' ? `<label for="thecd">Chủ đề<select class="hop" id="thecd">${c.TU().map(t => `<option value="${t.id}"${t.id == o.cd ? ' selected' : ''}>${t.id}. ${e(t.vi)}</option>`).join('')}</select></label>` : ''}
    <h3>Cách học</h3><div class="loc" role="group" aria-label="Cách học">${[['lat', 'Lật thẻ'], ['kt', 'Kiểm tra']].map(([k, t]) => `<button data-a="thekieu" data-k="${k}" aria-pressed="${o.kieu == k}">${t}</button>`).join('')}</div>
    ${o.kieu == 'kt' ? '' : `<h3>Mặt trước</h3><div class="loc" role="group" aria-label="Mặt trước">${[['en', 'Tiếng Anh'], ['vi', 'Tiếng Việt']].map(([k, t]) => `<button data-a="themat" data-k="${k}" aria-pressed="${o.mat == k}">${t}</button>`).join('')}</div>`}
    ${gat('thexao', 'Xáo thứ tự', 'Trộn ngẫu nhiên các thẻ trong lượt', !!o.xao)}
    ${gat('thedoc', 'Tự đọc từ', 'Tự phát âm khi hiện mặt tiếng Anh', !!o.doc)}`,
    { lui: 'tu', chan: `<div class="chan"><button class="nut" data-a="thebat"${n ? '' : ' disabled'}>${o.kieu == 'kt' ? `Kiểm tra ${n} thẻ` : `Lật ${n} thẻ`}</button></div>` });
  }

  function ve() {
    roi();
    c.dat(null);
    veChon();
  }

  const giuTrang = f => {
    const y = $('.than')?.scrollTop || 0, d = document.activeElement?.dataset;
    f();
    const t = $('.than');
    if (t) t.scrollTop = y;
    if (d?.a) $(`.bang [data-a=${d.a}]${d.k ? `[data-k=${d.k}]` : ''}`)?.focus({ preventScroll: true });
  };
  const doi = f => { f(cd()); K.luu(); giuTrang(veChon); };

  const dsTuHtml = ds => ds.map(([b, i]) => {
    const x = w(b, i), g = giong();
    return `<li>${loaT(b, i, g, 'Nghe ' + x.en)}<div><b lang="en">${e(x.en)}</b> <span class="ipa">/${e(g ? x.uk : x.us)}/</span><br><small>${e(x.vi)}</small></div>${nutSao(b, i)}</li>`;
  }).join('');

  function batDau() {
    const o = cd();
    let ds = NGUON[o.nguon][1]();
    if (!ds.length) return;
    ds = (o.xao ? tron(ds) : ds).slice(0, TOI);
    if (o.kieu == 'kt') batKt(ds, o, new Set());
    else batLat(ds, o, new Set());
  }

  /* ---------- lật thẻ ---------- */
  function batLat(ds, o, daGhi) {
    if (!ds.length) return ve();
    don();
    vuaKeo = 0;
    c.dat({ loai: 'the', pha: 'lat', ds, n: 0, lat: false, tl: Array(ds.length), daGhi, mat: o.mat, doc: o.doc, xao: o.xao });
    veLat();
  }

  function matAnh(x, an, truoc) {
    const dai = x.en.length > 20 ? ' dai2' : x.en.length > 12 ? ' dai' : '';
    return `<div class="themat ${truoc ? 'truoc' : 'sau'}"${an ? ' aria-hidden="true" inert' : ''}>
      <div class="theruot"><div class="thecuong"><span>Tiếng Anh</span><div class="thecuong-p"><small>Chủ đề ${x.b}</small>${nutSao(x.b, x.i)}</div></div>
      <div class="thend">
        <p class="thetu${dai}" lang="en">${e(x.en)}</p>
        <div class="theam" role="group" aria-label="Phát âm">
          <div class="theam-d"><span class="theam-g">Mỹ</span>${loaT(x.b, x.i, 0, 'Nghe giọng Mỹ ' + x.en)}<span class="ipa theipa">/${e(x.us)}/</span></div>
          <div class="theam-d"><span class="theam-g">Anh</span>${loaT(x.b, x.i, 1, 'Nghe giọng Anh ' + x.en)}<span class="ipa theipa">/${e(x.uk)}/</span></div>
        </div>
      </div>
      <p class="thegoi">${truoc ? 'Chạm thẻ để lật' : 'Chạm thẻ để lật lại'}</p>
      </div>
    </div>`;
  }

  function matViet(x, an, truoc) {
    const dai = x.vi.length > 36 ? ' dai' : '', vdDai = x.cau.length > 85 ? ' dai' : '';
    return `<div class="themat ${truoc ? 'truoc' : 'sau'}"${an ? ' aria-hidden="true" inert' : ''}>
      <div class="theruot"><div class="thecuong"><span>Tiếng Việt</span><small>Chủ đề ${x.b}</small></div>
      <div class="thend">
        <p class="theloai">${e(loaiVi(x.pos))}</p>
        <p class="thenghia${dai}">${e(x.vi)}</p>
        <p class="thevd${vdDai}" lang="en">${e(x.cau)}</p>
      </div>
      <p class="thegoi">${truoc ? 'Chạm thẻ để lật' : 'Chạm thẻ để lật lại'}</p>
      </div>
    </div>`;
  }

  function veLat() {
    huyDoc();
    const p = P();
    if (!p || p.pha != 'lat') {
      don();
      c.nhuong?.(false);
      return;
    }
    if (p.n >= p.ds.length) return hetLat();
    const x = w(...p.ds[p.n]), pc = Math.round(p.n / p.ds.length * 100);
    let nho = 0, chua = 0;
    for (const k of p.tl) if (k === true) nho++; else if (k === false) chua++;
    const truoc = p.mat == 'en' ? matAnh(x, p.lat, true) : matViet(x, p.lat, true);
    const sau = p.mat == 'en' ? matViet(x, !p.lat, false) : matAnh(x, !p.lat, false);
    const tb = `Thẻ ${p.n + 1} trên ${p.ds.length}: ${p.mat == 'en' ? x.en : x.vi}`;
    if (theDOM?.isConnected && $('.thethe') === theDOM) {
      const the = theDOM, bd = the.closest('.bang');
      const lui = bd.querySelector('.thelui'), focus = document.activeElement;
      const doiFocus = (the.contains(focus) && focus !== the) || (focus === lui && !p.n);
      datLaiCam?.();
      the.classList.toggle('lat', p.lat);
      // Hai mặt mới được tạo ở góc cuối cùng, không có hiệu ứng xoay ngược.
      the.innerHTML = truoc + sau;
      bd.querySelector('.bdau h1 small').textContent = `Thẻ ${p.n + 1} trên ${p.ds.length}`;
      bd.querySelector('.thedem .d b').textContent = nho;
      bd.querySelector('.thedem .s b').textContent = chua;
      lui.disabled = p.n <= (p.chot || 0);
      const tien = bd.querySelector('.thetien');
      tien.setAttribute('aria-label', `Xong ${pc} phần trăm`);
      tien.firstElementChild.style.transform = `scaleX(${pc / 100})`;
      bd.querySelector('#thebao').textContent = tb;
      if (doiFocus) the.focus({ preventScroll: true });
      c.nhuong?.(true);
      henDoc(p, x);
      return;
    }
    don();
    bang(`Thẻ từ<small>Thẻ ${p.n + 1} trên ${p.ds.length}</small>`,
      `<div class="thevung">
        <div class="thethanh">
          <div class="thedem"><span class="d">Đã nhớ <b>${nho}</b></span><span class="s">Chưa nhớ <b>${chua}</b></span></div>
          <button class="nut p n thelui" data-a="thelui"${p.n > (p.chot || 0) ? '' : ' disabled'}>${ic('lui')}Lùi lại một thẻ</button>
        </div>
        <div class="thekhung">
          <div class="thekeo">
            <span class="thedau s" aria-hidden="true">Chưa nhớ</span>
            <span class="thedau d" aria-hidden="true">Đã nhớ</span>
            <div class="thethe${p.lat ? ' lat' : ''}" role="button" tabindex="0" data-a="thelat" aria-label="Lật thẻ">${truoc}${sau}</div>
          </div>
        </div>
        <p class="an" id="thebao" role="status" aria-live="polite" aria-atomic="true">${e(tb)}</p>
      </div>`,
      {
        lam: 1,
        lui: 'the-tu',
        phai: `<div class="tien thetien" role="img" aria-label="Xong ${pc} phần trăm"><i style="transform:scaleX(${pc / 100})"></i></div>`,
        chan: `<div class="chan hai thenut"><button class="nut thechua" data-a="thechua">Chưa nhớ</button><button class="nut thenho" data-a="thenho">Đã nhớ</button></div>`
      });
    theDOM = $('.thethe');
    ganCam();
    c.nhuong?.(true);
    henDoc(p, x, false, true);
  }

  function lat() {
    const p = P();
    if (!p || p.pha != 'lat' || xongBay || Date.now() - vuaKeo < 250) return;
    uuTienThe();
    huyDoc();
    p.lat = !p.lat;
    const the = theDOM;
    if (the?.isConnected) {
      const tr = the.firstElementChild, sa = the.lastElementChild;
      if ((p.lat ? tr : sa)?.contains(document.activeElement)) the.focus({ preventScroll: true });
      if (tr) {
        tr.style.transform = p.lat ? 'rotateY(180deg)' : 'rotateY(0deg)';
        tr.toggleAttribute('inert', p.lat);
        if (p.lat) tr.setAttribute('aria-hidden', 'true'); else tr.removeAttribute('aria-hidden');
      }
      if (sa) {
        sa.style.transform = p.lat ? 'rotateY(0deg)' : 'rotateY(-180deg)';
        sa.toggleAttribute('inert', !p.lat);
        if (!p.lat) sa.setAttribute('aria-hidden', 'true'); else sa.removeAttribute('aria-hidden');
      }
    }
    const x = w(...p.ds[p.n]);
    const hienAnh = (p.mat == 'en' && !p.lat) || (p.mat == 'vi' && p.lat);
    const baoLive = $('#thebao');
    if (baoLive) baoLive.textContent = `${p.lat ? 'Mặt sau' : 'Mặt trước'}: ${hienAnh ? x.en : x.vi}`;
    henDoc(p, x, true);
  }

  function traLat(nho) {
    if (xongBay) return xongBay();
    const p = P();
    if (!p || p.pha != 'lat' || p.n >= p.ds.length) return;
    dung();
    p.tl[p.n] = !!nho;
    p.n++;
    p.lat = false;
    veLat();
  }

  function luiLat() {
    xongBay?.();
    const p = P();
    if (!p || p.pha != 'lat' || p.n <= (p.chot || 0)) return;
    dung();
    p.n--;
    p.tl[p.n] = undefined;
    p.lat = false;
    veLat();
  }

  // Kéo ngang để đánh dấu nhớ/chưa nhớ, nhưng vẫn nhường cử chỉ dọc cho cuộn trang
  function ganCam() {
    const el = $('.thekeo'), khung = $('.thekhung');
    if (!el || !khung) return;
    let keo = null, raf = 0, anim = null, henBay = 0;
    let huong = 0, duNguong = false;

    const datLai = () => {
      const id = keo?.id;
      keo = null;
      cancelAnimationFrame(raf);
      clearTimeout(henBay);
      raf = henBay = 0;
      xongBay = null;
      anim?.cancel();
      anim = null;
      if (el.style.transform) el.style.transform = '';
      huong = 0;
      duNguong = false;
      el.classList.remove('trai', 'phai', 'san', 'dangkeo', 'dangbay');
      if (id != null && khung.hasPointerCapture?.(id)) {
        try { khung.releasePointerCapture(id); } catch (_) {}
      }
    };
    datLaiCam = datLai;

    const bienDoi = dx => `translate3d(${dx}px,0,0) rotateZ(${Math.max(-12, Math.min(12, dx / 22))}deg)`;
    const veKeo = () => {
      raf = 0;
      if (!keo?.khoa) return;
      const dx = keo.dx;
      el.style.transform = bienDoi(dx);
      const h = dx < -24 ? -1 : dx > 24 ? 1 : 0;
      const du = Math.abs(dx) >= NGUONG;
      if (h !== huong) {
        el.classList.toggle('trai', h === -1);
        el.classList.toggle('phai', h === 1);
        huong = h;
      }
      if (du !== duNguong) {
        el.classList.toggle('san', du);
        duNguong = du;
      }
    };
    const hoat = (tu, den, opacity, xong) => {
      if (giamDong.matches || !el.animate) return xong();
      let a;
      try {
        a = el.animate([{ transform: tu, opacity: 1 }, { transform: den, opacity }], {
          duration: 140, easing: 'ease-out', fill: 'forwards'
        });
      } catch (_) { return xong(); }
      anim = a;
      const ket = () => { if (anim === a) xong(); };
      a.onfinish = ket;
      henBay = setTimeout(ket, 175);
    };
    const troVe = () => {
      const tu = el.style.transform || 'none';
      datLai();
      if (tu == 'none' || giamDong.matches) return;
      uuTienThe();
      el.classList.add('dangkeo');
      hoat(tu, 'none', 1, datLai);
    };
    const xuong = ev => {
      if (keo || (ev.pointerType == 'mouse' && ev.button !== 0)) return;
      if (ev.target.closest('button, a, input, select')) return;
      uuTienThe();
      // Cử chỉ mới đến sớm vẫn hoàn tất đúng một lượt trước đó.
      xongBay?.();
      if (!khung.isConnected || P()?.pha != 'lat') return;
      datLai();
      vuaKeo = 0;
      keo = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, dx: 0, khoa: 0 };
    };
    const chay = ev => {
      if (!keo || ev.pointerId !== keo.id) return;
      const dx = ev.clientX - keo.x, dy = ev.clientY - keo.y;
      if (!keo.khoa) {
        if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) { datLai(); return; }
        if (Math.abs(dx) <= 10 || Math.abs(dx) <= Math.abs(dy)) return;
        keo.khoa = 1;
        el.classList.add('dangkeo');
        try { khung.setPointerCapture?.(ev.pointerId); } catch (_) {}
      }
      keo.dx = dx;
      uuTienThe();
      if (!raf) raf = requestAnimationFrame(veKeo);
    };
    const len = ev => {
      if (!keo || ev.pointerId !== keo.id) return;
      chay(ev);
      if (!keo) return;
      if (!keo.khoa) return datLai();
      vuaKeo = Date.now();
      const dx = keo.dx;
      cancelAnimationFrame(raf);
      raf = 0;
      if (Math.abs(dx) < NGUONG) return troVe();
      const p = P();
      if (!p || p.pha != 'lat' || p.n >= p.ds.length) return datLai();
      veKeo();
      keo = null;
      const n = p.n, nho = dx > 0;
      // Ghi nhận ngay để rời trang giữa hiệu ứng vẫn giữ câu trả lời.
      p.tl[n] = nho;
      huyDoc();
      el.classList.add('dangbay');
      xongBay = () => {
        datLai();
        if (P() === p && p.pha == 'lat' && p.n === n) traLat(nho);
      };
      const xa = Math.sign(dx) * (Math.max(innerWidth, Math.abs(dx)) + 80);
      hoat(bienDoi(dx), bienDoi(xa), 0, xongBay);
    };
    const huy = ev => {
      if (!keo || ev.pointerId !== keo.id) return;
      // chuyển quyền giữ ngón tay từ chữ bên trong sang khung cũng báo mất quyền: không phải hủy vuốt
      if (ev.type == 'lostpointercapture' && ev.target !== khung) return;
      if (keo.khoa) vuaKeo = Date.now();
      troVe();
    };
    const bamLoa = ev => { if (ev.target.closest('.loa')) huyDoc(); };
    khung.addEventListener('click', bamLoa, true);
    khung.addEventListener('pointerdown', xuong, { passive: true });
    khung.addEventListener('lostpointercapture', huy);
    window.addEventListener('pointermove', chay, { passive: true });
    window.addEventListener('pointerup', len);
    window.addEventListener('pointercancel', huy);
    boCam = () => {
      datLai();
      khung.removeEventListener('click', bamLoa, true);
      khung.removeEventListener('pointerdown', xuong);
      khung.removeEventListener('lostpointercapture', huy);
      window.removeEventListener('pointermove', chay);
      window.removeEventListener('pointerup', len);
      window.removeEventListener('pointercancel', huy);
    };
  }

  function hetLat() {
    c.nhuong?.(false);
    don();
    dung();
    const p = P();
    if (!p) return;
    ghiOn(p);
    const chua = p.ds.filter((_, k) => !p.tl[k]), nho = p.ds.length - chua.length;
    p.pha = 'het';
    p.chua = chua;
    if (!chua.length && p.ds.length) c.vui();
    const tb = chua.length ? `Hết lượt: đã nhớ ${nho} trên ${p.ds.length} từ` : `Hết lượt: đã nhớ hết ${nho} từ`;
    bang('Thẻ từ',
      `<h2>${chua.length ? `Đã nhớ ${nho} trên ${p.ds.length} từ` : `Đã nhớ hết ${nho} từ`}</h2>
      <div class="thekq"><div class="d"><b>${nho}</b><span>Đã nhớ</span></div><div class="s"><b>${chua.length}</b><span>Chưa nhớ</span></div></div>
      ${chua.length ? `<h3>Từ chưa nhớ (${chua.length})</h3><ul class="dstu">${dsTuHtml(chua)}</ul>` : '<p>Đã nhớ hết toàn bộ thẻ trong lượt này.</p>'}
      <p class="an" id="thebao" role="status" aria-live="polite" aria-atomic="true">${e(tb)}</p>`,
      {
        lui: 'the-tu',
        chan: `<div class="chan hai">${chua.length ? `<button class="nut" data-a="thelai">Học lại ${chua.length} từ chưa nhớ</button>` : ''}<button class="nut${chua.length ? ' p' : ''}" data-a="thechon">Chọn bộ khác</button></div>`
      });
  }

  /* ---------- kiểm tra ---------- */
  function nhieu(x, n = 3) {
    const ra = [], p = posChinh(x.pos);
    const trungMem = (a, b) => chuan(a.en) == chuan(b.en) || chuan(a.vi) == chuan(b.vi) || tach(a.vi).some(t => tach(b.vi).includes(t));
    const trungCung = (a, b) => chuan(a.en) == chuan(b.en) || chuan(a.vi) == chuan(b.vi);
    const lay = (ds, trung) => {
      for (const y of tron(ds)) {
        if (ra.length >= n) return;
        if (!trung(x, y) && !ra.some(z => trung(z, y))) ra.push(y);
      }
    };
    const tu = c.TU(), bai = tu[x.b - 1];
    const cungBai = bai ? day(bai.w.length).filter(i => i != x.i).map(i => w(x.b, i)) : [];
    const tatCa = tu.flatMap(t => day(t.w.length).map(i => w(t.id, i)));
    lay(cungBai.filter(y => posChinh(y.pos) == p), trungMem);
    if (ra.length < n) lay(tatCa.filter(y => posChinh(y.pos) == p), trungMem);
    if (ra.length < n) lay(cungBai, trungMem);
    if (ra.length < n) lay(tatCa, trungMem);
    if (ra.length < n) lay(tatCa, trungCung);
    return ra;
  }

  function batKt(ds, o, daGhi) {
    c.nhuong?.(false);
    don();
    if (!ds.length) return ve();
    const dau = Math.floor(Math.random() * 3);
    const dangs = tron(ds.map((_, k) => ['nghia', 'nghe', 'go'][(k + dau) % 3]));
    const cau = ds.map(([b, i], k) => {
      const x = w(b, i), loai = dangs[k];
      return { b, i, loai, o: loai == 'go' ? [] : tron([x, ...nhieu(x, 3)]) };
    });
    c.dat({ loai: 'the', pha: 'kt', ds, cau, n: 0, kq: null, chon: -1, go: '', tl: Array(ds.length), daGhi, mat: o.mat, doc: o.doc, xao: o.xao });
    veKt();
  }

  function veKt() {
    c.nhuong?.(false);
    don();
    const p = P();
    if (!p || p.pha != 'kt') return;
    const q = p.cau[p.n];
    if (!q) return hetKt();
    const x = w(q.b, q.i), g = giong(), xong = p.kq != null, dg = p.kq === true;
    const pc = Math.round(p.n / p.cau.length * 100), dai = x.en.length > 13 ? ' dai' : '';
    let than = '', tb = '';

    if (q.loai == 'nghia') {
      tb = xong ? (dg ? `Đúng. ${x.en}: ${x.vi}` : `Chưa đúng. Đáp án: ${x.vi}`) : `Câu ${p.n + 1} trên ${p.cau.length}: chọn nghĩa của ${x.en}`;
      than = `<p class="thetag">Chọn nghĩa đúng</p>
        <div class="tudau"><div><p class="tu${dai}" lang="en">${e(x.en)}</p><p class="loai"><span class="ipa">/${e(g ? x.uk : x.us)}/</span> ${e(loaiVi(x.pos))}</p></div>${loaT(x.b, x.i, g, 'Nghe ' + x.en)}</div>
        <div class="lc thelc">${q.o.map((y, k) => `<button data-a="thetl" data-i="${k}"${xong ? ' disabled' : ''} class="${xong ? (chuan(y.en) == chuan(x.en) ? 'd' : p.chon == k ? 's' : '') : ''}"><span class="k">${k + 1}</span><span>${e(y.vi)}</span></button>`).join('')}</div>`;
    } else if (q.loai == 'nghe') {
      tb = xong ? (dg ? `Đúng. ${x.en}: ${x.vi}` : `Chưa đúng. Đáp án: ${x.en}`) : `Câu ${p.n + 1} trên ${p.cau.length}: nghe rồi chọn từ`;
      than = `<p class="thetag">Nghe rồi chọn từ</p>
        <button class="loa to theloa" data-a="thenghe" aria-label="Nghe từ">${ic('loa')}<span>Nghe từ</span></button>
        <div class="lc thelc">${q.o.map((y, k) => `<button data-a="thetl" data-i="${k}"${xong || !q.daNghe ? ' disabled' : ''} class="${xong ? (chuan(y.en) == chuan(x.en) ? 'd' : p.chon == k ? 's' : '') : ''}"><span class="k">${k + 1}</span><span lang="en">${e(y.en)}</span></button>`).join('')}</div>`;
    } else {
      tb = xong ? (dg ? `Đúng. ${x.en}: ${x.vi}` : `Chưa đúng. Đáp án: ${x.en}`) : `Câu ${p.n + 1} trên ${p.cau.length}: gõ từ tiếng Anh cho ${x.vi}`;
      than = `<p class="thetag">Gõ từ tiếng Anh</p>
        <p class="loai">${e(loaiVi(x.pos))}</p>
        <p class="nghia">${e(x.vi)}</p>
        <label class="an" for="thego">Gõ từ tiếng Anh</label>
        <input class="nhap" id="thego" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" lang="en" placeholder="Gõ từ tiếng Anh..." value="${e(p.go)}"${xong ? ' disabled' : ''}>`;
    }

    const chan = xong
      ? `<div class="chan ${dg ? 'd' : 's'}">
          <b class="kq">${ic(dg ? 'dungr' : 'sair')}${dg ? 'Đúng rồi' : 'Chưa đúng'}</b>
          <div class="thekqd">${loaT(x.b, x.i, g, 'Nghe ' + x.en)}<p><b lang="en">${e(x.en)}</b> <span class="ipa">/${e(g ? x.uk : x.us)}/</span><small>${e(x.vi)}</small></p></div>
          <button class="nut" data-a="thetiep">Tiếp</button>
        </div>`
      : q.loai == 'go'
        ? `<div class="chan hai"><button class="nut p" data-a="thebo">Chưa nhớ</button><button class="nut" data-a="thetra">Kiểm tra</button></div>`
        : '';

    bang(`Kiểm tra<small>Câu ${p.n + 1} trên ${p.cau.length}</small>`,
      `${than}<p class="an" id="thebao" role="status" aria-live="polite" aria-atomic="true">${e(tb)}</p>`,
      { lam: 1, lui: 'the-tu', phai: `<div class="tien" role="img" aria-label="Xong ${pc} phần trăm"><i style="width:${pc}%"></i></div>`, chan });

    if (!xong) {
      if (q.loai == 'go') $('#thego')?.focus({ preventScroll: true });
      else $('.than')?.focus({ preventScroll: true });
      if (q.loai == 'nghe') ngheKt(p,q);
      else if (q.loai == 'nghia' && p.doc) docTu(x);
    } else {
      $('.chan [data-a=thetiep]')?.focus({ preventScroll: true });
    }
  }

  async function ngheKt(p,q) {
    const m=q.maNghe=(q.maNghe||0)+1;
    const ok=await Promise.race([docTu(w(q.b,q.i)),new Promise(r=>setTimeout(r,6000))]);// mạng quá chậm hay máy không phát được thì vẫn mở đáp án, không để kẹt
    if(P()!==p||p.cau[p.n]!==q||p.kq!=null||q.maNghe!==m)return;
    if(!ok&&!q.daNghe)bao('Chưa phát được tiếng. Bấm Nghe từ để nghe lại.');
    q.daNghe=true;
      document.querySelectorAll('[data-a=thetl]').forEach(n=>n.disabled=false);
  }

  function chonKt(idx) {
    const p = P();
    if (!p || p.pha != 'kt' || p.kq != null) return;
    const q = p.cau[p.n];
    if (!q || !q.o[idx] || q.loai == 'nghe' && !q.daNghe) return;
    const x = w(q.b, q.i);
    p.chon = idx;
    p.kq = chuan(q.o[idx].en) == chuan(x.en);
    p.tl[p.n] = p.kq;
    veKt();
  }

  function nopGo() {
    const p = P();
    if (!p || p.pha != 'kt' || p.kq != null) return;
    const q = p.cau[p.n];
    if (!q || q.loai != 'go') return;
    const inp = $('#thego'), raw = inp ? inp.value : '';
    if (!chuan(raw)) {
      bao('Hãy gõ từ tiếng Anh');
      inp?.focus({ preventScroll: true });
      return;
    }
    const x = w(q.b, q.i);
    p.go = raw;
    p.kq = chuan(raw) == chuan(x.en);
    p.tl[p.n] = p.kq;
    veKt();
  }

  function boGo() {
    const p = P();
    if (!p || p.pha != 'kt' || p.kq != null) return;
    const q = p.cau[p.n];
    if (!q || q.loai != 'go') return;
    p.go = $('#thego')?.value || '';
    p.kq = false;
    p.tl[p.n] = false;
    veKt();
  }

  function tiepKt() {
    const p = P();
    if (!p || p.pha != 'kt' || p.kq == null) return;
    dung();
    p.n++;
    p.kq = null;
    p.chon = -1;
    p.go = '';
    veKt();
  }

  function hetKt() {
    don();
    dung();
    const p = P();
    if (!p) return;
    ghiOn(p);
    const sai = p.ds.filter((_, k) => !p.tl[k]), dg = p.ds.length - sai.length;
    const pc = p.ds.length ? Math.round(dg / p.ds.length * 100) : 0;
    p.pha = 'het';
    p.chua = sai;
    if (!sai.length && p.ds.length) c.vui();
    const tb = `Kết quả kiểm tra: đúng ${dg} trên ${p.ds.length} câu, ${pc} phần trăm`;
    bang('Kiểm tra thẻ từ',
      `<h2>${sai.length ? `Đúng ${dg} trên ${p.ds.length} câu` : `Đúng hết ${dg} câu`}</h2>
      <div class="thekq"><div class="d"><b>${dg}/${p.ds.length}</b><span>Điểm số</span></div><div><b>${pc}%</b><span>Chính xác</span></div></div>
      ${sai.length ? `<h3>Từ làm sai (${sai.length})</h3><ul class="dstu">${dsTuHtml(sai)}</ul>` : '<p>Không có từ nào sai trong lượt này.</p>'}
      <p class="an" id="thebao" role="status" aria-live="polite" aria-atomic="true">${e(tb)}</p>`,
      {
        lui: 'the-tu',
        chan: `<div class="chan hai"><button class="nut" data-a="thelai">${sai.length ? `Học lại ${sai.length} từ bằng thẻ` : 'Học lại bằng thẻ'}</button><button class="nut p" data-a="thechon">Chọn bộ khác</button></div>`
      });
  }

  /* ---------- phím tắt ---------- */
  function phim(ev) {
    const p = P();
    if (!p || ev.ctrlKey || ev.metaKey || ev.altKey) return false;
    const t = ev.target;
    const nutKhac = t?.closest?.('button, a, summary, select');
    const oNhap = !!t?.matches?.('input, textarea');

    if (p.pha == 'lat') {
      if (oNhap) return false;
      if (ev.key == ' ') {
        if (nutKhac) return false;
        ev.preventDefault();
        lat();
        return true;
      }
      if (ev.key == 'Enter' && t?.dataset?.a == 'thelat') {
        ev.preventDefault();
        lat();
        return true;
      }
      if (ev.key == 'ArrowLeft') { ev.preventDefault(); traLat(false); return true; }
      if (ev.key == 'ArrowRight') { ev.preventDefault(); traLat(true); return true; }
      return false;
    }

    if (p.pha == 'kt') {
      const q = p.cau[p.n];
      if (!q) return false;
      if (p.kq == null) {
        if (q.loai == 'go') {
          if (ev.key == 'Enter' && oNhap) { ev.preventDefault(); nopGo(); return true; }
          return false;
        }
        if (!oNhap && ['1', '2', '3', '4'].includes(ev.key)) {
          const idx = +ev.key - 1;
          if (idx < q.o.length) { ev.preventDefault(); chonKt(idx); return true; }
        }
        return false;
      }
      if (ev.key == 'Enter') {
        if (nutKhac && nutKhac.dataset?.a != 'thetiep') return false;
        ev.preventDefault();
        tiepKt();
        return true;
      }
    }
    return false;
  }

  // đang học dở thì địa chỉ trang vẫn là #the-tu nên nút quay lại phải tự vẽ lại trang chọn
  document.addEventListener('click', ev => {
    if (P() && ev.target.closest('.bdau a[href="#the-tu"]')) { ev.preventDefault(); ve(); }
  });
  // khóa máy hay tắt trang giữa lượt thì vẫn giữ những từ đã trả lời
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    const p=P();
    ghiOn(p);
    if (p?.pha == 'lat') {
      p.chot=Math.max(p.chot||0,p.n+(p.tl[p.n]!=null?1:0));
      const lui=$('.thelui');
      if(lui)lui.disabled=p.n<=p.chot;
    }
  });
  document.addEventListener('change', ev => {
    if (ev.target.id == 'thecd' && c.TU()[+ev.target.value - 1]) {
      cd().cd = +ev.target.value;
      K.luu();
      veChon();
      $('#thecd')?.focus({ preventScroll: true });
    }
  });

  return {
    ve,
    roi,
    phim,
    HD: {
      thenguon: n => doi(o => { if (NGUON[n.dataset.k]) o.nguon = n.dataset.k; }),
      thekieu: n => doi(o => { o.kieu = n.dataset.k == 'kt' ? 'kt' : 'lat'; }),
      themat: n => doi(o => { o.mat = n.dataset.k == 'vi' ? 'vi' : 'en'; }),
      thexao: () => doi(o => { o.xao = o.xao ? 0 : 1; }),
      thedoc: () => doi(o => { o.doc = o.doc ? 0 : 1; }),
      thebat: batDau,
      thelat: lat,
      thechua: () => traLat(false),
      thenho: () => traLat(true),
      thelui: luiLat,
      thetl: n => chonKt(+n.dataset.i),
      thenghe: () => { const p = P(), q = p?.cau?.[p.n]; if (q) ngheKt(p,q); },
      thetra: nopGo,
      thebo: boGo,
      thetiep: tiepKt,
      thelai: () => {
        const p = P();
        if (!p) return;
        const ds = p.chua?.length ? p.chua : p.ds;
        batLat(p.xao ? tron(ds) : [...ds], { mat: p.mat, doc: p.doc, xao: p.xao }, p.daGhi);
      },
      thechon: ve
    }
  };
}
