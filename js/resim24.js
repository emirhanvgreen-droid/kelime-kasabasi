// 24. bölümün kelime resimleri: gezegen, doğa ve hayvanlar
import { resimEkle } from './resim.js';
import { p, e, yaz } from './resim4.js';
import { cizgi, blk, ok } from './resim8.js';

const K1 = '#16233d', KR = '#e8362b', YS = '#2faa55', SR = '#ffcf2e', MV = '#2f8fe6', AH = '#8a5a34', GR = '#4a5468';
const kagit = (x, y, w, h, c = '#ffffff') => g => { g.fillStyle = 'rgba(20,30,60,.16)'; g.fillRect(x + 5, y + 6, w, h); g.fillStyle = c; g.fillRect(x, y, w, h); g.strokeStyle = '#8a94a8'; g.lineWidth = 3; g.strokeRect(x, y, w, h); };
const sat = (x, y, w, n, a = 16, c = '#a8b0c0', kl = 6) => g => { g.fillStyle = c; for (let i = 0; i < n; i++) g.fillRect(x, y + i * a, i === n - 1 && n > 1 ? w * .6 : w, kl); };
const kir = (x, y, r = 24, k = 8) => g => { g.strokeStyle = KR; g.lineWidth = k; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); };
const capraz = (x, y, r) => g => { g.strokeStyle = KR; g.lineWidth = 15; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x + r, y + r); g.moveTo(x + r, y - r); g.lineTo(x - r, y + r); g.stroke(); };
const balon = (x, y, w, h, t, s = 24, c = '#ffffff', yon = .3) => g => { blk(x, y, w, h, c, 13)(g); g.fillStyle = c; g.beginPath(); g.moveTo(x + w * yon, y + h - 2); g.lineTo(x + w * yon + 6, y + h + 17); g.lineTo(x + w * yon + 24, y + h - 2); g.fill(); yaz(t, x + w / 2, y + h / 2 + 2, s, K1)(g); };
const pano = (bas, c, L) => g => { blk(22, 44, 216, 176, '#1a2030', 8)(g); blk(22, 44, 216, 42, c, 8)(g); yaz(bas, 130, 66, 25, '#ffffff')(g); L.forEach(([a, b, r], i) => { yaz(a, 76, 112 + i * 40, 22, SR)(g); yaz(b, 188, 112 + i * 40, 22, r || '#ffffff')(g); }); };

const kes = (...L) => g => { g.save(); g.beginPath(); g.rect(22, 40, 216, 190); g.clip(); L.forEach(f => f(g)); g.restore(); }, yer = (c, y = 176, x = 22, w = 216) => blk(x, y, w, 232 - y, c, 6), dalga = (y, c, a = 10, dl = 34) => g => { g.fillStyle = c; g.beginPath(); g.moveTo(22, 236); for (let x = 22; x <= 238; x += 4) g.lineTo(x, y + Math.sin(x / dl * 3) * a); g.lineTo(238, 236); g.fill(); }, cok = (c, L) => g => { g.fillStyle = c; g.beginPath(); L.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.fill(); }, elp = (x, y, a, b, c, r = 0) => g => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); g.fill(); };

resimEkle({
  'check in': p(2, e('🏨', 62, 66, 78), e('🧍', 62, 164, 96), e('🧳', 104, 194, 48), blk(136, 156, 100, 62, AH, 6), e('🛎️', 164, 134, 44), e('👩‍💼', 206, 112, 76), e('🔑', 134, 90, 40)),
  'set off': p(3, e('🏠', 58, 120, 92), ok(108, 196, 226, 196, YS, 12), e('🚶', 142, 134, 96), e('🎒', 122, 128, 34), e('👋', 90, 62, 40), e('🌅', 208, 88, 62)),
  explore: p(4, e('🗿', 190, 94, 88), e('🌴', 214, 178, 90), e('🧭', 60, 66, 60), e('🧗', 84, 158, 92), e('🔦', 138, 156, 50), e('❓', 146, 72, 46)),
  environment: p(1, e('🌳', 70, 98, 88), e('🌊', 186, 178, 80), e('🐦', 176, 66, 48), e('☀️', 218, 50, 42), e('🦊', 88, 188, 60), e('🌸', 138, 206, 38), e('🏔️', 158, 116, 70)),
  climate: p(5, blk(22, 40, 104, 184, '#ffe0a0', 8), blk(134, 40, 104, 184, '#cfeaff', 8), e('☀️', 74, 82, 58), e('🏜️', 74, 164, 76), e('❄️', 186, 82, 56), e('🐧', 186, 166, 72), e('🌡️', 130, 128, 56)),
  pollution: p(2, e('🏭', 88, 168, 120), ...[[70, 74, 28], [104, 56, 34], [146, 66, 30], [180, 84, 24]].map(([x, y, r]) => elp(x, y, r * 1.2, r, '#5a5660')), e('😷', 198, 172, 74)),
  waste: p(3, e('🗑️', 78, 150, 116), e('🥤', 158, 188, 50), e('🥫', 204, 198, 46), e('🛍️', 188, 140, 52), e('🍌', 128, 210, 36), e('📦', 152, 92, 50)),
  energy: p(4, e('☀️', 70, 72, 74), ok(100, 104, 134, 134, SR, 11), e('⚡', 130, 78, 54), e('🔋', 164, 160, 72), ok(192, 160, 214, 160, YS, 7), e('💡', 212, 98, 66), e('💪', 72, 184, 66)),
  recycle: p(1, e('♻️', 130, 126, 128), e('🍾', 48, 184, 54), e('📰', 54, 78, 50), e('🥫', 208, 80, 48), e('🆕', 210, 188, 46)),
  protect: p(5, e('🛡️', 124, 142, 166), e('🌱', 124, 138, 78), e('⛈️', 192, 56, 64), e('🤲', 126, 214, 58)),

  damage: p(3, e('🚗', 124, 150, 150), cizgi(56, 118, 82, 142, K1, 7), cizgi(82, 142, 66, 164, K1, 7), cizgi(66, 164, 92, 178, K1, 7), e('💥', 52, 100, 62), e('😟', 206, 74, 54)),
  destroy: p(2, e('🏰', 130, 142, 124), e('💣', 60, 72, 58), e('💥', 168, 104, 96), e('🔥', 78, 186, 58), e('🧱', 206, 206, 46), e('🧱', 130, 218, 36)),
  disaster: p(4, e('🌋', 130, 148, 142), e('🌪️', 208, 90, 74), e('🚨', 54, 72, 54), e('🏃', 60, 200, 60)),
  earthquake: p(5, g => { g.save(); g.translate(84, 118); g.rotate(-.16); e('🏠', 0, 0, 96)(g); g.restore(); g.save(); g.translate(182, 116); g.rotate(.2); e('🏢', 0, 0, 96)(g); g.restore(); }, yer(AH, 176), cok('#1a1218', [[122, 176], [142, 176], [132, 196], [148, 210], [130, 234], [122, 212], [130, 200]]), cizgi(30, 60, 44, 74, KR, 6), cizgi(44, 60, 58, 74, KR, 6), cizgi(208, 54, 222, 68, KR, 6), cizgi(222, 54, 236, 68, KR, 6)),
  flood: p(1, e('🏠', 92, 128, 118), e('🚗', 190, 156, 72), e('🌧️', 194, 62, 68), dalga(166, '#3a8ac8', 7), e('🆘', 60, 60, 42)),
  drought: p(3, e('☀️', 196, 66, 80), yer('#c8a06a', 146), ...[[40, 160, 84, 184], [84, 184, 66, 226], [84, 184, 132, 170], [132, 170, 150, 222], [132, 170, 186, 152], [150, 200, 226, 190]].map(([a, b, c, d]) => cizgi(a, b, c, d, '#6a4a2a', 5)), e('🥀', 84, 122, 84), kir(150, 108, 25, 6), e('💧', 150, 110, 32), cizgi(134, 92, 166, 126, KR, 6)),
  planet: p(4, elp(132, 134, 66, 66, '#e8a85a'), g => { g.save(); g.beginPath(); g.arc(132, 134, 66, 0, 7); g.clip(); for (const y of [96, 130, 166]) blk(60, y, 150, 12, '#c87a3a', 2)(g); g.restore(); g.strokeStyle = '#a89aff'; g.lineWidth = 11; g.beginPath(); g.ellipse(132, 136, 104, 26, -.25, -.35, Math.PI + .35); g.stroke(); }, e('⭐', 48, 62, 28), e('⭐', 214, 206, 24), e('🌍', 212, 58, 44)),
  continent: p(1, elp(130, 132, 100, 100, '#3a8ac8'), cok('#5fb84e', [[92, 62], [144, 50], [178, 74], [170, 112], [196, 132], [168, 172], [148, 216], [124, 206], [122, 156], [90, 134], [72, 96]]), yaz('AFRICA', 132, 112, 27, '#ffffff')),
  ocean: p(2, blk(22, 40, 216, 190, '#9ad8ff', 8), dalga(96, '#2f7ab8', 6), dalga(150, '#1f5a94', 6, 30), e('🚢', 84, 78, 58), e('🐳', 170, 150, 76), e('🐠', 74, 196, 36), e('🐙', 132, 208, 36)),
  desert: p(5, blk(22, 40, 216, 190, '#bfe6ff', 8), kes(elp(80, 214, 120, 62, '#f0c878'), elp(196, 220, 96, 56, '#e0b058')), e('☀️', 204, 74, 56), e('🐪', 92, 148, 88), e('🌵', 200, 162, 64)),

  valley: p(4, blk(22, 40, 216, 190, '#bfe6ff', 8), cok('#4a9a52', [[22, 74], [60, 56], [124, 200], [124, 230], [22, 230]]), cok('#5fb05a', [[238, 66], [200, 52], [128, 200], [128, 230], [238, 230]]), cizgi(126, 120, 126, 60, KR, 0.1), elp(126, 214, 30, 12, '#3a9ad8'), ok(126, 82, 126, 178, KR, 10), e('🏡', 126, 204, 34)),
  hill: p(1, blk(22, 40, 216, 190, '#bfe6ff', 8), kes(elp(130, 232, 104, 104, '#6ac45e')), e('🌳', 130, 100, 58), e('🚶', 72, 142, 46), ok(48, 176, 92, 112, KR, 7), e('🐑', 176, 172, 34)),
  cave: p(3, e('⛰️', 130, 116, 200), elp(130, 180, 50, 44, '#14101a'), g => { g.fillStyle = '#7a9a6a'; g.fillRect(22, 206, 216, 26); }, e('🦇', 130, 172, 44), e('🔦', 60, 200, 40)),
  stream: p(5, yer('#7ac468', 44), g => { g.strokeStyle = '#3a9ad8'; g.lineWidth = 25; g.lineCap = 'round'; g.beginPath(); g.moveTo(196, 56); g.bezierCurveTo(90, 90, 210, 140, 110, 160); g.bezierCurveTo(60, 172, 90, 204, 60, 218); g.stroke(); g.strokeStyle = '#a8e0ff'; g.lineWidth = 6; g.stroke(); }, e('🌲', 60, 92, 62), e('🌲', 212, 156, 62), e('🪨', 142, 204, 36), e('🦌', 184, 206, 48)),
  wave: p(2, e('🌊', 126, 126, 178), e('🏄', 186, 88, 64)),
  shore: p(4, blk(22, 40, 216, 190, '#ffe3a6', 8), g => { g.fillStyle = '#3a9ad8'; g.beginPath(); g.moveTo(22, 40); g.lineTo(156, 40); g.bezierCurveTo(100, 90, 170, 140, 110, 232); g.lineTo(22, 232); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 9; g.beginPath(); g.moveTo(156, 40); g.bezierCurveTo(100, 90, 170, 140, 110, 232); g.stroke(); }, e('🐚', 182, 196, 38), e('⛱️', 192, 104, 78), ok(214, 160, 146, 148, KR, 9)),
  soil: p(1, blk(22, 150, 216, 80, '#5a3a22', 6), ...[[50, 176], [94, 206], [150, 184], [204, 208], [186, 168]].map(([x, y]) => elp(x, y, 8, 6, '#3a2414')), e('🌱', 84, 122, 66), e('🪱', 128, 206, 40), e('🤲', 184, 104, 78), elp(184, 88, 26, 12, '#5a3a22')),
  wood: p(3, e('🪵', 92, 160, 124), e('🪓', 196, 92, 78), e('🪑', 202, 190, 66), e('🌳', 60, 70, 60)),
  branch: p(5, g => { g.strokeStyle = AH; g.lineCap = 'round'; g.lineWidth = 34; g.beginPath(); g.moveTo(44, 40); g.lineTo(44, 226); g.stroke(); g.lineWidth = 17; g.beginPath(); g.moveTo(48, 150); g.quadraticCurveTo(130, 144, 226, 96); g.stroke(); g.lineWidth = 10; g.beginPath(); g.moveTo(134, 136); g.lineTo(176, 172); g.stroke(); }, e('🐦', 150, 98, 54), e('🍃', 218, 78, 42), e('🍃', 188, 182, 42), ok(110, 214, 122, 160, KR, 9)),
  root: p(2, e('🌳', 130, 86, 112), blk(22, 142, 216, 88, '#7a5438', 6), g => { g.strokeStyle = '#f0d8a8'; g.lineCap = 'round'; for (const [x, y, w] of [[60, 206, 9], [96, 222, 8], [130, 224, 11], [168, 220, 8], [206, 200, 9]]) { g.lineWidth = w; g.beginPath(); g.moveTo(130, 134); g.quadraticCurveTo((x + 130) / 2, 156, x, y); g.stroke(); } }, ok(222, 122, 192, 176, KR, 8)),

  seed: p(4, ...[[72, 82], [112, 64], [152, 86], [96, 118]].map(([x, y], i) => elp(x, y, 12, 19, i % 2 ? '#c89a5a' : '#8a5a34', .5 + i * .4)), e('🤲', 112, 160, 92), ok(166, 160, 190, 160, YS, 8), e('🌱', 214, 154, 58)),
  crop: p(5, yer('#8a5a34', 190), ...[0, 1, 2, 3, 4].map(i => e('🌾', 46 + i * 42, 160, 68)), e('🚜', 92, 84, 76), e('👨‍🌾', 196, 80, 70)),
  wildlife: p(1, e('🌲', 48, 100, 90), e('🌲', 214, 96, 84), e('🦁', 86, 176, 66), e('🦒', 142, 104, 84), e('🐘', 188, 186, 74), e('🦅', 96, 56, 42)),
  species: p(3, blk(24, 40, 100, 90, '#ffffff', 8), blk(136, 40, 100, 90, '#ffffff', 8), blk(24, 140, 100, 90, '#ffffff', 8), blk(136, 140, 100, 90, '#ffffff', 8), ...[['🦋', 74, 86], ['🐸', 186, 86], ['🐢', 74, 186], ['🦜', 186, 186]].map(([a, x, y]) => [e(a, x - 20, y - 4, 42), e(a, x + 22, y + 6, 42)]).flat()),
  creature: p(2, elp(130, 146, 62, 66, '#a87ae0'), elp(130, 176, 38, 32, '#fff4e0'), ...[92, 118, 144, 170].map((x, i) => [elp(x, 116 + (i % 2) * 6, 14, 15, '#ffffff'), elp(x + 2, 118 + (i % 2) * 6, 6, 7, K1)]).flat(), cok(SR, [[120, 82], [140, 82], [130, 46]]), g => { g.strokeStyle = '#7a2a3a'; g.lineWidth = 6; g.beginPath(); g.arc(130, 160, 18, .2, 2.9); g.stroke(); }, elp(86, 212, 22, 11, '#8a5ac8'), elp(174, 212, 22, 11, '#8a5ac8'), e('❓', 218, 70, 48)),
  shark: p(4, blk(22, 40, 216, 190, '#3a8ac8', 8), e('🦈', 130, 134, 168)),
  whale: p(3, dalga(150, '#3a8ac8', 6), e('🐋', 130, 140, 180)),
  eagle: p(5, e('🦅', 134, 116, 172), e('⛰️', 66, 206, 62)),
  wolf: p(1, e('🐺', 130, 142, 146), e('🌕', 210, 58, 50)),
  monkey: p(2, e('🐒', 120, 142, 150), e('🍌', 204, 94, 60)),
});
