// meo.js: hai bé mèo của Quỳnh, vẽ bằng SVG. xam = Phộng (mèo xám, tròn, lười), cam = Mai (mèo vàng trắng, thon, hay dỗi).
export const TAM = ['vui', 'mung', 'hoc', 'cho', 'buon', 'gian', 'doi', 'ngu', 'an', 'yeu'];
export const DO_MEO = [
  { id: 'no', ten: 'Nơ hồng', gia: 40, ta: 'chiếc nơ xinh cài cạnh tai' },
  { id: 'hoa', ten: 'Hoa mai vàng', gia: 50, ta: 'bông hoa mai năm cánh cài tai' },
  { id: 'mu', ten: 'Nón lá nhỏ', gia: 80, ta: 'chiếc nón lá xinh cho chuyến tàu' },
  { id: 'kinh', ten: 'Kính râm biển', gia: 100, ta: 'kính mát sành điệu ngắm biển' },
  { id: 'khan', ten: 'Khăn quàng tím', gia: 120, ta: 'khăn len tím ấm áp điểm sao vàng' },
  { id: 'vuong', ten: 'Vương miện nhỏ', gia: 180, ta: 'vương miện vàng cho bé mèo ngoan nhất' }
];

const MAN = '#34163f'; // viền mận
const r = n => { const s = (Math.round(n * 10) / 10).toString(); return s; };
const p2 = (x, y) => r(x) + ' ' + r(y);
// đổi mọi cặp toạ độ trong một path tuyệt đối (M C Q L Z)
const ax = (d, f) => d.replace(/(-?[\d.]+)[ ,](-?[\d.]+)/g, (_, x, y) => p2(...f(+x, +y)));
const lat = d => ax(d, (x, y) => [-x, y]);
const doiX = (d, m) => ax(d, (x, y) => [2 * m - x, y]);
// nửa phải -> path đối xứng qua x = m. a = [x0,y0, [c1x,c1y,c2x,c2y,x,y]...]
function sym(m, x0, y0, ...s) {
  let d = `M${p2(x0, y0)}`; const P = [[x0, y0]];
  for (const q of s) { d += `C${p2(q[0], q[1])} ${p2(q[2], q[3])} ${p2(q[4], q[5])}`; P.push([q[4], q[5]]); }
  for (let i = s.length - 1; i >= 0; i--) { const q = s[i], t = P[i]; d += `C${p2(2 * m - q[2], q[3])} ${p2(2 * m - q[0], q[1])} ${p2(2 * m - t[0], t[1])}`; }
  return d + 'Z';
}
// nét thon hai đầu, bụng dày w
function net(x0, y0, cx, cy, x1, y1, w) {
  const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * w, ny = Math.cos(a) * w;
  return `M${p2(x0, y0)}Q${p2(cx + nx, cy + ny)} ${p2(x1, y1)}Q${p2(cx - nx, cy - ny)} ${p2(x0, y0)}Z`;
}
// chi / đuôi: quét một bề rộng thay đổi dọc theo xương sống Catmull-Rom
function ong(P, W) {
  const n = P.length - 1, at = (A, i) => A[Math.max(0, Math.min(n, i))];
  const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  const dv = (a, b, c, d, t) => .5 * ((c - a) + 2 * (2 * a - 5 * b + 4 * c - d) * t + 3 * (3 * b - a - 3 * c + d) * t * t);
  const E = [[2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1]], ...P, [2 * P[n][0] - P[n - 1][0], 2 * P[n][1] - P[n - 1][1]]];
  const diem = u => {
    const k = Math.min(n - 1, Math.max(0, Math.floor(u * n))), t = u * n - k, q = [E[k], E[k + 1], E[k + 2], E[k + 3]];
    const x = cr(q[0][0], q[1][0], q[2][0], q[3][0], t), y = cr(q[0][1], q[1][1], q[2][1], q[3][1], t);
    let tx = dv(q[0][0], q[1][0], q[2][0], q[3][0], t), ty = dv(q[0][1], q[1][1], q[2][1], q[3][1], t); const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
    const w = Math.max(1, cr(at(W, k - 1), W[k], W[k + 1], at(W, k + 2), t)) / 2;
    return { x, y, tx, ty, w, den: (o, s = 0) => [x + ty * w * o + tx * s, y - tx * w * o + ty * s] };
  };
  // đường trơn qua các điểm
  const tron = A => { let d = ''; for (let i = 0; i < A.length - 1; i++) { const a = A[i - 1] || A[i], b = A[i], c = A[i + 1], e = A[i + 2] || c; d += `C${p2(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6)} ${p2(c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6)} ${p2(c[0], c[1])}`; } return d; };
  const canh = (o, a, b, m) => Array.from({ length: m + 1 }, (_, i) => diem(a + (b - a) * i / m).den(o));
  const khuc = (a, b, rang = 0, m) => {
    m = m || Math.max(2, Math.round(n * 2 * (b - a) + .4)); const A = canh(1, a, b, m), B = canh(-1, b, a, m), e = diem(b), s = diem(a);
    let d = 'M' + p2(...A[0]) + tron(A);
    d += b >= 1 ? `A${r(e.w)} ${r(e.w)} 0 0 1 ${p2(...B[0])}` : `Q${p2(...e.den(0, e.w * .7))} ${p2(...B[0])}`;
    d += tron(B);
    if (rang) d += long([-1, -.45, .2, 1].map(o => s.den(o)), rang);
    else d += a <= 0 ? `A${r(s.w)} ${r(s.w)} 0 0 1 ${p2(...A[0])}` : `Q${p2(...s.den(0, s.w * .7))} ${p2(...A[0])}`;
    return d + 'Z';
  };
  const mep = (o, k) => Array.from({ length: k + 1 }, (_, i) => diem(i / k * .97).den(o));
  const ngonDuoi = s => { const e = diem(.97), w = Math.max(5, e.w); return `Q${p2(...e.den(s * .75, w * 1.3))} ${p2(...e.den(-s * .15, w * 2.1))}Q${p2(...e.den(-s * .85, w * 1.1))} `; };
  // đuôi xù: lông dựng hai bên
  const xu = (k, h = 8) => 'M' + p2(...diem(0).den(.8)) + long(mep(.8, k), h) + ngonDuoi(1) + p2(...diem(.97).den(-.8)) + long(mep(-.8, k), -h, 1) + 'Z';
  // đuôi bông: phồng, trơn, vài chùm lông tơi gần chóp. s = phía có lông
  const bong = (k, h, s = 1) => 'M' + p2(...diem(0).den(s)) + tron(canh(s, 0, .52, n + 1)) + long(Array.from({ length: k + 1 }, (_, i) => diem(.52 + .45 * i / k).den(s)), h * s) + ngonDuoi(s) + p2(...diem(.97).den(-s)) + tron(canh(-s, .97, 0, n + 2)) + `A${r(diem(0).w)} ${r(diem(0).w)} 0 0 ${s > 0 ? 1 : 0} ${p2(...diem(0).den(s))}Z`;
  return { d: khuc(0, 1), diem, khuc, xu, bong };
}

// path tuyệt đối -> tương đối, bỏ số 0 thừa: nhẹ hơn chừng một phần tư
function gon(d) {
  let x = 0, y = 0, X = 0, Y = 0, o = '', cu = '';
  const so = a => { let t = ''; a.forEach((n, i) => { let v = (Math.round(n * 10) / 10 + 0).toString().replace(/^(-?)0\./, '$1.'); if (v === '-0') v = '0'; t += (i && v[0] !== '-' ? ' ' : '') + v; }); return t; };
  for (const [, k, a] of d.matchAll(/([MCQLAZ])([^MCQLAZ]*)/g)) {
    const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number);
    if (k === 'Z') { o += 'z'; x = X; y = Y; cu = ''; continue; }
    const b = k === 'A' ? 7 : k === 'C' ? 6 : k === 'Q' ? 4 : 2;
    for (let i = 0; i < n.length; i += b) {
      const q = n.slice(i, i + b);
      let u, kk = k.toLowerCase(), nx = q[b - 2], ny = q[b - 1];
      if (k === 'M') { u = so(q); kk = 'M'; X = nx; Y = ny; } else {
        const e = k === 'A' ? [...q.slice(0, 5), nx - x, ny - y] : q.map((v, j) => v - (j % 2 ? y : x));
        u = so(e); nx = x + Math.round((nx - x) * 10) / 10; ny = y + Math.round((ny - y) * 10) / 10;
      }
      o += (kk === cu && kk !== 'M' ? (u[0] === '-' ? '' : ' ') : kk) + u; cu = kk; x = nx; y = ny;
    }
  }
  return o;
}
// mép lông: chùm lông cong đi dọc các điểm A, chìa sang bên trái hướng đi một đoạn h
function long(A, h, nguoc) {
  const S = [];
  for (let i = 0; i < A.length - 1; i++) {
    const [a, b] = [A[i], A[i + 1]], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, k = h * (i % 2 ? .72 : 1), nx = dy / l * k, ny = -dx / l * k;
    S.push([a, [a[0] + dx * .5 + nx * .75, a[1] + dy * .5 + ny * .75], [b[0] + dx * .12 + nx, b[1] + dy * .12 + ny], [b[0] - dx * .02 + nx * .35, b[1] - dy * .02 + ny * .35], b]);
  }
  const q = (c, d) => `Q${p2(...c)} ${p2(...d)}`;
  return nguoc ? S.reverse().map(k => q(k[3], k[2]) + q(k[1], k[0])).join('') : S.map(k => q(k[1], k[2]) + q(k[3], k[4])).join('');
}
const mang = (A, h) => 'M' + p2(...A[0]) + long([...A, A[0]], h) + 'Z';

// ---------- bút vẽ: hai lớp song song, hình chính và viền giấy dán ----------
class But {
  constructor(id, con) { this.k = id; this.con = con; this.x = con === 'xam'; this.m = ''; this.b = ''; this.f = ''; this.n = 0; }
  id() { return this.k + (this.n++).toString(36); }
  g(a, fn) { const s = `<g ${a}>`; this.m += s; this.b += s; fn(); this.m += '</g>'; this.b += '</g>'; }
  v(s) { this.m += s; }
  // hợp khối: viền trước, ruột sau, nên các mảnh liền nhau không có đường nối
  khoi(Q, w = 6.6) {
    const bo = (q, s) => q.cl ? `<g class="${q.cl}" style="transform-origin:${q.goc}">${s}</g>` : s;
    for (const q of Q) q.id = this.id();
    this.m += `<g fill="${MAN}" stroke="${MAN}" stroke-width="${w}">` + Q.map(q => bo(q, q.vd ? `<path d="${q.vd}" stroke="none" transform="translate(-.4 -.7)"/>` : `<path id="${q.id}" d="${q.d}"/>`)).join('') + '</g>';
    this.b += Q.map(q => bo(q, `<use href="#${q.id}"/>`)).join('');
    this.m += '<g transform="translate(-.4 -.7)">' + Q.map(q => bo(q, (q.vd ? `<path id="${q.id}" d="${q.d}" fill="${q.f}"/>` : `<use href="#${q.id}" fill="${q.f}"/>`) + (q.them || ''))).join('') + '</g>';
    return Q;
  }
  kep(id) { const c = this.id(); this.f += `<clipPath id="${c}"><use href="#${id}"/></clipPath>`; return c; }
  trong(k, s) { this.m += `<g clip-path="url(#${k})" transform="translate(-.4 -.7)">${s}</g>`; }
  cat(id, s) { const k = this.kep(id); this.trong(k, s); return k; }
  // bóng cắt mép phải dưới; thân Xám thêm ánh sáng mép trái trên
  khoiBong(id, dau) {
    const o = this.x ? .2 : .1;
    if (dau) return `<use href="#${id}" fill="none" stroke-width="13" stroke="${this.bd}" stroke-opacity="${this.x ? .16 : .1}" transform="translate(-5 -6)"/>`;
    return `<use href="#${id}" fill="none" stroke-width="12" stroke="${MAN}" stroke-opacity="${o}" transform="translate(-5.5 -5.5)"/>` + (this.x ? `<use href="#${id}" fill="none" stroke-width="7" stroke="#fff" stroke-opacity=".17" transform="translate(3.5 3.5)"/>` : '');
  }
  tt(x1, y1, x2, y2, ...s) { const i = this.id(); this.f += `<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}">${s.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`; return `url(#${i})`; }
  tron(...s) { const i = this.id(); this.f += `<radialGradient id="${i}">${s.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('')}</radialGradient>`; return `url(#${i})`; }
}

const TRANG = '#fff', BONG = '#ede3f4';
function mau(c) {
  c.than = c.x ? c.tt(0, 70, 0, 214, [0, '#8a90ae'], [.55, '#6d7291'], [1, '#575b78']) : c.tt(0, 100, 0, 214, [0, '#fff'], [.55, '#fffdfd'], [1, '#eadcea']);
  c.dau = c.x ? c.tt(0, -80, 0, 50, [0, '#7f85a4'], [.35, '#868ca9'], [1, '#676c8b']) : c.tt(0, 0, 0, 50, [0, '#fff'], [.4, '#fff'], [1, '#eee2ee']);
  c.tr = c.x ? c.tt(0, 110, 0, 214, [0, '#fff'], [.6, '#fdfaff'], [1, '#ddd0e8']) : c.than;
  if (!c.x) c.cam = c.tt(0, -60, 0, 0, [0, '#f0983f'], [1, '#fbb869']);
  c.camB = '#f4a44f';
  c.bd = c.tt(0, -14, 0, 16, [0, MAN, 0], [1, MAN, 1]);
  c.sang = c.x ? c.tron([0, '#fff', .3], [1, '#fff', 0]) : '';
  c.ma = c.tron([0, '#ff7f9f', .75], [.55, '#ff8fab', .45], [1, '#ff8fab', 0]);
}
const net1 = (s, m = MAN, w = 1, o = '') => `<path d="${s}" fill="${m}" stroke="${m}" stroke-width="${w}"${o}/>`;
const duong = (d, w = 2.6, m = MAN) => `<path d="${d}" fill="none" stroke="${m}" stroke-width="${w}"/>`;

// một chi. o: tat (điểm bắt đầu của tất trắng), mo (nét viền nhạt dần ở gốc chi), ngon, dem (đệm thịt)
function chi(c, P, W, o = {}) {
  const q = ong(P, W);
  const them = [];
  if (c.x && o.tat !== undefined) them.push(`<path d="${q.khuc(o.tat, 1, 5)}" fill="${c.tr}"/>`);
  if (o.dem) them.push(dem(q, o.dem));
  else if (o.ngon !== 0) { const e = q.diem(1), t = o.ngon || 1; them.push(net1([-.34, .34].map(u => { const s = e.den(u, e.w * .92), z = e.den(u * .92, e.w * .92 - 7.5 * t); return net(...s, ...e.den(u * 1.15, e.w * .5), ...z, 1); }).join(''), MAN, .9)); }
  const m = { d: q.d, f: o.f || c.than, them: them.join('') };
  if (o.mo) m.vd = ong(P, W.map((v, i) => v + 2 * [o.mo > 1 ? 2 : -1, o.mo > 1 ? 3.1 : 2.4, 3.1, 3.1][Math.min(3, i)])).d;
  if (o.cl) { m.cl = o.cl; m.goc = o.goc; }
  return m;
}
function dem(q, s = 1) {
  const e = q.diem(1), a = Math.atan2(e.ty, e.tx) * 180 / Math.PI + 90;
  return `<g transform="translate(${p2(e.x, e.y)}) rotate(${r(a)}) scale(${r(s * e.w / 12)})" fill="#ff9db5"><path d="M0 -1.5C3.4 -1.5 6 2.4 5.4 5C4.8 7.4 2 6.6 0 6.6C-2 6.6 -4.8 7.4 -5.4 5C-6 2.4 -3.4 -1.5 0 -1.5Z"/><ellipse cx="-6.8" cy="-2.6" rx="2" ry="2.7" transform="rotate(-25 -6.8 -2.6)"/><ellipse cx="-2.5" cy="-6.3" rx="2" ry="2.8"/><ellipse cx="2.5" cy="-6.3" rx="2" ry="2.8"/><ellipse cx="6.8" cy="-2.6" rx="2" ry="2.7" transform="rotate(25 6.8 -2.6)"/></g>`;
}
// đuôi
function duoi(c, P, W, o = {}) {
  const q = ong(P, W); let them = '';
  if (!c.x) { const n = o.vach || 4, s = o.tu || .42; them = `<g fill="${c.camB}">` + `<path d="${q.khuc(0, s, 0)}"/>`; for (let i = 0; i < n; i++) { const a = s + .06 + i * (1 - s - .02) / n; them += `<path d="${q.khuc(a, i == n - 1 ? 1 : a + (1 - s) / n * .5)}"/>`; } them += '</g>'; }
  else if (!o.xu) them = net1([[.3, .36], [.48, -.3], [.66, .25]].map(([u, k]) => net(...q.diem(u).den(k), ...q.diem(u + .06).den(k * 1.5), ...q.diem(u + .13).den(k * 1.3), 1.3)).join(''), MAN, .6, ' opacity=".45"');
  const hinh = q => o.xu ? q.xu(o.xu, o.cao) : c.x ? q.bong(o.k || 3, o.h || 2.6, o.s || 1) : q.d, d = hinh(q);
  if (o.xu && !c.x) { const n = 5; them = `<g fill="${c.camB}">`; for (let i = 0; i < n; i++) them += `<path d="${q.khuc(i / n + .02, i / n + .11)}" stroke="${c.camB}" stroke-width="3"/>`; them += '</g>'; }
  c.khoi([{ d, f: c.x ? c.than : (o.nen || '#fff8f3'), them, cl: o.cl || 'meo-duoi', goc: `${r(P[0][0])}px ${r(P[0][1])}px`, vd: o.mo ? hinh(ong(P, W.map((v, i) => v + 2 * Math.min(3.1, i * 3.2 - 1)))) : 0 }]);
}

// ---------- đầu ----------
const DAU = {
  xam: sym(0, 0, -47, [28, -49, 53, -40, 64, -17], [72, 0, 76, 16, 70, 30], [62, 49, 33, 55.5, 0, 55.5]),
  cam: sym(0, 0, -44, [18, -46, 39, -41, 49, -24], [56, -11, 58, 1, 56.5, 13], [57, 16, 59, 19, 61.5, 21.5], [58, 23.5, 55, 24.5, 52, 25], [44, 39, 24, 48, 0, 48])
};
// tai phải: [ngoài, trong]; tai trái lật lại
const TAI = {
  xam: {
    dung: ['M14 -38C21 -53 32 -67 45.5 -74.5C51.5 -78 57 -75.500 58.500 -69C62.500 -52 66 -32 65 -4Z', 'M27 -41C32 -52 39.500 -61 48 -66C53 -52 57 -36 57 -19C49 -30 39 -37 27 -41Z'],
    cup: ['M14 -40C34 -51 62 -46 82 -21C86 -16 83 -10 77 -11C69 -13 64 -8 60 4Z', 'M37 -38C53 -40 67 -32 77 -17.5C67 -20 60 -17 55 -11C52 -23 46 -32 37 -38Z'],
    bet: ['M10 -40C30 -54 58 -61 84 -55C91 -53 91 -47 87 -44C76 -37 67 -25 60 -6Z', 'M42 -36C54 -46 69 -51 82 -50C72 -43 63 -33 57 -18C53 -26 48 -31 42 -36Z']
  },
  cam: {
    dung: ['M12 -36C17 -55 29 -78 44 -91C51 -96.5 60 -94 60.500 -84C63 -62 61 -35 53 -6Z', 'M21 -37C25 -54 36 -73 49 -83.500C55 -66 56 -41 49.500 -18C42 -30 33 -36 21 -37Z'],
    cup: ['M10 -38C34 -54 66 -48 88 -20C92 -14 89 -7 82 -8C70 -10 60 -8 51 4Z', 'M30 -36C51 -41 70 -33 83 -14.5C69 -18 58 -17 50 -9C46 -21 39 -30 30 -36Z'],
    bet: ['M6 -39C32 -56 64 -66 94 -60C101 -58 101 -51 96 -48C80 -40 64 -27 51 -6Z', 'M34 -34C51 -47 72 -55 92 -55C78 -46 63 -34 50 -16C46 -24 41 -30 34 -34Z']
  }
};
const NOI_TAI = { xam: ['#a98a9f', '#e6b3c2'], cam: ['#f391a6', '#ffc9d2'] };

function dau(c, h) {
  const X = c.x, W = X ? 66 : 56, H = 50, [dx, dy] = h.nhin || [0, 0], F = (x, y) => [Math.abs(x) < W ? x + dx * (1 - (x / W) ** 2) : x, Math.abs(y) < H ? y + dy * (1 - (y / H) ** 2) : y];
  const K = x => Math.max(.5, Math.min(1.12, 1 - 1.5 * dx * x / (W * W)));
  const ex = X ? 27 : 24.5, ey = X ? 0 : 1, rx = X ? 13.5 : 14, ry = X ? 14.5 : 15.5;
  if (h.b) bongCam(c, h.b);
  c.g(`transform="translate(${p2(h.x, h.y)}) rotate(${h.xoay || 0}) scale(${h.to || 1})"`, () => c.g(`class="meo-dau"`, () => {
    // ria mép ở sau đầu
    const [mx, my] = F(0, 21), rd = h.ria ?? 1, ria = [[1, -5, 28, -7], [1, 1, 30, 3], [1, 7, 26, 13]].map(([, y, l, yy]) => [1, -1].map(s => net(mx + s * 26, my + y, mx + s * (44 + l * .3), my + y + yy * .2 - 2, mx + s * (58 + l * rd), my + y + (yy + 2) * rd, 1)).join('')).join('');
    if (!h.koRia) c.v(net1(ria, MAN, .7, ' opacity=".75"'));
    // tai + đầu
    const kt = h.tai || 'dung', [tl, tr] = Array.isArray(kt) ? kt : [kt, kt], tx = dx * .16;
    const lech = h.lech || [0, 0], xo = (d, s, g) => ax(d, (x, y) => { const a = g * Math.PI / 180, ox = 38, oy = -28, X = x - ox, Y = y - oy; return [s * (ox + X * Math.cos(a) - Y * Math.sin(a)) + tx, oy + X * Math.sin(a) + Y * Math.cos(a) + dy * .1]; });
    const T = TAI[c.con], gt = c.tt(0, X ? -72 : -86, 0, -20, [0, NOI_TAI[c.con][1]], [1, NOI_TAI[c.con][0]]);
    const tai = (m, s, g) => {
      const [n, t] = T[m]; let th = `<path d="${xo(t, s, g)}" fill="${gt}"/>`;
      if (m === 'dung') th += net1([[36, -36, 38, -48, 43, X ? -58 : -66, 2.6], [42, -30, 45, -42, 47, X ? -52 : -58, 2.6], [30, -38, 32, -46, 35, X ? -52 : -54, 2.2]].map(a => xo(net(...a), s, g)).join(''), X ? '#e9dfec' : '#fff', .6, ' opacity=".85"');
      return { d: xo(n, s, g), f: X ? c.dau : c.cam, them: th, cl: m === 'dung' ? (s > 0 ? 'meo-tai' : 'meo-tai meo-tre') : '', goc: `${s * 38}px -28px` };
    };
    const ph = h.phong || 0, dD = ph ? ax(DAU[c.con], (x, y) => { const k = Math.exp(-(((y - 20) / 22) ** 2)); return [x * (1 + ph * k), y]; }) : DAU[c.con];
    const Q = c.khoi([tai(tl, -1, lech[0]), tai(tr, 1, lech[1]), { d: dD, f: X ? c.dau : c.cam }]), D = Q[2].id;
    // hoa văn mặt
    let s = '';
    if (X) {
      const w = c.tt(0, -30, 0, 53, [0, '#fff'], [.65, '#fff'], [1, BONG]);
      s += `<path d="${ax('M0 -37C2 -27 3 -16 6 -7C8 0 13 4 19 8C26 13 31 20 31 28' + long([[31, 28], [42, 35], [54, 37], [69, 33]], 3) + 'L80 34L80 62L-80 62L-80 34L-69 33' + long([[-69, 33], [-54, 37], [-42, 35], [-31, 28]], 3) + 'C-31 20 -26 13 -19 8C-13 4 -9 0 -7 -7C-4 -16 -3 -27 0 -37Z', F)}" fill="${w}"/>`;
    } else {
      s += `<path d="${ax('M-80 5L-56 5' + long([[-56, 5], [-50, -5], [-42, -13], [-32, -19], [-21, -20], [-12, -17]], -3.5) + 'C-10 -26 -5 -34 -1 -40C2 -33 4 -25 6 -15' + long([[6, -15], [12, -15], [22, -19], [33, -18], [43, -12], [50, -4], [56, 5]], -3.5) + 'L80 5L80 60L-80 60Z', F)}" fill="${c.dau}"/>`;
      s += net1([[-20, -44, -20, -36, -23, -29, 3], [-9, -46, -9, -40, -11, -33, 3], [8, -46, 8, -39, 10, -31, 3], [19, -44, 20, -36, 23, -29, 3], [47, -14, 42, -13, 39, -15, 2], [-48, -13, -43, -13, -40, -15, 2]].map(a => ax(net(...a), F)).join(''), '#dd7f31', .8, ' opacity=".75"');
    }
    if (X) s += `<ellipse cx="-20" cy="-30" rx="34" ry="14" fill="${c.sang}"/>`;
    s += c.khoiBong(D, 1);
    c.cat(D, s);
    const vm = () => mat(c, h, F, K, ex, ey, rx, ry); if (h.mat === 'tuoi') vm();
    // má hồng
    const mh = h.ma ?? 1; if (mh) c.v([-1, 1].map(s => { const [x, y] = F(s * (X ? 45 : 40), 18); return `<ellipse cx="${r(x)}" cy="${r(y)}" rx="${r(12 * K(s * 42) * (mh > 1 ? 1.25 : 1))}" ry="${mh > 1 ? 10 : 7.5}" fill="${c.ma}"${mh < 1 ? ` opacity="${mh}"` : ''}/>`; }).join(''));
    if (h.mat !== 'tuoi') vm();
    // vệt nâu cạnh mũi của Cam
    if (!X) { const [x, y] = F(13, 18); c.v(`<path d="M${p2(x - 3, y - 2)}C${p2(x - 1, y - 5)} ${p2(x + 4, y - 4)} ${p2(x + 4.5, y - .5)}C${p2(x + 5, y + 2.5)} ${p2(x + .5, y + 1)} ${p2(x - 1, y + 2.5)}C${p2(x - 3, y + 3)} ${p2(x - 4, y)} ${p2(x - 3, y - 2)}Z" fill="#c98348" opacity=".8"/>`); }
    // ria trước mặt, chỉ trong đầu
    if (!h.koRia) c.cat(D, net1(ria, X ? '#fff' : MAN, .2, ` opacity="${X ? .8 : .35}"`));
    muiMieng(c, h, F);
    if (h.kinh) kinh(c, h, F, K, ex, ey);
    if (c.do) phuKien(c, h, F, K, ex, ey);
    if (h.them) c.v(h.them(F));
  }));
}

function phuKien(c, h, F, K, ex, ey) {
  const d = c.do, X = c.x;
  if (d === 'no') {
    const [x, y] = F(X ? 34 : 29, X ? -39 : -38);
    c.v(`<g transform="translate(${p2(x, y)}) rotate(18)" stroke="${MAN}" stroke-width="2.6"><path d="M-2 0C-14 -13 -24 -7 -21 4C-18 14 -7 9 -2 3Z" fill="#ff73a5"/><path d="M2 0C14 -13 24 -7 21 4C18 14 7 9 2 3Z" fill="#ff73a5"/><circle cx="0" cy="1" r="5.5" fill="#ffd166"/></g>`);
  } else if (d === 'hoa') {
    const [x, y] = F(X ? -35 : -30, X ? -38 : -37);
    const canh = [0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-10" rx="6.2" ry="8.5" transform="rotate(${a})" fill="#ffd447" stroke="${MAN}" stroke-width="2.2"/>`).join('');
    c.v(`<g transform="translate(${p2(x, y)}) rotate(-12)">${canh}<circle cx="0" cy="0" r="5.2" fill="#e87a1a" stroke="${MAN}" stroke-width="2"/></g>`);
  } else if (d === 'mu') {
    const [x, y] = F(0, X ? -46 : -44);
    c.v(`<g transform="translate(${p2(x, y)})"><path d="M-48 4L0 -30L48 4Q0 14 -48 4Z" fill="#f5dc93" stroke="${MAN}" stroke-width="3.4"/><path d="M-32 -7Q0 2 32 -7M-17 -18Q0 -11 17 -18" fill="none" stroke="#c89b44" stroke-width="2"/><path d="M-11 -22Q0 -18 11 -22" fill="none" stroke="#d6377a" stroke-width="3.2"/></g>`);
  } else if (d === 'kinh' && !h.kinh) {
    const a = F(-ex, ey), b = F(ex, ey), ka = K(-ex), kb = K(ex);
    const rx = 18, ry = 13;
    c.v(`<g stroke="${MAN}" stroke-width="3.2"><path d="M${p2(a[0] + rx * ka, a[1] - 2)}Q${p2((a[0] + b[0]) / 2, a[1] - 7)} ${p2(b[0] - rx * kb, b[1] - 2)}" fill="none" stroke-width="3.6"/><rect x="${r(a[0] - rx * ka)}" y="${r(a[1] - ry)}" width="${r(rx * 2 * ka)}" height="${r(ry * 2)}" rx="7" fill="#2a1240"/><rect x="${r(b[0] - rx * kb)}" y="${r(b[1] - ry)}" width="${r(rx * 2 * kb)}" height="${r(ry * 2)}" rx="7" fill="#2a1240"/><path d="M${p2(a[0] - 10 * ka, a[1] - 6)}L${p2(a[0] - 2 * ka, a[1] - 9)}M${p2(b[0] - 10 * kb, b[1] - 6)}L${p2(b[0] - 2 * kb, b[1] - 9)}" stroke="#ffd447" stroke-width="2.4"/></g>`);
  } else if (d === 'khan') {
    const [x, y] = F(0, X ? 50 : 44), w = X ? 46 : 38;
    c.v(`<g transform="translate(${p2(x, y)})" stroke="${MAN}" stroke-width="2.8"><path d="M${r(-w)} -5Q0 11 ${r(w)} -5L${r(w - 4)} 10Q0 23 ${r(-w + 4)} 10Z" fill="#7d3cb5"/><path d="M12 6L24 31L8 34L2 10Z" fill="#9b54d6"/><path d="${SAO}" transform="translate(0 7) scale(.62)" fill="#f3b72f" stroke-width="2"/></g>`);
  } else if (d === 'vuong') {
    const [x, y] = F(0, X ? -46 : -44);
    c.v(`<g transform="translate(${p2(x, y)})" stroke="${MAN}" stroke-width="2.8"><path d="M-22 3L-26 -20L-9 -8L0 -26L9 -8L26 -20L22 3Q0 9 -22 3Z" fill="#f3b72f"/><circle cx="0" cy="-6" r="4.2" fill="#d6377a" stroke-width="1.8"/><circle cx="-13" cy="-2" r="2.6" fill="#fff" stroke="none"/><circle cx="13" cy="-2" r="2.6" fill="#fff" stroke="none"/></g>`);
  }
}

function mat(c, h, F, K, ex, ey, rx, ry) {
  const X = c.x, kieu = h.mat || 'mo', [px, py] = h.nguoi || [0, 0];
  const mt = X ? c.tt(0, -14, 0, 15, [0, '#7f9a1f'], [.5, '#bccb35'], [1, '#f0f07a']) : c.tt(0, -15, 0, 16, [0, '#6f5a22'], [.5, '#a88a35'], [1, '#e3c56c']);
  const mi = X ? '#7b81a0' : '#fff';
  let s = '';
  for (const t of [-1, 1]) {
    const [x, y] = F(t * ex, ey), k = K(t * ex); let e = '';
    if (kieu === 'cuoi') e = duong('M-12 4C-8 -8 8 -8 12 4', 4.2) + (X ? '' : net1(net(12 * t, 4, 15 * t, 3, 17 * t, 0, 1.6)));
    else if (kieu === 'nham') e = duong('M-12 -1C-7 8 7 8 12 -1', 4.2) + (X ? '' : net1(net(11 * t, 1, 15 * t, 2, 17 * t, 1, 1.8)));
    else if (kieu === 'chat') e = duong(t < 0 ? 'M-10 -8L8 1L-10 9' : 'M10 -8L-8 1L10 9', 4.4);
    else {
      const g = h.tron || 1, a = rx * g, b = ry * g, dt = h.dt || .64;
      e = `<ellipse cy="-1" rx="${r(a + 2.4)}" ry="${r(b + 2.4)}" fill="${MAN}"/><ellipse rx="${r(a)}" ry="${r(b)}" fill="${mt}"/><ellipse cx="${px}" cy="${py}" rx="${r(a * dt)}" ry="${r(b * (dt + .06))}" fill="#22102b"/>`;
      e += `<ellipse cx="${r(px - a * .3)}" cy="${r(py - b * .36)}" rx="${r(a * .32)}" ry="${r(b * .31)}" fill="#fff"/><circle cx="${r(px + a * .34)}" cy="${r(py + b * .38)}" r="${r(a * .15)}" fill="#fff"/>`;
      if (kieu === 'tuoi') { const A = a + 4, u = b * .62; e += `<path d="M${p2(-A, u)}Q0 ${r(u - 9)} ${p2(A, u)}A${r(A)} ${r(b + 4)} 0 0 1 ${p2(-A, u)}Z" fill="${mi}"/>` + net1(net(-A + 2, u - .6, 0, u - 9, A - 2, u - .6, 1.5), MAN, 1.4); }
      if (h.uot) e += `<path d="M${p2(-a * .82, b * .5)}C${p2(-a * .4, b * .95)} ${p2(a * .4, b * .95)} ${p2(a * .82, b * .5)}C${p2(a * .5, b * 1.12)} ${p2(-a * .5, b * 1.12)} ${p2(-a * .82, b * .5)}Z" fill="#fff" opacity=".85"/>`;
      const L = { lim: [-.42, -.3], gian: [.02, -.62], buon: [-.7, -.18], do: [-.12, -.3] }[kieu];
      if (L) {
        const A = a + 3.6, B = b + 3.6, q = f => A * Math.sqrt(1 - f * f), yi = L[0] * B, yo = L[1] * B, xi = -t * q(L[0]), xo = t * q(L[1]);
        const l = t > 0 ? [xi, yi, xo, yo] : [xo, yo, xi, yi], cong = kieu === 'gian' ? 1 : -2.5;
        e += `<path d="M${p2(l[0], l[1] - 1)}A${r(A)} ${r(B)} 0 0 1 ${p2(l[2], l[3] - 1)}Q${p2(0, (yi + yo) / 2 + cong - 1)} ${p2(l[0], l[1] - 1)}Z" fill="${mi}"/>` + net1(net(l[0], l[1], 0, (yi + yo) / 2 + cong, l[2], l[3], 2.2), MAN, 2.2);
      } else if (!h.kinh && X) e += net1(net(-t * (a - 2), -b * .8, t * 4, -b * 1.44, t * (a + 1.8), -b * .5, 1.8), MAN, 1.4);
      else if (!h.kinh) e += net1(net(-t * (a - 3), -b * .82, t * 4, -b * 1.42, t * (a + 1.4), -b * .52, 1.6) + net(t * (a - 1), -b * .66, t * (a + 2), -b * .68, t * (a + 4.5), -b * .84, 2), MAN, 1.2);
    }
    s += `<g transform="translate(${p2(x, y)}) scale(${r(k * 100) / 100} 1)"><g class="${kieu === 'cuoi' || kieu === 'nham' || kieu === 'chat' ? '' : 'meo-chop'}">${e}</g></g>`;
    // lông mày
    if (h.may) { const [m0, m1] = h.may, [bx, by] = F(t * ex, ey - ry - 9); s += net1(net(bx - t * 9 * k, by + m0, bx, by + (m0 + m1) / 2 - 2, bx + t * 9 * k, by + m1, 2.6), X ? '#3f2350' : '#7a4a2a', 1.4); }
  }
  c.v(s);
}

function muiMieng(c, h, F) {
  const [x, y] = F(0, 15), k = h.mieng || 'cuoi', D = '#7d1f45';
  let s = '';
  const M = {
    cuoi: () => duong('M-10.500 8C-9.500 13.500 -2 13.500 0 7C2 13.500 9.500 13.500 10.500 8', 2.7),
    xiu: () => duong('M0 4L0 8', 2.4) + duong('M-9.500 14.500C-8 9.500 -4 8 0 8C4 8 8 9.500 9.500 14.500', 2.8),
    ho: () => `<path d="M-10.500 8.500C-8 12 -2.500 11.500 0 7.500C2.500 11.500 8 12 10.500 8.500C11.500 20 6 26 0 26C-6 26 -11.500 20 -10.500 8.500Z" fill="${D}" stroke="${MAN}" stroke-width="2.700"/><path d="M-6.800 20.500C-4 16.500 4 16.500 6.800 20.500C4.800 23.800 2.600 24.700 0 24.700C-2.600 24.700 -4.800 23.800 -6.800 20.500Z" fill="#ff8fa8"/>`,
    gao: () => `<path d="M-13 13C-9 6.500 9 6.500 13 13C15.500 21 12 28 0 28C-12 28 -15.500 21 -13 13Z" fill="${D}" stroke="${MAN}" stroke-width="2.800"/><path d="M-10 10.500L-7.300 17L-4.500 9.200ZM10 10.500L7.300 17L4.500 9.200Z" fill="#fff"/><path d="M-7.500 23.500C-4 19 4 19 7.500 23.500C5 26.300 2.500 26.700 0 26.700C-2.500 26.700 -5 26.300 -7.500 23.500Z" fill="#ff8fa8"/>`,
    gian: () => duong('M-10 15.500C-7 9.500 7 9.500 10 15.500', 3) + `<path d="M3.600 11.800L6.300 17L8 13Z" fill="#fff" stroke="${MAN}" stroke-width="1.200"/>`,
    o: () => `<ellipse cy="12" rx="4.200" ry="4.800" fill="${D}" stroke="${MAN}" stroke-width="2.500"/>`,
    cuoiNhech: () => duong('M-9.500 9.500C-8 12.500 -2 12 0 7.500C2.500 14 10.500 13.500 13 5.500', 2.700) + net1(net(11, 4.500, 13.500, 4.500, 15.500, 6, 1.200)),
    he: () => `<path d="M-6 11.500C-3 12.500 -1 11 0 9C1 11 3 12.500 6 11.500C6.500 17.500 3.500 20 0 20C-3.500 20 -6.500 17.500 -6 11.500Z" fill="${D}" stroke="${MAN}" stroke-width="2.200"/><path d="M-3.500 17.500C-2 15.500 2 15.500 3.500 17.500C2 19.300 -2 19.300 -3.500 17.500Z" fill="#ff8fa8"/>` + duong('M-12 7.500C-10.500 13.500 -2 13.500 0 7C2 13.500 10.500 13.500 12 7.500', 2.700),
    liem: () => `<path d="M3 11C5 18 11.500 18 11 10Z" fill="#ff8fa8" stroke="${MAN}" stroke-width="2.200"/>` + duong('M-10.500 8C-9.500 13.500 -2 13.500 0 7C2 13.500 9.500 13.500 10.500 8', 2.700),
    nhai: () => duong('M-7 10C-4.500 7.500 -2 11.500 0 9C2 11.500 4.500 7.500 7 10', 2.600),
    be: () => duong('M-6 9C-5 12.500 -1 12.500 0 8.500C1 12.500 5 12.500 6 9', 2.5),
    ko: () => ''
  };
  s += (M[k] || M.cuoi)();
  s += `<path d="M-6.500 -2.500C-4 -5 4 -5 6.500 -2.500C7.600 -.6 4 4 0 5C-4 4 -7.600 -.6 -6.500 -2.500Z" fill="${c.x ? '#f58ba6' : '#f49aa9'}" stroke="${MAN}" stroke-width="1.700"/><ellipse cx="-2" cy="-2" rx="2.300" ry="1.100" fill="#fff" opacity=".75"/>`;
  c.v(`<g transform="translate(${p2(x, y)})">${s.replace(/(\.\d)00/g, '$1')}</g>`);
}

function kinh(c, h, F, K, ex, ey) {
  const a = F(-ex, ey), b = F(ex, ey), R = 21, ka = K(-ex), kb = K(ex);
  const O = `<ellipse cx="${r(a[0])}" cy="${r(a[1])}" rx="${r(R * ka)}" ry="${R}"/><ellipse cx="${r(b[0])}" cy="${r(b[1])}" rx="${r(R * kb)}" ry="${R}"/><path d="M${p2(a[0] + R * ka, a[1] - 3)}Q${p2((a[0] + b[0]) / 2, a[1] - 9)} ${p2(b[0] - R * kb, b[1] - 3)}"/>`;
  c.v(`<g fill="none" stroke="${MAN}" stroke-width="6">${O}</g><g fill="none" stroke="#f3b72f" stroke-width="2.800">${O}</g>` + [a, b].map(q => duong(`M${p2(q[0] - 14, q[1] - 5)}Q${p2(q[0] - 12, q[1] - 12)} ${p2(q[0] - 5, q[1] - 14.5)}`, 2.4, '#fff')).join(''));
}

// ---------- đồ vật ----------
const TIM = 'M0 24C-10 15 -27 5 -27 -10C-27 -20 -20 -26 -12.500 -26C-6 -26 -2 -22 0 -17C2 -22 6 -26 12.500 -26C20 -26 27 -20 27 -10C27 5 10 15 0 24Z'.replace(/(\.\d)00/g, '$1');
const SAO = 'M0 -10C1.500 -3 3 -1.500 10 0C3 1.500 1.500 3 0 10C-1.500 3 -3 1.500 -10 0C-3 -1.500 -1.500 -3 0 -10Z'.replace(/(\.\d)00/g, '$1');
const sao = (x, y, s, cl = '', m = '#f3b72f') => `<g transform="translate(${p2(x, y)}) scale(${s})"><path class="meo-sao ${cl}" d="${SAO}" fill="${m}" stroke="${MAN}" stroke-width="1.6"/></g>`;
const bongDat = (c, x, y, a, b = 7) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c.tron([0, '#2a1240', .36], [.6, '#2a1240', .2], [1, '#2a1240', 0])}"/>`;

// thân + hoa văn + bóng đổ của đầu
function than(c, d, o = {}) {
  const [q] = c.khoi([{ d, f: c.than }, ...(o.kem || [])]);
  return c.cat(q.id, (o.van || '') + c.khoiBong(q.id));
}
const bongCam = (c, [k, x, y, a, b]) => c.trong(k, `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${MAN}" opacity="${c.x ? .2 : .12}"/>`);
const vaCam = (d) => `<path d="${d}" fill="#f4a44f"/>`;
const YEM = 'M66 90L174 90L163 141Q161 151 153 157Q155 160 158 162Q150 163 144 165Q145 169 147 172Q138 172 133 176Q129 187 120 195Q111 187 107 176Q102 172 93 172Q95 169 96 165Q90 163 82 162Q85 160 87 157Q79 151 77 141Z';
const yem = (c, k, t = '') => c.trong(k, `<path d="${YEM}"${t} fill="${c.tr}"/>`);

// ---------- các dáng ----------
const THAN_X = sym(120, 120, 114, [146, 114, 162, 126, 170, 144], [182, 164, 192, 186, 186, 200], [180, 212, 160, 213, 120, 213]);
const THAN_C = sym(120, 120, 120, [137, 120, 147, 132, 151, 148], [158, 168, 167, 188, 162, 201], [158, 212, 144, 213, 120, 213]);
const goc = (x, y) => `${x}px ${y}px`;

function ngoiXam(c, o = {}) {
  const k = than(c, THAN_X, { kem: [chi(c, [[90, 200], [66, 206]], [20, 21], { tat: .1 }), chi(c, [[150, 200], [174, 206]], [20, 21], { tat: .1 })] });
  c.v(net1(net(57, 178, 78, 164, 85, 194, 2.4) + net(183, 178, 162, 164, 155, 194, 2.4)));
  if (!o.koT) c.khoi([chi(c, [[92, 152], [97, 180], [98, 202]], [24, 23, 26], { tat: .48, mo: 1 })]);
  if (!o.koP) c.khoi([chi(c, [[148, 152], [143, 180], [142, 202]], [24, 23, 26], { tat: .86, mo: 1 })]);
  if (!o.koYem) yem(c, k); return k;
}
const VA_C = () => vaCam('M174 142L160 144' + long([[160, 144], [153, 153], [152, 164], [158, 172], [167, 178]], -4) + 'L184 176Z') + vaCam('M66 168L77 170' + long([[77, 170], [85, 178], [86, 188], [79, 196]], 4) + 'L66 200Z');
function ngoiCam(c, o = {}) {
  const k = than(c, THAN_C, { van: VA_C(), kem: [chi(c, [[96, 203], [79, 207]], [16, 17]), chi(c, [[144, 203], [161, 207]], [16, 17])] });
  c.v(net1(net(78, 184, 94, 172, 97, 199, 2.4) + net(162, 184, 146, 172, 143, 199, 2.4)));
  if (!o.koT) c.khoi([chi(c, [[108, 146], [110, 178], [109.5, 203]], [16, 16, 20], { mo: 1 })]);
  if (!o.koP) c.khoi([chi(c, [[132, 146], [130, 178], [130.5, 203]], [16, 16, 20], { mo: 1 })]);
  return k;
}
const le = (x, y) => `<g transform="translate(${x} ${y})"><path class="meo-le" d="M0 -10C4 -4 6 -1 6 2.500C6 6 3.500 8 0 8C-3.500 8 -6 6 -6 2.500C-6 -1 -4 -4 0 -10Z" fill="#a9dcff" stroke="${MAN}" stroke-width="2.200"/></g>`;
const timNho = (x, y, s, cl = '') => `<g transform="translate(${p2(x, y)}) scale(${s})"><path class="meo-bay ${cl}" d="${TIM}" fill="#ff6fa3" stroke="${MAN}" stroke-width="7"/></g>`;
const giay = (x, y, a, m) => `<path d="M-6 0C-3 -5 3 5 6 0" transform="translate(${x} ${y}) rotate(${a})" fill="none" stroke="${m}" stroke-width="4"/>`;
const hoi = (x, y, s, cl = '') => `<g transform="translate(${p2(x, y)}) scale(${s} ${Math.abs(s)})"><path class="meo-hoi ${cl}" d="M-14 14C-11 7 -7 3 -2 1C-6 -7 3 -14 9 -10C13 -17 25 -13 22 -4C28 0 22 10 14 7C11 12 4 11 2 8C-4 8 -9 10 -14 14Z" fill="#f7f0fd" stroke="${MAN}" stroke-width="3.200"/></g>`;
const gan = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="meo-gan" d="M-3 -10C-3 -5 -5 -3 -10 -3M3 -10C3 -5 5 -3 10 -3M-3 10C-3 5 -5 3 -10 3M3 10C3 5 5 3 10 3" fill="none" stroke="#e0245e" stroke-width="4"/></g>`;
const zz = (x, y, s, cl = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path class="meo-z ${cl}" d="M-7 -8L7 -8L-7 8L7 8" fill="none" stroke="#9a6fd0" stroke-width="5"/></g>`;

// sách: mở nằm trên sàn, thấy trang giấy
function sachNam(c, x, y) {
  c.g(`transform="translate(${x} ${y})"`, () => {
    c.khoi([{ d: 'M0 -8C-16 -19 -42 -19 -58 -13L-66 17C-44 10 -16 11 0 21C16 11 44 10 66 17L58 -13C42 -19 16 -19 0 -8Z', f: '#d6377a' }]);
    c.v(`<path d="M0 -10C-15 -20 -38 -20 -53 -15L-60 11C-40 6 -15 7 0 16C15 7 40 6 60 11L53 -15C38 -20 15 -20 0 -10Z" fill="#fffaf2" stroke="${MAN}" stroke-width="2"/>` + net1(net(0, -10, 2, 3, 0, 15, 1.2)) + `<path d="M-44 -9C-32 -11 -20 -10 -10 -5M-46 -1C-34 -3 -21 -2 -11 3M44 -9C32 -11 20 -10 10 -5M46 -1C38 -2.500 30 -2.500 22 -1" fill="none" stroke="#b9a3c9" stroke-width="2.600"/>`);
  });
}
// sách cầm dựng, thấy bìa hồng sao vàng
function sachDung(c, x, y) {
  c.g(`transform="translate(${x} ${y})"`, () => {
    c.khoi([{ d: 'M0 -20C-14 -28 -32 -28 -44 -24L-42 24C-30 20 -13 20 0 28C13 20 30 20 42 24L44 -24C32 -28 14 -28 0 -20Z', f: '#fff6ea' }]);
    c.v(`<path d="M0 -15C-14 -23 -32 -23 -44 -19L-42 24C-30 20 -13 20 0 28C13 20 30 20 42 24L44 -19C32 -23 14 -23 0 -15Z" fill="${c.tt(0, -20, 0, 28, [0, '#ea5595'], [1, '#c22c6b'])}" stroke="${MAN}" stroke-width="2.200"/>` + net1(net(0, -15, 3, 6, 0, 28, 2)) + `<path d="${SAO}" transform="translate(21 -1) scale(1.150)" fill="#f3b72f"/><path d="M-32 -8C-26 -9 -18 -8 -12 -5M-31 1C-26 0 -20 1 -15 3" fill="none" stroke="#ffc3da" stroke-width="3"/>`);
  });
}
// cá khô
function ca(c, x, y, a, s = 1, can = 0) {
  c.g(`transform="translate(${x} ${y}) rotate(${a}) scale(${s})"`, () => {
    const d = can ? 'M-27 -13C-22 -8 -27 -4 -22 0C-27 4 -21 8 -26 13C-8 20 18 15 31 4C37 8 43 14 50 15C46 6 46 -6 50 -15C43 -14 37 -8 31 -4C18 -15 -8 -20 -27 -13Z' : 'M-48 1C-40 -15 -14 -20 6 -15C18 -12 26 -8 32 -4C38 -8 44 -14 51 -15C47 -6 47 6 51 15C44 14 38 8 32 4C24 11 8 17 -10 16C-28 15 -42 10 -48 1Z';
    const [q] = c.khoi([{ d, f: c.tt(0, -18, 0, 18, [0, '#f7cf86'], [.6, '#e3a552'], [1, '#c27f3a']) }]);
    c.v(`<path d="M-12 -9C-7 -4 -7 4 -12 9M1 -9C6 -4 6 4 1 9M14 -7C18 -3 18 3 14 7M39 -5L44 -8M39 0L45 0M39 5L44 8" fill="none" stroke="#a5642a" stroke-width="2.400"/>` + (can ? '' : `<path d="M-37 -5L-31 1M-31 -5L-37 1" stroke="${MAN}" stroke-width="2.600"/>`));
  });
}
const vunCa = (A) => `<g fill="#e3a552" stroke="${MAN}" stroke-width="1.400">${A.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.300"/>`).join('')}</g>`;
function tim(c, x, y, a, s) {
  c.g(`transform="translate(${x} ${y}) rotate(${a}) scale(${s})"`, () => c.g('class="meo-dap2"', () => {
    const [q] = c.khoi([{ d: TIM, f: c.tt(0, -26, 0, 24, [0, '#ff8fb8'], [.5, '#ec4d8b'], [1, '#c92c6c']) }], 6.6 / s);
    c.v('<path d="M-20 -11C-20 -17 -16 -20 -11 -20.500" fill="none" stroke="#fff" stroke-width="4.500" opacity=".85"/>');
  }));
}

// đầu nhìn từ phía sau, mặt ngoái qua vai trái (Cam thì lật lại)
function dauSau(c, x, y, xoay, to, b) {
  const X = c.x; bongCam(c, b);
  c.g(`transform="translate(${p2(x, y)}) rotate(${xoay}) scale(${X ? to : -to} ${to})"`, () => c.g('class="meo-dau"', () => {
    const T = X ? ['M-52 -16C-57 -36 -54 -56 -45 -69C-41 -74.500 -35 -74 -31 -69C-20 -58 -12 -48 -8 -38Z', 'M8 -38C18 -52 31 -65 45 -72C51 -75 56 -72 57 -66C61 -48 63 -30 60 -6Z'] : ['M-47 -12C-57 -36 -57 -62 -50 -83C-47 -91 -39 -92 -34 -85C-21 -69 -12 -52 -8 -34Z', 'M6 -34C13 -54 26 -74 41 -88C47 -93.500 55 -91 56 -83C59 -60 58 -34 50 -6Z'];
    const D = X ? 'M0 -46C26 -48 50 -40 60 -18C68 0 68 22 60 36C48 52 22 55 -4 54C-24 54 -40 50 -52 42C-60 42 -70 38 -72 29C-74 22 -70 16 -65 12C-67 0 -64 -12 -58 -22C-46 -40 -24 -45 0 -46Z' : 'M0 -44C22 -46 42 -39 51 -21C58 -6 58 16 50 29C40 44 20 48 -2 48C-20 48 -34 46 -44 39C-52 39 -61 35 -62 27C-63 20 -60 14 -55 11C-57 0 -55 -12 -50 -21C-39 -38 -20 -43 0 -44Z';
    const w = X ? '#fff' : c.cam, [, , q] = c.khoi([{ d: T[0], f: X ? c.dau : c.cam, cl: 'meo-tai', goc: '-24px -34px' }, { d: T[1], f: X ? c.dau : c.cam, them: net1(X ? net(20, -42, 36, -50, 48, -62, 1.6) : net(12, -40, 28, -56, 43, -82, 1.6), MAN, .4, ' opacity=".35"'), cl: 'meo-tai meo-tre', goc: '30px -28px' }, { d: D, f: X ? c.dau : '#fff' }]);
    let s = X ? `<path d="M-80 4L-62 8C-56 12 -48 18 -45 28${long([[-45, 28], [-38, 36], [-28, 40], [-20, 48], [-14, 58]], 3)}L-80 62Z" fill="#fff"/>`
      : `<path d="M-46 -60L-52 -30C-51 -20 -46 -16 -40 -14${long([[-40, -14], [-28, -17], [-18, -12], [-10, 0], [-6, 14], [4, 26], [18, 32], [34, 32], [60, 26]], -4)}L80 -60Z" fill="${c.cam}"/>` + net1(net(4, -44, 8, -20, 6, 8, 3) + net(-10, -42, -10, -28, -15, -16, 3) + net(20, -40, 27, -18, 24, 10, 3) + net(36, -30, 42, -12, 38, 8, 3), '#dd7f31', .8, ' opacity=".7"');
    c.cat(q.id, s + c.khoiBong(q.id, 1));
    // mắt liếc
    const mt = X ? c.tt(0, -14, 0, 15, [0, '#7f9a1f'], [.5, '#bccb35'], [1, '#f0f07a']) : c.tt(0, -15, 0, 16, [0, '#6f5a22'], [.5, '#a88a35'], [1, '#e3c56c']);
    const ex = X ? -40 : -33;
    c.v(`<ellipse cx="${ex + 2}" cy="20" rx="11" ry="7" fill="${c.ma}"/><g transform="translate(${ex} 0)"><g class="meo-chop"><ellipse cy="-1" rx="11.500" ry="15" fill="${MAN}"/><ellipse rx="9.300" ry="13" fill="${mt}"/><ellipse cx="3" cy="2" rx="5.600" ry="8.500" fill="#22102b"/><circle cx="1.500" cy="-1.500" r="2.600" fill="#fff"/><path d="M-13 -3C-13 -18 13 -20 13.500 1Z" fill="${X ? '#7b81a0' : '#fff'}"/>${net1(net(-13, -4, 1, -3.500, 14.500, 2, 2.400), MAN, 2.400)}</g></g>` + net1(net(ex - 11, -20, ex, -20, ex + 13, -13, 2.8), X ? '#3f2350' : '#7a4a2a', 1.4));
    // mũi ở mép, miệng dỗi
    const [mx, my] = X ? [-68, 16] : [-58, 14];
    c.v(`<path d="M${mx - 3} ${my - 3}C${mx + 1} ${my - 5} ${mx + 7} ${my - 4} ${mx + 8} ${my - 1}C${mx + 7} ${my + 4} ${mx + 2} ${my + 5} ${mx - 2} ${my + 4}C${mx - 6} ${my + 3} ${mx - 6} ${my - 1} ${mx - 3} ${my - 3}Z" fill="#f58ba6" stroke="${MAN}" stroke-width="1.700"/>` + duong(`M${mx + 2} ${my + 7}C${mx + 4} ${my + 10} ${mx + 10} ${my + 8} ${mx + 14} ${my + 14}`, 2.8));
    if (!X) c.v(`<path d="M${mx + 15} ${my + 1}C${mx + 18} ${my - 2} ${mx + 22} ${my} ${mx + 20} ${my + 3}C${mx + 18} ${my + 5} ${mx + 14} ${my + 4} ${mx + 15} ${my + 1}Z" fill="#c98348" opacity=".8"/>`);
    c.v(net1(net(mx + 20, my + 6, mx + 6, my + 7, mx - 12, my + 13, 1) + net(mx + 20, my + 10, mx + 8, my + 14, mx - 7, my + 22, 1), MAN, .5, ' opacity=".7"'));
  }));
}

const DANG = {
  vui(c) {
    if (c.x) {
      c.v(bongDat(c, 122, 214, 88));
      duoi(c, [[160, 199], [188, 200], [208, 184], [213, 158], [208, 133], [213, 112]], [16, 24, 30, 32, 27, 16], { s: -1 });
      const k = ngoiXam(c); c.v(sao(30, 70, .8) + sao(22, 96, .45, 'meo-tre')); dau(c, { x: 120, y: 95, xoay: -4, mieng: 'he', nhin: [0, -2], b: [k, 120, 124, 64, 34] });
    } else {
      c.v(bongDat(c, 122, 214, 70));
      duoi(c, [[152, 201], [180, 201], [197, 182], [197, 156], [201, 132], [220, 120]], [12, 13, 14, 14, 13, 10]);
      const k = ngoiCam(c); dau(c, { x: 120, y: 99, to: .92, xoay: 3, mat: 'tuoi', mieng: 'cuoiNhech', nhin: [0, -4], may: [-1, -4], ma: 1.2, b: [k, 120, 130, 48, 24] });
      c.v(sao(46, 62, .85) + sao(30, 88, .5, 'meo-tre'));
    }
  },
  mung(c) {
    c.v(bongDat(c, 120, 231, 50, 5));
    c.g('class="meo-nhun"', () => {
      if (c.x) {
        duoi(c, [[146, 178], [174, 193], [200, 188], [213, 168], [213, 148]], [16, 23, 28, 26, 14], { s: -1 });
        c.khoi([chi(c, [[88, 148], [56, 138], [34, 112]], [24, 24, 28], { tat: .45, dem: 1 }), chi(c, [[152, 148], [184, 138], [206, 112]], [24, 24, 28], { tat: .74, dem: 1 }), chi(c, [[98, 186], [82, 206], [62, 213]], [30, 25, 24], { tat: .42 }), chi(c, [[142, 186], [158, 206], [178, 213]], [30, 25, 24], { tat: .42 })]);
        const k = than(c, sym(120, 120, 110, [150, 110, 164, 134, 170, 158], [176, 186, 154, 206, 120, 206]));
        yem(c, k, ' transform="translate(0 -13)"');
        c.trong(k, `<path d="${mang([[100, 196], [107, 191], [120, 189], [133, 191], [140, 196], [133, 202], [120, 204], [107, 202]], 2)}" fill="${c.tr}"/>`);
        dau(c, { x: 120, y: 95, xoay: -5, mat: 'cuoi', mieng: 'ho', nhin: [0, -3], ma: 1.2, ria: .3, b: [k, 120, 122, 62, 36] });
      } else {
        duoi(c, [[106, 190], [78, 200], [54, 188], [50, 164], [30, 152]], [12, 13, 14, 13, 9]);
        c.khoi([chi(c, [[140, 152], [174, 136], [198, 106]], [18, 17, 22], { dem: 1 }), chi(c, [[110, 188], [98, 208], [78, 218]], [24, 18, 19]), chi(c, [[132, 186], [160, 194], [172, 214]], [24, 19, 19])]);
        const k = than(c, sym(120, 120, 120, [138, 120, 149, 136, 151, 156], [153, 184, 141, 200, 120, 200]), { van: vaCam('M160 150L149 152' + long([[149, 152], [140, 160], [141, 172], [150, 180]], -4) + 'L166 184Z') });
        c.khoi([chi(c, [[99, 137], [75, 160], [89, 181]], [17, 17, 21], { mo: 2 })]);
        dau(c, { x: 118, y: 99, to: .92, xoay: 6, mat: 'chat', mieng: 'ho', nhin: [0, -3], ma: 1.2, ria: .5, b: [k, 120, 130, 48, 24] });
      }
    });
    c.v(c.x ? giay(24, 66, 30, '#d6377a') + giay(214, 60, -50, '#8d5cc4') + sao(38, 40, .7) + sao(222, 84, .75, 'meo-tre') + sao(20, 92, .5)
      : giay(34, 70, 30, '#d6377a') + giay(212, 66, -50, '#8d5cc4') + sao(28, 104, .75) + sao(224, 88, .75, 'meo-tre') + sao(202, 38, .5));
  },
  hoc(c) {
    if (c.x) {
      c.v(bongDat(c, 126, 214, 104));
      duoi(c, [[186, 203], [211, 199], [223, 179], [219, 156], [204, 142]], [18, 25, 28, 25, 13], { s: -1 });
      const k = than(c, 'M60 202C28 200 38 152 92 138C136 126 188 136 207 166C222 190 218 211 200 211L150 211Z');
      c.v(net1(net(158, 204, 148, 172, 190, 164, 2.6) + net(196, 158, 204, 164, 208, 173, 1.4)));
      c.khoi([chi(c, [[192, 202], [168, 207]], [20, 20], { tat: .1, mo: 0 })]);
      yem(c, k, ' transform="translate(-16 -6)"');
      sachNam(c, 104, 192);
      c.khoi([chi(c, [[56, 156], [48, 178], [58, 193]], [22, 22, 24], { tat: .46, mo: 1 }), chi(c, [[150, 156], [160, 178], [150, 193]], [22, 22, 24], { tat: .84, mo: 1 })]);
      dau(c, { x: 104, y: 102, xoay: -3, nhin: [0, 6], nguoi: [0, 3.5], mieng: 'be', kinh: 1, b: [k, 104, 124, 68, 40] });
    } else {
      c.v(bongDat(c, 122, 214, 72));
      duoi(c, [[152, 201], [182, 203], [202, 188], [204, 164], [218, 146]], [12, 13, 14, 13, 9]);
      const k = ngoiCam(c, { koT: 1, koP: 1 }); bongCam(c, [k, 120, 130, 48, 28]); sachDung(c, 120, 182);
      c.khoi([chi(c, [[95, 134], [75, 165], [80, 189]], [17, 17, 20], { mo: 2 }), chi(c, [[145, 134], [165, 165], [160, 189]], [17, 17, 20], { mo: 2 })]);
      dau(c, { x: 120, y: 99, to: .92, xoay: 4, nhin: [0, 5], nguoi: [0, 4], mieng: 'xiu', kinh: 1, may: [-2, 1] });
    }
  },
  cho(c) {
    if (c.x) {
      c.v(bongDat(c, 116, 214, 92));
      duoi(c, [[80, 200], [52, 205], [29, 194], [20, 171], [26, 149]], [16, 24, 29, 27, 14]);
      const k = ngoiXam(c, { koP: 1 });
      c.khoi([chi(c, [[158, 166], [188, 170], [208, 142]], [24, 24, 28], { tat: .74, dem: 1, mo: 1, cl: 'meo-vay', goc: goc(160, 166) })]);
      dau(c, { x: 116, y: 96, xoay: 5, nhin: [0, -9], nguoi: [0, -2], tron: 1.12, dt: .78, mieng: 'be', b: [k, 118, 124, 62, 34] });
    } else {
      c.v(bongDat(c, 122, 214, 72));
      duoi(c, [[152, 201], [180, 207], [206, 200], [224, 182]], [12, 13, 14, 9]);
      const k = ngoiCam(c, { koT: 1 });
      c.khoi([chi(c, [[102, 154], [68, 166], [40, 142]], [17, 17, 22], { dem: 1, mo: 1, cl: 'meo-vay', goc: goc(102, 154) })]);
      dau(c, { x: 124, y: 99, to: .92, xoay: -7, nhin: [0, -9], nguoi: [0, -2], tron: 1.12, dt: .78, mieng: 'xiu', may: [-3, 1], b: [k, 122, 130, 48, 24] });
    }
  },
  buon(c) {
    if (c.x) {
      c.v(bongDat(c, 120, 214, 106));
      const k = than(c, 'M40 213C12 212 28 158 84 148C130 136 190 146 209 180C220 202 214 213 198 213Z');
      c.v(net1(net(164, 208, 146, 176, 190, 166, 2.6) + net(196, 170, 204, 176, 208, 186, 1.4)));
      duoi(c, [[206, 194], [184, 205], [158, 205], [134, 207]], [18, 24, 24, 14], { cl: 'meo-tinh', s: 1, mo: 1 });
      dau(c, { x: 92, y: 142, xoay: -7, tai: 'cup', nhin: [-13, 8], nguoi: [-2.5, 2.5], mat: 'buon', uot: 1, mieng: 'xiu', may: [-5, 3], dt: .72, b: [k, 90, 154, 66, 42] });
      c.khoi([chi(c, [[62, 194], [44, 205]], [20, 22], { tat: .1, mo: 1 }), chi(c, [[102, 198], [86, 207]], [20, 22], { tat: .4, mo: 1 })]);
      c.v(le(48, 172));
    } else {
      c.v(bongDat(c, 126, 214, 78));
      const k = than(c, 'M100 128C126 116 158 132 172 164C184 190 182 208 168 213L96 213C84 200 82 150 100 128Z', { van: vaCam('M130 118L128 128' + long([[128, 128], [136, 138], [148, 142], [156, 136]], -4) + 'L160 124Z') + vaCam('M186 160L166 160' + long([[166, 160], [156, 168], [158, 180], [168, 186]], -4) + 'L190 190Z') });
      c.v(net1(net(130, 206, 120, 174, 160, 170, 2.6)));
      c.khoi([chi(c, [[116, 148], [115, 180], [113, 203]], [18, 16, 19], { mo: 1 })]);
      c.khoi([chi(c, [[98, 148], [95, 180], [92, 204]], [18, 16, 20], { mo: 1 })]);
      duoi(c, [[174, 202], [148, 210], [120, 209], [94, 211], [70, 205]], [13, 15, 15, 14, 9], { cl: 'meo-tinh' });
      dau(c, { x: 104, y: 104, to: .92, xoay: -9, tai: 'cup', nhin: [-13, 7], nguoi: [-3, 2.5], mat: 'buon', uot: 1, mieng: 'xiu', may: [-5, 3], dt: .72, b: [k, 108, 134, 50, 26] });
      c.v(le(65, 132));
    }
  },
  gian(c) {
    if (c.x) {
      c.v(bongDat(c, 122, 214, 88));
      duoi(c, [[148, 194], [184, 200], [210, 180], [215, 148], [206, 118]], [16, 28, 36, 36, 24], { xu: 6, cl: 'meo-duoi meo-giat' });
      const k = ngoiXam(c, { koT: 1, koP: 1 });
      c.khoi([chi(c, [[158, 152], [159, 178], [128, 188], [88, 184]], [24, 24, 22, 22], { tat: .84, mo: 1 })]);
      c.khoi([chi(c, [[80, 152], [84, 174], [116, 176], [154, 163]], [24, 24, 22, 25], { tat: .72, mo: 1 })]);
      dau(c, { x: 120, y: 96, tai: 'bet', phong: .08, mat: 'gian', mieng: 'gian', may: [5, -5], ma: 1.6, dt: .5, nhin: [0, 3], b: [k, 120, 124, 64, 34] });
      c.v(hoi(25, 24, -.9) + hoi(215, 24, .9, 'meo-tre') + gan(158, 24, .95));
    } else {
      c.v(bongDat(c, 122, 214, 88));
      duoi(c, [[182, 148], [205, 140], [217, 118], [216, 92], [206, 70]], [10, 24, 30, 28, 18], { xu: 8, cl: 'meo-duoi meo-giat' });
      c.khoi([chi(c, [[164, 164], [162, 188], [152, 205]], [22, 16, 18]), chi(c, [[118, 160], [124, 186], [120, 205]], [18, 15, 18])]);
      const k = than(c, 'M90 132C100 118 126 110 156 113' + long([[156, 113], [165, 116], [174, 121], [186, 133], [194, 148]], 7) + 'C202 170 196 186 180 186C160 180 128 176 108 182C92 182 80 152 90 132Z', { van: vaCam('M138 104L140 116' + long([[140, 116], [146, 130], [158, 134], [168, 126]], -4) + 'L176 112Z') + vaCam('M200 140L184 146' + long([[184, 146], [176, 158], [182, 170], [194, 174]], -4) + 'L206 176Z') });
      c.khoi([chi(c, [[182, 168], [192, 188], [184, 205]], [28, 17, 19], { mo: 1 }), chi(c, [[108, 158], [108, 186], [102, 205]], [20, 16, 19], { mo: 1 })]);
      c.khoi([chi(c, [[98, 146], [58, 166], [38, 200]], [19, 18, 23], { mo: 2, cl: 'meo-dap', goc: goc(98, 146) })]);
      c.v(`<path d="M13 198L5 191M14 211L4 212M58 212L67 210" fill="none" stroke="#d6377a" stroke-width="3.600"/>`);
      dau(c, { x: 100, y: 102, to: .9, xoay: -5, tai: 'bet', phong: .08, mat: 'gian', mieng: 'gao', may: [5, -5], ma: 1.6, dt: .46, nhin: [-7, 2], nguoi: [-1, 0], b: [k, 106, 132, 50, 26] });
      c.v(gan(134, 28, .95) + hoi(34, 34, -.95));
    }
  },
  doi(c) {
    if (c.x) {
      c.v(bongDat(c, 128, 214, 96));
      c.khoi([chi(c, [[92, 202], [66, 207]], [22, 22], { tat: .05 })]);
      const k = than(c, sym(126, 126, 108, [162, 108, 184, 134, 194, 168], [202, 198, 182, 213, 126, 213]));
      c.v(net1(net(126, 158, 129, 166, 127, 176, 1.8) + net(80, 208, 72, 184, 94, 170, 2.6) + net(172, 208, 180, 184, 158, 170, 2.6)));
      duoi(c, [[124, 184], [150, 201], [182, 206], [209, 194], [224, 170]], [18, 26, 29, 27, 14], { cl: 'meo-duoi meo-giat', s: -1, mo: 1 });
      dauSau(c, 114, 92, -3, 1, [k, 118, 122, 62, 34]);
    } else {
      c.v(bongDat(c, 118, 214, 80));
      c.khoi([chi(c, [[150, 203], [172, 208]], [18, 18])]);
      const k = than(c, sym(118, 118, 116, [138, 116, 150, 134, 156, 156], [170, 186, 172, 213, 118, 213]), { van: vaCam('M104 128L106 146' + long([[106, 146], [114, 152], [124, 151], [130, 144]], -3) + 'L132 126Z') + vaCam('M176 150L150 154' + long([[150, 154], [138, 160], [132, 171], [137, 183], [150, 189]], -4) + 'L184 192Z') + vaCam('M104 188' + long([[104, 188], [106, 178], [116, 171], [128, 173], [134, 182], [130, 194]], 3) + 'L104 200Z') });
      c.v(net1(net(84, 208, 78, 188, 98, 178, 2.4) + net(152, 208, 158, 188, 138, 178, 2.4)));
      duoi(c, [[122, 182], [101, 201], [72, 208], [45, 198], [32, 174]], [17, 17, 16, 14, 9], { cl: 'meo-duoi meo-giat', mo: 1 });
      dauSau(c, 124, 97, 3, .93, [k, 122, 130, 50, 24]);
    }
    c.v(`<g transform="translate(${c.x ? 22 : 214} 128)"><path class="meo-hoi" d="M0 0C-8 0 -9 -8 -3 -9C-3 -15 7 -15 8 -9C14 -9 14 0 7 0Z" fill="#f4ecfb" stroke="${MAN}" stroke-width="2.800"/></g>`);
  },
  ngu(c) {
    if (c.x) {
      c.v(bongDat(c, 122, 214, 108));
      const k = than(c, 'M44 213C8 212 32 144 108 134C166 126 214 150 221 186C225 208 214 213 196 213Z');
      c.v(net1(net(152, 206, 138, 172, 188, 160, 2.6) + net(200, 164, 209, 172, 213, 184, 1.4)));
      duoi(c, [[214, 188], [192, 204], [164, 206], [136, 208]], [18, 26, 26, 14], { cl: 'meo-tinh', s: 1, mo: 1 });
      c.khoi([chi(c, [[102, 198], [78, 206]], [21, 22], { tat: .3, mo: 1 })]);
      dau(c, { x: 86, y: 148, xoay: -11, lech: [-8, 8], mat: 'nham', mieng: 'be', nhin: [-3, 7], b: [k, 92, 158, 64, 38] });
      c.khoi([chi(c, [[70, 200], [46, 205]], [20, 22], { tat: .1, mo: 1 })]);
      c.v(zz(168, 104, .8) + zz(188, 78, 1.1, 'meo-tre') + zz(214, 48, 1.45, 'meo-tre2'));
    } else {
      c.v(bongDat(c, 120, 212, 100));
      const k = than(c, 'M25 172C28 144 66 126 116 126C174 126 216 148 216 180C216 203 176 212 124 210C80 208 22 204 25 172Z', { van: vaCam('M70 110L72 136' + long([[72, 136], [84, 146], [98, 146], [108, 138], [110, 126]], -4) + 'L110 110Z') + vaCam('M10 150L30 152' + long([[30, 152], [44, 156], [52, 166], [54, 178], [50, 190]], 4) + 'L10 210Z') });
      dau(c, { x: 146, y: 152, to: .9, xoay: 10, lech: [-6, 6], mat: 'nham', mieng: 'xiu', nhin: [4, 6], b: [k, 148, 164, 54, 34] });
      duoi(c, [[38, 168], [48, 194], [84, 208], [124, 209], [158, 204], [182, 192]], [22, 22, 22, 20, 17, 11], { cl: 'meo-tinh', mo: 1 });
      c.v(zz(78, 106, .8) + zz(58, 80, 1.1, 'meo-tre') + zz(32, 50, 1.45, 'meo-tre2'));
    }
  },
  an(c) {
    if (c.x) {
      c.v(bongDat(c, 122, 214, 88));
      duoi(c, [[160, 199], [188, 200], [209, 184], [213, 160], [206, 140]], [16, 24, 30, 28, 15], { s: -1 });
      const k = ngoiXam(c, { koT: 1, koP: 1 });
      dau(c, { x: 120, y: 92, xoay: -2, mat: 'cuoi', mieng: 'ko', phong: .06, ma: 1.3, b: [k, 120, 122, 64, 34] });
      ca(c, 118, 137, -5, 1.14);
      c.khoi([chi(c, [[86, 184], [74, 166], [94, 149]], [24, 24, 25], { tat: .5, mo: 1 }), chi(c, [[154, 184], [166, 166], [146, 145]], [24, 24, 25], { tat: .84, mo: 1 })]);
      c.v(vunCa([[52, 166], [190, 158], [112, 176]]));
    } else {
      c.v(bongDat(c, 122, 214, 70));
      duoi(c, [[152, 201], [180, 201], [197, 182], [197, 156], [206, 130]], [12, 13, 14, 14, 9]);
      const k = ngoiCam(c, { koT: 1, koP: 1 }); bongCam(c, [k, 120, 130, 48, 26]);
      ca(c, 118, 176, 82, .92, 1);
      c.khoi([chi(c, [[94, 133], [76, 168], [104, 180]], [17, 17, 21], { mo: 2 }), chi(c, [[146, 133], [164, 170], [132, 188]], [17, 17, 21], { mo: 2 })]);
      dau(c, { x: 120, y: 95, to: .92, xoay: 5, mieng: 'liem', nhin: [0, 1], nguoi: [-1, 3], ma: 1.2, dt: .74 });
      c.v(vunCa([[58, 156], [66, 143], [178, 150]]) + timNho(44, 66, .28) + timNho(28, 92, .19, 'meo-tre'));
    }
  },
  yeu(c) {
    if (c.x) {
      c.v(bongDat(c, 122, 214, 88));
      duoi(c, [[160, 199], [188, 200], [209, 184], [213, 160], [206, 140]], [16, 24, 30, 28, 15], { s: -1 });
      const k = ngoiXam(c, { koT: 1, koP: 1, koYem: 1 }); bongCam(c, [k, 120, 122, 64, 34]);
      tim(c, 120, 179, -2, 1.16);
      c.khoi([chi(c, [[84, 134], [70, 174], [101, 194]], [24, 24, 25], { tat: .6, mo: 2 }), chi(c, [[156, 134], [170, 174], [139, 194]], [24, 24, 25], { tat: .84, mo: 2 })]);
      dau(c, { x: 120, y: 89, xoay: -7, mat: 'nham', mieng: 'cuoi', nhin: [0, 3], ma: 1.3 });
    } else {
      c.v(bongDat(c, 122, 214, 72));
      duoi(c, [[92, 203], [62, 208], [40, 192], [40, 168], [58, 156], [70, 168]], [12, 13, 14, 14, 13, 9]);
      const k = ngoiCam(c, { koT: 1, koP: 1 }); bongCam(c, [k, 120, 130, 48, 24]);
      tim(c, 120, 177, 4, 1.12);
      c.khoi([chi(c, [[95, 132], [75, 170], [104, 192]], [17, 17, 21], { mo: 2 }), chi(c, [[145, 132], [165, 170], [136, 192]], [17, 17, 21], { mo: 2 })]);
      dau(c, { x: 120, y: 94, to: .92, xoay: 9, mat: 'nham', mieng: 'cuoi', nhin: [0, 3], ma: 1.3 });
    }
    c.v(c.x ? timNho(36, 58, .34) + timNho(208, 56, .26, 'meo-tre') : timNho(40, 74, .3) + timNho(206, 96, .36, 'meo-tre'));
  }
};

let dem0 = 0;
export function meo(con, tam, o = {}) {
  const c = new But('m' + String(o.id ?? (++dem0).toString(36)).replace(/[^\w-]/g, '') + '-', con === 'cam' ? 'cam' : 'xam');
  c.do = o.do || '';
  mau(c); (DANG[tam] || DANG.vui)(c);
  const v = o.vien ? `<g fill="#fff" stroke="#fff" stroke-width="17">${c.b}</g>` : '';
  const t = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" fill="${MAN}" stroke-linejoin="round" stroke-linecap="round" class="meo meo-${c.con} meo-${tam}${o.lop ? ' ' + o.lop : ''}" ${o.nhan ? `role="img" aria-label="${String(o.nhan).replace(/[<&"]/g, k => `&#${k.charCodeAt()};`)}"` : 'aria-hidden="true"'}${o.co ? ` width="${o.co}" height="${o.co}"` : ''}><defs>${c.f}</defs><g class="meo-tho">${v}${c.m}</g></svg>`;
  return t.replace(new RegExp(`(?<!240") fill="${MAN}"`, 'g'), '').replace(/ d="([^"]+)"/g, (_, d) => ` d="${gon(d)}"`);
}

