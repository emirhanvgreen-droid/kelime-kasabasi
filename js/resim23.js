// 23. bölümün kelime resimleri: yolculuk ve araçlar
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

resimEkle({
  deliver: p(3, e('🧑‍✈️', 72, 124, 100), e('📦', 134, 162, 62), e('🏠', 204, 128, 96), ok(112, 218, 176, 218, YS, 10)),
  provide: p(2, e('🏨', 66, 90, 96), e('🍳', 172, 70, 54), e('🛏️', 218, 118, 54), e('🚿', 172, 166, 54), ok(112, 90, 144, 78, YS, 8), ok(114, 106, 188, 116, YS, 8), ok(110, 122, 144, 154, YS, 8), yaz('FREE', 70, 180, 34, KR)),
  supply: p(1, e('🏞️', 66, 92, 98), cizgi(100, 140, 100, 186, MV, 16), cizgi(100, 186, 190, 186, MV, 16), ok(190, 186, 190, 150, MV, 16), e('🏘️', 192, 100, 88), e('💧', 146, 158, 34)),
  increase: p(4, ...[0, 1, 2, 3].map(i => blk(40 + i * 48, 196 - i * 42, 36, 20 + i * 42, YS, 4)), ok(40, 150, 196, 34, KR, 11), cizgi(26, 220, 236, 220, K1, 6)),
  reduce: p(5, ...[0, 1, 2, 3].map(i => blk(40 + i * 48, 70 + i * 42, 36, 146 - i * 42, '#ff8a5a', 4)), ok(76, 36, 226, 146, MV, 11), cizgi(26, 220, 236, 220, K1, 6)),
  invest: p(3, e('💰', 52, 176, 66), ok(88, 176, 116, 176, YS, 9), e('🌱', 144, 186, 52), ok(164, 160, 184, 138, YS, 8), e('🌳', 206, 116, 100), ...[[184, 96], [212, 82], [228, 112]].map(([x, y]) => e('🪙', x, y, 26))),
  own: p(2, e('🧒', 76, 138, 100), e('🐕', 180, 172, 80), balon(100, 34, 128, 54, "It's mine!", 24, SR, .1), e('❤️', 130, 190, 34)),
  afford: p(4, e('👛', 66, 156, 84), yaz('10 €', 66, 220, 28, K1), e('🚗', 188, 128, 104), blk(140, 178, 98, 40, SR, 7), yaz('9000 €', 189, 199, 24, K1), capraz(188, 70, 24)),
  owe: p(1, e('🧑', 58, 152, 88), e('👩', 204, 152, 88), balon(66, 28, 148, 54, 'You owe me 5 €', 19, '#ffffff', .8), ok(94, 170, 164, 170, KR, 10), e('💶', 130, 138, 46)),
  unemployed: p(5, e('🧑', 76, 124, 96), kagit(124, 76, 108, 138, '#f4f0e4'), yaz('JOBS', 178, 100, 26, K1), sat(136, 122, 84, 5, 16), kir(160, 156, 22, 5), e('💼', 60, 214, 48), cizgi(32, 236, 90, 192, KR, 9)),

  destination: p(3, e('🗺️', 118, 164, 158), e('📍', 186, 86, 76), g => { g.setLineDash([10, 9]); cizgi(50, 190, 172, 124, KR, 6)(g); g.setLineDash([]); }),
  accommodation: p(2, e('🏨', 78, 100, 116), e('🛏️', 186, 176, 98), e('🌙', 206, 62, 58)),
  reservation: p(4, kagit(36, 40, 142, 174), yaz('RESERVED', 107, 68, 23, KR), sat(52, 92, 108, 3, 18), yaz('Mr Kaya', 107, 164, 25, MV), yaz('8 June', 107, 194, 22, K1), e('📞', 208, 92, 66), e('🍽️', 208, 180, 62)),
  departure: p(1, pano('DEPARTURES', '#2a7a4a', [['PARIS', '10:15'], ['ROME', '10:40'], ['TOKYO', '11:05']]), e('🛫', 204, 34, 58)),
  arrival: p(3, pano('ARRIVALS', '#a83a3a', [['PARIS', '10:20'], ['IZMIR', '10:35'], ['LONDON', '11:10']]), e('🛬', 204, 34, 58)),
  delay: p(5, pano('10:15', '#4a5468', [['PARIS', 'DELAY', '#ff7a5a'], ['', '+ 60 min', '#ff7a5a']]), e('⏳', 72, 190, 56), e('😩', 206, 206, 62)),
  customs: p(2, e('🛃', 58, 66, 74), e('👮', 72, 164, 96), blk(118, 182, 124, 20, GR, 5), e('🧳', 178, 148, 74), e('🔎', 206, 98, 52)),
  currency: p(4, ...[['€', 72, 88, SR], ['$', 178, 80, '#8ad08a'], ['£', 74, 188, '#e8a87a'], ['₺', 180, 186, '#d0d6e4']].map(([t, x, y, c]) => g => { g.fillStyle = AH; g.beginPath(); g.arc(x, y, 46, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(x, y, 39, 0, 7); g.fill(); yaz(t, x, y + 3, 50, K1)(g); })),
  insurance: p(1, e('🛡️', 130, 136, 176), e('🧳', 104, 118, 52), e('📷', 158, 120, 46), e('✈️', 130, 164, 44)),
  souvenir: p(3, e('🗿', 62, 124, 80), e('🧲', 132, 156, 66), e('🪆', 200, 124, 80), blk(22, 188, 216, 14, AH, 4), blk(70, 34, 120, 38, SR, 7), yaz('from Rome', 130, 54, 22, K1)),
  scenery: p(5, e('🏞️', 130, 128, 188), e('😍', 206, 206, 58)),
  landscape: p(2, blk(24, 40, 212, 168, AH, 6), blk(36, 52, 188, 144, '#9ad8ff', 2), g => { g.fillStyle = '#7a9a6a'; g.beginPath(); g.moveTo(36, 150); g.lineTo(94, 78); g.lineTo(140, 138); g.lineTo(180, 92); g.lineTo(224, 146); g.lineTo(224, 196); g.lineTo(36, 196); g.fill(); g.fillStyle = '#8ad07a'; g.fillRect(36, 160, 188, 36); }, e('☀️', 198, 74, 34), e('🌳', 66, 162, 40), e('🎨', 206, 206, 60)),
  sightseeing: p(4, e('🚌', 74, 178, 98), e('🗼', 186, 98, 128), e('📸', 176, 206, 56), e('🧑‍🤝‍🧑', 66, 82, 78)),
  adventure: p(1, e('🏔️', 172, 106, 126), e('🧗', 78, 152, 92), e('🧭', 208, 204, 56), e('🔥', 134, 214, 40)),

  vehicle: p(3, e('🚗', 68, 76, 78), e('🚌', 186, 76, 82), e('🚚', 68, 176, 82), e('🏍️', 186, 176, 80)),
  lorry: p(5, e('🚚', 126, 140, 170), cizgi(24, 206, 236, 206, GR, 8)),
  motorbike: p(2, e('🏍️', 130, 138, 168), cizgi(24, 206, 236, 206, GR, 8)),
  ferry: p(1, e('⛴️', 130, 118, 156), g => { g.fillStyle = MV; g.fillRect(20, 184, 220, 40); g.fillStyle = '#ffffff'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(38 + i * 37, 186, 15, Math.PI, 0); g.fill(); } }, e('🚗', 60, 214, 0.1)),
  harbour: p(4, g => { g.fillStyle = MV; g.fillRect(16, 138, 228, 92); }, e('⛵', 66, 132, 72), e('🚢', 160, 130, 90), blk(16, 196, 228, 20, AH, 3), blk(52, 206, 12, 26, AH, 2), blk(196, 206, 12, 26, AH, 2), e('⚓', 214, 60, 54)),
  wheel: p(3, g => { g.fillStyle = '#22262e'; g.beginPath(); g.arc(130, 130, 92, 0, 7); g.fill(); g.fillStyle = '#d8dce8'; g.beginPath(); g.arc(130, 130, 58, 0, 7); g.fill(); g.strokeStyle = '#8a94a8'; g.lineWidth = 11; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(130, 130); g.lineTo(130 + Math.sin(i * 1.047) * 56, 130 + Math.cos(i * 1.047) * 56); g.stroke(); } g.fillStyle = '#5a6478'; g.beginPath(); g.arc(130, 130, 15, 0, 7); g.fill(); }),
  engine: p(2, g => { blk(52, 104, 156, 96, '#7a8498', 10)(g); blk(66, 74, 128, 34, '#5a6478', 6)(g); for (let i = 0; i < 4; i++) blk(74 + i * 31, 50, 18, 28, '#a8b2c4', 4)(g); for (const x of [96, 164]) { g.fillStyle = K1; g.beginPath(); g.arc(x, 152, 26, 0, 7); g.fill(); g.fillStyle = SR; g.beginPath(); g.arc(x, 152, 14, 0, 7); g.fill(); } }, cizgi(208, 170, 236, 170, '#5a6478', 14), e('💨', 40, 60, 46)),
  brake: p(5, blk(66, 40, 40, 128, GR, 6), blk(48, 150, 76, 56, KR, 10), yaz('STOP', 86, 180, 24, '#ffffff'), e('👟', 176, 156, 92), ok(150, 116, 118, 142, YS, 9)),
  'seat belt': p(1, blk(74, 40, 112, 176, GR, 18), e('🙂', 130, 80, 66), blk(90, 116, 80, 86, MV, 12), cizgi(94, 108, 168, 196, K1, 17), cizgi(90, 196, 170, 196, K1, 15), blk(152, 182, 34, 28, KR, 5)),
  fuel: p(4, e('⛽', 92, 130, 142), cizgi(148, 110, 196, 110, K1, 8), e('🚗', 200, 184, 76), e('💧', 196, 130, 34)),
  speed: p(3, g => { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(130, 146, 92, Math.PI, 0); g.fill(); g.lineWidth = 15; for (const [a, b, c] of [[1, 1.4, YS], [1.4, 1.7, SR], [1.7, 2, KR]]) { g.strokeStyle = c; g.beginPath(); g.arc(130, 146, 82, a * Math.PI, b * Math.PI); g.stroke(); } }, cizgi(130, 146, 182, 98, KR, 8), yaz('120', 130, 180, 40, K1), yaz('km/h', 130, 212, 23, K1)),
  distance: p(2, e('🏠', 46, 126, 66), e('🏫', 214, 126, 66), ok(84, 176, 40, 176, KR, 9), ok(176, 176, 220, 176, KR, 9), cizgi(60, 176, 200, 176, KR, 7), yaz('2 km', 130, 208, 38, K1)),
  route: p(1, kagit(28, 34, 204, 192, '#e4f0d8'), g => { g.strokeStyle = '#ffffff'; g.lineWidth = 11; for (const y of [84, 134, 184]) { g.beginPath(); g.moveTo(30, y); g.lineTo(230, y); g.stroke(); } for (const x of [84, 138, 192]) { g.beginPath(); g.moveTo(x, 36); g.lineTo(x, 224); g.stroke(); } g.strokeStyle = MV; g.lineWidth = 10; g.lineJoin = 'round'; g.beginPath(); g.moveTo(50, 184); g.lineTo(84, 184); g.lineTo(84, 134); g.lineTo(192, 134); g.lineTo(192, 84); g.stroke(); }, e('🚗', 50, 184, 36), e('📍', 194, 64, 48)),
  cancel: p(5, kagit(44, 44, 172, 166), yaz('CONCERT', 130, 78, 26, K1), e('🎸', 130, 138, 76), capraz(130, 134, 62)),
  land: p(4, e('🛬', 124, 108, 132), blk(24, 190, 212, 28, GR, 4), ...[0, 1, 2, 3].map(i => blk(40 + i * 52, 201, 30, 6, '#ffffff', 1)), ok(212, 76, 212, 160, YS, 10)),
  'take off': p(3, e('🛫', 128, 108, 132), blk(24, 190, 212, 28, GR, 4), ...[0, 1, 2, 3].map(i => blk(40 + i * 52, 201, 30, 6, '#ffffff', 1)), ok(44, 160, 44, 70, YS, 10)),
});
