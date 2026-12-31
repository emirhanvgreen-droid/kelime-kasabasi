// 33. bölümün kelime resimleri: moda ve mutfak
import { resimEkle } from './resim.js';
import { p, e, yaz, blk, ok, cizgi, elp, cember, yol, K1, KR, YS, SR, MV, GR, AH, tik, kir, balon } from './rkit.js';

const cok = (g, L) => { g.beginPath(); L.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.closePath(); };
const GM = [[92, 62], [168, 62], [232, 100], [208, 146], [182, 130], [182, 222], [78, 222], [78, 130], [52, 146], [28, 100]];
const gom = (c, d) => g => { g.save(); cok(g, GM); g.fillStyle = c; g.fill(); g.clip(); d?.(g); g.restore(); cok(g, GM); g.strokeStyle = 'rgba(20,30,60,.5)'; g.lineWidth = 5; g.stroke(); };
const damla = (x, y, r, c) => g => { g.fillStyle = c; g.beginPath(); g.moveTo(x, y - r * 1.6); g.quadraticCurveTo(x + r * 1.3, y, x, y + r); g.quadraticCurveTo(x - r * 1.3, y, x, y - r * 1.6); g.fill(); };
resimEkle({
  sleeve: p(2, gom('#ffffff', g => { g.fillStyle = MV; g.fillRect(20, 60, 60, 100); g.fillRect(180, 60, 60, 100); }), ok(40, 206, 44, 158, KR, 10)),
  collar: p(3, gom(MV), g => { g.fillStyle = '#ffffff'; cok(g, [[92, 60], [130, 104], [106, 122], [78, 74]]); g.fill(); cok(g, [[168, 60], [130, 104], [154, 122], [182, 74]]); g.fill(); g.strokeStyle = K1; g.lineWidth = 4; cok(g, [[92, 60], [130, 104], [106, 122], [78, 74]]); g.stroke(); cok(g, [[168, 60], [130, 104], [154, 122], [182, 74]]); g.stroke(); }, ok(214, 52, 168, 80, KR, 10)),
  button: p(4, elp(130, 134, 76, 76, KR), cember(130, 134, 60, '#b8241c', 8), ...[[112, 116], [148, 116], [112, 152], [148, 152]].map(([x, y]) => elp(x, y, 10, 10, '#ffffff')), cizgi(112, 116, 148, 152, '#ffffff', 5), cizgi(148, 116, 112, 152, '#ffffff', 5)),
  zip: p(1, blk(48, 50, 72, 172, MV, 4), blk(140, 50, 72, 172, MV, 4), ...Array.from({ length: 9 }, (_, i) => blk(i % 2 ? 128 : 116, 118 + i * 11, 16, 7, GR, 1)), ...[0, 1, 2, 3].map(i => blk(114, 58 + i * 14, 10, 7, GR, 1)), ...[0, 1, 2, 3].map(i => blk(136, 58 + i * 14, 10, 7, GR, 1)), blk(116, 104, 28, 22, SR, 4), blk(124, 124, 12, 30, SR, 4)),
  heel: p(5, e('👠', 118, 130, 150), cember(66, 178, 32, YS, 8), ok(30, 222, 48, 200, YS, 8)),
  sandals: p(3, ...[86, 174].map(x => g => { elp(x, 140, 32, 76, '#c8904a')(g); elp(x, 140, 26, 70, '#e8b87a')(g); yol(AH, 11, [[x - 28, 134], [x, 96], [x + 28, 134]])(g); blk(x - 32, 158, 64, 12, AH, 4)(g); }), e('☀️', 214, 62, 48)),
  trainers: p(2, e('👟', 120, 138, 140), ...[0, 1, 2].map(i => cizgi(196, 120 + i * 24, 236, 120 + i * 24, KR, 6))),
  slippers: p(1, ...[82, 176].map(x => g => { elp(x, 156, 36, 66, '#ff8ac8')(g); elp(x, 122, 36, 40, '#ffb8dc')(g); elp(x, 110, 13, 13, '#ffffff')(g); })),
  underwear: p(4, g => { g.fillStyle = '#ffffff'; cok(g, [[56, 84], [204, 84], [200, 128], [158, 134], [130, 190], [102, 134], [60, 128]]); g.fill(); g.strokeStyle = MV; g.lineWidth = 6; g.stroke(); }, blk(56, 80, 148, 16, MV, 4), elp(92, 114, 6, 6, KR), elp(130, 122, 6, 6, KR), elp(168, 114, 6, 6, KR)),
  pyjamas: p(5, gom('#a8c8ff', g => { g.fillStyle = '#ffffff'; for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(50 + (i * 47) % 170, 84 + (i * 31) % 130, 7, 0, 7); g.fill(); } }), e('🌙', 206, 62, 50), yaz('Zzz', 60, 58, 30, K1)),
  raincoat: p(2, g => { g.fillStyle = SR; cok(g, [[96, 92], [164, 92], [206, 170], [184, 182], [172, 160], [186, 226], [74, 226], [88, 160], [76, 182], [54, 170]]); g.fill(); }, elp(130, 78, 38, 34, SR), elp(130, 82, 24, 23, '#f0c39d'), ...[0, 1, 2].map(i => elp(130, 128 + i * 28, 6, 6, MV)), ...[[42, 66], [58, 110], [212, 64], [224, 112], [34, 150]].map(([x, y]) => damla(x, y, 8, MV))),
  jewellery: p(3, e('💍', 76, 104, 72), e('📿', 184, 108, 80), e('👑', 80, 188, 66), e('💎', 184, 192, 52)),
  necklace: p(1, ...Array.from({ length: 13 }, (_, i) => { const a = .25 + i / 12 * 2.64; return elp(130 + Math.cos(a) * 78, 84 + Math.sin(a) * 92, 10, 10, i % 2 ? '#ffffff' : KR); }), damla(130, 206, 18, MV)),
  bracelet: p(4, g => { g.strokeStyle = '#ffcf5a'; g.lineWidth = 22; g.beginPath(); g.ellipse(130, 138, 82, 56, 0, 0, 7); g.stroke(); }, ...[0, 1, 2, 3, 4, 5].map(i => elp(130 + Math.cos(i * 1.047 + .5) * 82, 138 + Math.sin(i * 1.047 + .5) * 56, 10, 10, i % 2 ? KR : MV))),
  earring: p(5, e('👂', 108, 114, 116), cember(98, 172, 9, SR, 5), damla(98, 206, 15, KR)),
  purse: p(3, e('👛', 112, 140, 126), e('💷', 200, 82, 54)),
  handbag: p(2, e('👜', 130, 138, 150)),
  pattern: p(1, ...Array.from({ length: 12 }, (_, i) => { const x = 58 + (i % 4) * 48, y = 76 + Math.floor(i / 4) * 58; return (i + Math.floor(i / 4)) % 2 ? blk(x - 18, y - 18, 36, 36, MV, 3) : elp(x, y, 19, 19, KR); })),
  striped: p(4, gom('#ffffff', g => { g.fillStyle = KR; for (let i = 0; i < 9; i++) g.fillRect(24 + i * 26, 50, 13, 180); })),
  checked: p(3, gom('#ffffff', g => { g.fillStyle = MV; for (let i = 0; i < 10; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) g.fillRect(20 + i * 23, 56 + j * 23, 23, 23); })),
  casual: p(5, e('👕', 92, 100, 88), e('👖', 170, 160, 88), e('🧢', 186, 76, 48), e('👟', 76, 196, 46)),
  formal: p(2, e('🤵', 100, 132, 124), e('👔', 200, 104, 60), e('👞', 200, 184, 48)),
  elegant: p(1, e('💃', 118, 134, 144), e('✨', 206, 76, 44), e('🌹', 210, 180, 44)),
  hairstyle: p(4, e('💇‍♀️', 96, 132, 116), e('👩‍🦱', 202, 90, 58), e('👱‍♀️', 202, 172, 58)),
  'make-up': p(3, e('💄', 74, 140, 92), e('💋', 172, 92, 66), e('🖌️', 188, 176, 64)),
  perfume: p(5, blk(74, 112, 92, 108, '#c8a8f0', 14), blk(104, 84, 32, 30, SR, 4), elp(150, 90, 11, 11, SR), ...[[180, 72], [204, 58], [206, 88], [228, 74]].map(([x, y]) => elp(x, y, 6, 6, '#8ab4ff')), e('🌹', 120, 166, 54)),
  tattoo: p(2, e('💪', 124, 134, 150), e('⚓', 118, 156, 40)),
  cuisine: p(1, e('🍕', 72, 98, 70), e('🍣', 188, 98, 70), e('🥐', 72, 186, 66), e('🌮', 188, 186, 66)),
  flavour: p(4, e('🍦', 84, 136, 110), elp(188, 76, 24, 24, '#ff8ac8'), elp(188, 134, 24, 24, '#8a5a34'), elp(188, 192, 24, 24, '#fff0b8'), yaz('?', 224, 134, 40, K1)),
  appetite: p(3, e('😋', 92, 132, 110), e('🍔', 196, 96, 60), e('🍗', 196, 172, 60)),
  vitamin: p(5, e('🍊', 88, 138, 108), blk(150, 72, 86, 70, '#ffffff', 12), yaz('C', 193, 108, 54, '#ff8a2a'), e('💊', 196, 186, 54)),
  protein: p(2, e('🥚', 72, 104, 70), e('🥩', 184, 104, 78), e('🐟', 76, 190, 72), e('💪', 188, 190, 58)),
  fibre: p(1, e('🍞', 78, 108, 78), e('🥕', 184, 100, 66), e('🫘', 78, 190, 62), e('🥦', 184, 184, 66)),
  calorie: p(4, e('🍩', 84, 116, 90), blk(134, 66, 104, 44, '#ffffff', 8), yaz('300 kcal', 186, 89, 21, KR), e('🔥', 104, 196, 48), e('🏃', 188, 170, 72)),
  starter: p(3, e('🥣', 78, 134, 88), yaz('1', 78, 66, 40, KR), ok(132, 134, 160, 134, GR, 7), e('🍗', 200, 138, 52), yaz('2', 200, 76, 28, GR)),
  'main course': p(5, e('🥣', 48, 146, 42), ok(74, 146, 92, 146, GR, 6), e('🍽️', 146, 140, 104), e('🍗', 146, 138, 56), yaz('2', 146, 62, 38, KR), e('🍰', 226, 146, 38)),
  beverage: p(2, e('🧃', 70, 132, 80), e('☕', 150, 172, 64), e('🥤', 200, 108, 80)),
  herb: p(1, e('🌿', 112, 128, 124), e('🍲', 196, 188, 66), ok(166, 116, 194, 150, YS, 8)),
  grain: p(4, e('🌾', 82, 118, 104), ...Array.from({ length: 14 }, (_, i) => elp(160 + (i * 17) % 66, 120 + (i * 23) % 88, 9, 5, i % 2 ? '#d8a83a' : '#e8c060'))),
  wheat: p(5, ...[74, 104, 134].map((x, i) => g => { yol('#c8963a', 6, [[x + i * 6, 220], [x, 96]])(g); for (let k = 0; k < 5; k++) for (const s of [-1, 1]) { g.fillStyle = SR; g.beginPath(); g.ellipse(x + s * 9, 70 + k * 16, 6, 11, s * .5, 0, 7); g.fill(); } }), ok(162, 150, 186, 150, YS, 8), e('🍞', 212, 150, 56)),
}); void cember; void tik; void kir; void balon; void yol;
