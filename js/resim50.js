// 50. bölümün kelime resimleri: soyut sözcükler
import { resimEkle } from './resim.js';
import { p, e, yaz, blk, ok, elp, cember, K1, KR, YS, SR, MV, GR, AH, sat, srl, tik, kir, balon } from './rkit.js';

const cz = (L, c, w = 8) => g => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); L.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
const top = (x, y, r, c) => elp(x, y, r, r, c);
resimEkle({
  publicity: p(1, e('📣', 74, 148, 88), e('📺', 190, 84, 52), e('📰', 194, 148, 48), e('📱', 190, 202, 40), ok(122, 120, 156, 96, KR, 6), ok(126, 146, 160, 148, KR, 6), ok(122, 172, 158, 192, KR, 6)),
  trend: p(2, cz([[46, 186], [88, 164], [122, 172], [162, 116], [208, 70]], KR, 10), ok(188, 92, 214, 62, KR, 10), e('👟', 84, 92, 60), cz([[40, 206], [222, 206]], K1, 5)),
  publish: p(3, e('✍️', 62, 110, 62), ok(98, 118, 134, 118, YS, 9), e('📚', 186, 112, 82), yaz('NEW BOOK', 130, 200, 30, KR)),
  release: p(4, e('🤲', 84, 172, 88), e('🕊️', 168, 88, 80), ok(112, 134, 138, 112, YS, 8)),
  censor: p(5, sat(50, 50, 160, 160), ...[78, 104, 130, 156, 182].map(y => srl(66, y, 128, 6, '#a8b0c0')), blk(66, 96, 84, 18, '#14141c', 2), blk(104, 122, 90, 18, '#14141c', 2), blk(66, 174, 62, 18, '#14141c', 2)),
  portray: p(1, e('🤴', 60, 130, 78), e('🎨', 122, 190, 44), blk(138, 64, 92, 112, '#c89a3a', 4), blk(147, 73, 74, 94, '#ffffff', 2), e('🤴', 184, 122, 58)),
  circumstance: p(2, e('🌧️', 76, 78, 60), e('🚗', 186, 92, 56), e('💥', 210, 66, 30), e('⏰', 78, 158, 50), e('🤷', 170, 172, 80), yaz('the situation', 82, 216, 19, MV)),
  consequence: p(3, e('🍭', 56, 130, 64), ok(92, 130, 126, 130, KR, 10), e('🦷', 172, 116, 68), e('😭', 196, 176, 50), yaz('because of this', 74, 210, 18, MV)),
  outcome: p(4, e('🏃', 56, 150, 58), ok(86, 142, 116, 142, MV, 6), e('🏁', 142, 128, 60), e('🏆', 206, 132, 62), yaz('3 : 1', 196, 200, 32, KR)),
  impact: p(5, e('☄️', 166, 84, 88), elp(106, 190, 74, 20, '#8a6a4a'), elp(106, 186, 48, 11, '#5a4030'), e('💥', 106, 164, 64), yaz('BOOM!', 66, 92, 28, KR)),
  benefit: p(1, e('🏃‍♀️', 74, 138, 84), ok(122, 130, 152, 130, YS, 8), e('❤️', 184, 82, 42), e('💪', 196, 134, 48), e('😊', 184, 188, 48), yaz('+', 156, 92, 34, YS)),
  drawback: p(2, e('🏖️', 80, 104, 80), yaz('+ beautiful', 84, 170, 21, YS), e('💸', 192, 110, 66), yaz('- expensive', 184, 170, 21, KR), cember(192, 110, 46, KR, 6)),
  obstacle: p(3, e('🏃', 62, 130, 66), blk(122, 118, 84, 16, KR, 3), blk(122, 146, 84, 16, '#ffffff', 3), blk(130, 112, 8, 84, K1), blk(190, 112, 8, 84, K1), e('🏁', 214, 78, 38), g => { g.strokeStyle = YS; g.lineWidth = 6; g.setLineDash([8, 8]); g.beginPath(); g.moveTo(84, 110); g.quadraticCurveTo(150, 24, 210, 110); g.stroke(); g.setLineDash([]); }),
  barrier: p(4, ...[0, 1, 2, 3, 4].flatMap(r => [0, 1].map(c => blk(106 + c * 28 - (r % 2) * 8, 58 + r * 30, 26, 27, '#c8704a', 2))), e('🧍', 62, 148, 64), e('🧍‍♀️', 206, 148, 64)),
  burden: p(5, e('🧎', 126, 166, 80), blk(74, 66, 104, 62, '#8a6a4a', 5), yaz('100 kg', 126, 108, 28, '#ffffff'), e('💦', 192, 140, 38)),
  threat: p(1, e('🦈', 92, 158, 92), e('🏊', 190, 130, 64), cz([[36, 142], [224, 142]], '#4a90e0', 4), e('⚠️', 190, 68, 46)),
  incident: p(2, e('🚗', 74, 146, 66), e('💥', 124, 118, 52), e('🚲', 178, 160, 62), e('👮', 200, 84, 52), yaz('last night', 78, 80, 20, MV)),
  phenomenon: p(3, e('🌈', 130, 108, 118), e('😮', 76, 188, 52), e('🌋', 192, 184, 52), yaz('wow!', 132, 212, 26, KR)),
  tendency: p(4, g => { g.strokeStyle = MV; g.lineWidth = 9; g.lineCap = 'round'; for (const [x, a] of [[70, .1], [106, -.1], [142, .2]]) { g.beginPath(); g.moveTo(x, 200); g.quadraticCurveTo(x, 110, x + 58 + a * 30, 84); g.stroke(); } }, ok(112, 104, 142, 80, MV, 8), ok(150, 104, 180, 80, MV, 8), ok(186, 104, 216, 80, MV, 8), yaz('often', 96, 64, 24, KR)),
  priority: p(5, blk(52, 62, 160, 42, KR, 6), yaz('1  Safety', 132, 92, 26, '#ffffff'), blk(52, 114, 130, 36, '#f4a04a', 6), yaz('2  Food', 116, 140, 22, '#ffffff'), blk(52, 160, 104, 32, '#a8b0c0', 6), yaz('3  Fun', 104, 183, 20, '#ffffff'), e('⬆️', 214, 168, 40)),
  alternative: p(1, e('🥩', 66, 98, 64), yaz('or', 130, 108, 32, K1), e('🥦', 194, 98, 64), e('🤔', 130, 184, 62)),
  option: p(2, ...[['A', KR, 66], ['B', YS, 130], ['C', MV, 194]].flatMap(([t, c, x]) => [top(x, 104, 29, c), yaz(t, x, 116, 32, '#ffffff')]), e('☝️', 130, 178, 62)),
  potential: p(3, e('🌱', 70, 176, 50), g => { g.globalAlpha = .4; }, e('🌳', 182, 122, 124), g => { g.globalAlpha = 1; }, ok(98, 160, 130, 140, YS, 8), yaz('one day...', 78, 90, 22, MV)),
  capacity: p(4, e('🪣', 92, 140, 104), yaz('10 L', 92, 158, 28, '#ffffff'), yaz('MAX', 190, 92, 30, KR), e('💧', 190, 138, 44), yaz('no more!', 186, 196, 21, KR)),
  extent: p(5, blk(40, 126, 180, 30, '#ffcf5a', 4), ...Array.from({ length: 10 }, (_, i) => blk(48 + i * 18, 126, 3, i % 5 ? 11 : 18, K1)), blk(44, 88, 118, 18, YS, 8), yaz('this much', 104, 74, 22, YS), ok(162, 174, 46, 174, KR, 5)),
  range: p(1, blk(40, 118, 180, 22, '#d8dce8', 11), blk(88, 118, 86, 22, YS, 4), yaz('10', 88, 102, 26, K1), yaz('20', 174, 102, 26, K1), ok(104, 166, 90, 166, KR, 5), ok(158, 166, 172, 166, KR, 5), cz([[92, 166], [170, 166]], KR, 5), yaz('from ... to', 130, 204, 22, MV)),
  proportion: p(2, g => { g.fillStyle = '#d8dce8'; g.beginPath(); g.arc(130, 120, 66, 0, 7); g.fill(); g.fillStyle = KR; g.beginPath(); g.moveTo(130, 120); g.arc(130, 120, 66, -Math.PI / 2, Math.PI * .9); g.fill(); }, yaz('70%', 152, 128, 28, '#ffffff'), yaz('most of it', 130, 216, 22, KR)),
  ratio: p(3, top(66, 96, 23, KR), top(116, 96, 23, KR), top(194, 96, 23, MV), yaz(':', 156, 108, 38, K1), yaz('2 : 1', 130, 186, 46, K1)),
  shortage: p(4, blk(92, 52, 76, 120, '#e8ecf4', 8), blk(98, 154, 64, 14, '#4ab0f0', 3), e('💧', 130, 98, 32), e('😟', 66, 186, 52), e('😟', 196, 186, 52), yaz('not enough!', 130, 220, 20, KR)),
  surplus: p(5, ...[[84, 184], [124, 184], [164, 184], [104, 152], [144, 152], [124, 120]].map(([x, y]) => e('🍎', x, y, 38)), blk(56, 200, 138, 14, '#a8744a', 4), ok(182, 128, 206, 96, YS, 7), yaz('extra!', 196, 78, 25, KR)),
  variety: p(1, ...['🍎', '🍌', '🍇', '🍓', '🍊', '🥝', '🍍', '🍒', '🍐'].map((x, i) => e(x, 70 + (i % 3) * 60, 84 + Math.floor(i / 3) * 56, 46))),
  contrast: p(2, g => { g.fillStyle = '#14141c'; g.fillRect(38, 54, 92, 150); g.fillStyle = '#ffffff'; g.fillRect(130, 54, 92, 150); g.beginPath(); g.arc(130, 130, 40, Math.PI / 2, Math.PI * 1.5); g.fillStyle = '#ffffff'; g.fill(); g.beginPath(); g.arc(130, 130, 40, -Math.PI / 2, Math.PI / 2); g.fillStyle = '#14141c'; g.fill(); }),
  exception: p(3, ...[[66, 92], [130, 92], [194, 92], [66, 166], [194, 166]].map(([x, y]) => e('🦢', x, y, 50)), e('🐈‍⬛', 130, 168, 54), cember(130, 168, 35, KR, 6)),
  assumption: p(4, e('🎁', 78, 160, 78), balon(168, 84, 'It\'s a bike!', 20), e('🤔', 192, 172, 66), yaz('not sure', 78, 222, 19, KR)),
  perspective: p(5, yaz('6', 130, 148, 92, KR), e('🧍', 130, 206, 42), e('🧍‍♂️', 130, 58, 36), yaz('"six"', 58, 200, 23, K1), yaz('"nine"', 202, 72, 23, K1), e('👀', 206, 196, 36)),
  insight: p(1, e('🧠', 96, 142, 92), e('💡', 186, 78, 68), yaz('Aha!', 186, 168, 36, KR), ok(130, 112, 156, 94, SR, 7)),
  awareness: p(2, e('🎗️', 130, 126, 88), e('🔔', 62, 92, 46), e('👁️', 198, 92, 46), yaz('I know about it', 130, 212, 21, MV)),
  perception: p(3, ...[[78, 130, 22, 1], [184, 130, 22, 0]].flatMap(([x, y, r, b]) => [top(x, y, r, KR), ...Array.from({ length: b ? 5 : 7 }, (_, i) => { const a = i * Math.PI * 2 / (b ? 5 : 7), R = b ? 44 : 32; return top(x + Math.cos(a) * R, y + Math.sin(a) * R, b ? 17 : 8, '#8a94c8'); })]), yaz('same size?', 130, 216, 24, K1)),
  intention: p(4, e('🎯', 176, 102, 76), e('🧑', 66, 158, 66), balon(88, 74, 'I will do it', 18), ok(100, 142, 136, 122, KR, 8), yaz('my plan', 172, 192, 23, MV)),
});
void GR; void AH; void tik; void kir; void sat; void srl; void cember;
