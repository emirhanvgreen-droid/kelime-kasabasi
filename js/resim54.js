// 54. bölümün kelime resimleri: sıfatlar ve derece zarfları
import { resimEkle } from './resim.js';
import { p, e, yaz, blk, ok, cember, K1, KR, YS, SR, MV, GR, sat, tik, kir } from './rkit.js';

const cz = (L, c, w = 8) => g => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); L.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
const cub = (x, h, c) => blk(x, 192 - h, 36, h, c, 3);
resimEkle({
  fundamental: p(1, blk(46, 168, 168, 30, '#8a8a94', 3), blk(66, 128, 128, 36, '#e8a86a', 3), blk(86, 92, 88, 32, '#f0c88a', 3), ok(220, 120, 220, 164, KR, 8), yaz('the base', 126, 190, 22, '#ffffff'), yaz('Nothing stands without it', 130, 222, 16, KR)),
  genuine: p(2, e('💎', 84, 122, 82), tik(84, 190, 18), e('🪟', 188, 122, 56), kir(188, 190, 14), yaz('real', 84, 76, 26, YS), yaz('just glass', 188, 76, 20, KR)),
  harsh: p(3, e('🌬️', 66, 104, 66), e('❄️', 124, 86, 36), e('❄️', 116, 140, 36), e('🥶', 190, 132, 86), yaz('-30°', 80, 194, 38, MV)),
  inevitable: p(4, e('👶', 48, 162, 40), ok(70, 162, 84, 162, GR, 5), e('🧑', 108, 156, 52), ok(134, 162, 148, 162, GR, 5), e('👴', 178, 150, 62), yaz('nobody can stop it', 130, 220, 20, KR), e('⏳', 218, 92, 44)),
  initial: p(5, sat(44, 84, 172, 92), yaz('A', 84, 150, 62, KR), yaz('nna', 148, 150, 52, '#b8bcc8'), yaz('first letter', 130, 212, 26, KR)),
  mutual: p(1, e('🧑', 62, 136, 74), e('👩', 198, 136, 74), ok(102, 112, 158, 112, YS, 8), ok(158, 150, 102, 150, MV, 8), e('❤️', 130, 84, 36)),
  numerous: p(2, ...Array.from({ length: 15 }, (_, i) => e('🐜', 54 + (i % 5) * 38, 96 + Math.floor(i / 5) * 42, 34)), yaz('so many!', 130, 220, 26, KR)),
  objective: p(3, e('⛰️', 120, 152, 104), e('🚩', 128, 82, 48), e('🧗', 62, 182, 40), yaz('our goal', 198, 96, 24, KR)),
  outstanding: p(4, yaz('7', 62, 158, 44, '#b8bcc8'), yaz('8', 104, 158, 44, '#b8bcc8'), yaz('10', 168, 158, 78, YS), e('🏆', 210, 92, 52), yaz('the best of all', 130, 214, 22, YS)),
  profound: p(5, blk(40, 84, 52, 116, '#8a6a48', 2), blk(168, 84, 52, 116, '#8a6a48', 2), blk(92, 84, 76, 116, '#1a1420', 2), ok(130, 96, 130, 186, '#ffffff', 7), yaz('so deep', 130, 222, 26, K1)),
  prominent: p(1, blk(56, 62, 38, 138, '#9a9f8c', 3), blk(94, 108, 82, 34, '#c87a4a', 4), ok(220, 86, 184, 112, KR, 8), yaz('it sticks out', 158, 180, 22, KR)),
  rational: p(2, e('🧠', 74, 126, 78), ok(118, 126, 142, 126, MV, 8), sat(150, 72, 74, 112), yaz('1 + 1', 187, 108, 24, K1), yaz('= 2', 187, 140, 28, YS), yaz('think first', 130, 220, 25, MV)),
  relevant: p(3, e('🧁', 64, 120, 58), e('🥚', 148, 96, 40), tik(190, 92, 14), e('🥛', 148, 142, 40), tik(190, 140, 14), e('🧦', 148, 188, 40), kir(190, 188, 12), yaz('recipe', 64, 184, 24, K1)),
  remarkable: p(4, e('🐕', 82, 148, 78), e('🛹', 82, 192, 46), e('🤩', 190, 124, 74), yaz('Wow! Look!', 130, 78, 27, KR)),
  reasonable: p(5, e('🍎', 68, 112, 52), yaz('1 €', 68, 178, 34, YS), tik(112, 168, 15), e('🍎', 180, 112, 52), yaz('900 €', 180, 178, 30, KR), kir(222, 128, 13)),
  significant: p(1, cub(66, 30, MV), cub(150, 108, YS), ok(108, 168, 146, 104, KR, 9), yaz('a big change', 130, 218, 24, KR)),
  slight: p(2, cub(66, 76, MV), cub(150, 84, YS), yaz('just a little', 130, 218, 24, MV), e('🤏', 214, 96, 44)),
  stable: p(3, ...[[150, 84, '#8a8f80'], [118, 64, '#9a9f8c'], [90, 46, '#b0b4a2']].map(([y, w, c]) => blk(130 - w, y, w * 2, 28, c, 8)), e('🐤', 130, 72, 34), blk(40, 180, 180, 12, '#7a5a3a', 2), yaz('it won\'t fall', 130, 220, 24, YS)),
  steady: p(4, cz([[40, 130], [62, 130], [72, 96], [84, 162], [94, 130], [112, 130], [122, 96], [134, 162], [144, 130], [162, 130], [172, 96], [184, 162], [194, 130], [222, 130]], KR, 6), yaz('always the same', 130, 210, 24, K1), e('🥁', 130, 76, 36)),
  subsequent: p(5, sat(36, 96, 50, 62), yaz('1', 61, 140, 34, '#b8bcc8'), ok(90, 126, 104, 126, MV, 7), sat(108, 96, 50, 62), yaz('2', 133, 140, 34, KR), ok(162, 126, 176, 126, MV, 7), sat(180, 96, 50, 62), yaz('3', 205, 140, 34, KR), yaz('what comes after', 130, 210, 23, KR)),
  substantial: p(1, e('🍗', 66, 120, 58), e('🥔', 126, 110, 46), e('🥗', 184, 122, 58), e('🍞', 88, 172, 48), e('🍲', 158, 172, 56), yaz('a big meal', 130, 224, 24, YS)),
  sufficient: p(2, e('🔋', 74, 130, 78), yaz('we need 5', 184, 104, 24, K1), yaz('we have 6', 184, 144, 24, YS), tik(184, 182, 20)),
  superior: p(3, e('🚲', 72, 168, 62), e('🏎️', 176, 132, 88), ok(108, 150, 130, 138, YS, 8), e('🥇', 196, 80, 44), yaz('better than', 120, 218, 24, YS)),
  tremendous: p(4, e('💥', 130, 128, 128), yaz('BOOM!', 130, 142, 40, '#ffffff'), yaz('huge and strong', 130, 222, 22, KR)),
  ultimate: p(5, cz([[38, 186], [88, 186], [88, 154], [138, 154], [138, 122], [188, 122]], GR, 8), e('🏁', 204, 92, 58), e('🧗', 66, 158, 36), yaz('the last goal', 120, 218, 24, KR)),
  unique: p(1, ...[0, 1, 2, 3, 4, 5].map(i => e(i === 2 ? '🦄' : '🐴', 74 + (i % 3) * 56, 110 + Math.floor(i / 3) * 58, 44)), yaz('only one!', 130, 216, 27, KR)),
  urgent: p(2, e('🚑', 96, 148, 92), e('🚨', 190, 92, 54), yaz('NOW!', 190, 168, 38, KR)),
  vague: p(3, g => { g.save(); g.filter = 'blur(7px)'; e('🚲', 130, 128, 104)(g); g.restore(); }, yaz('Is it a... hmm?', 130, 212, 26, GR), e('🤷', 212, 92, 44)),
  valid: p(4, e('🎫', 88, 120, 84), yaz('2030', 88, 186, 30, YS), tik(150, 180, 17), sat(168, 86, 58, 50), yaz('1990', 197, 118, 20, '#a8b0c0'), kir(197, 166, 13)),
  vast: p(5, blk(30, 128, 200, 76, '#e8c878', 2), e('☀️', 196, 84, 42), e('🐪', 92, 156, 26), cz([[36, 196], [224, 196]], KR, 4), yaz('no end!', 130, 222, 24, KR)),
  vital: p(1, e('🫀', 82, 126, 86), e('💧', 184, 104, 56), yaz('no water,', 184, 166, 22, KR), yaz('no life', 184, 192, 22, KR)),
  widespread: p(2, e('🗺️', 130, 128, 128), ...[[84, 110], [112, 140], [136, 104], [162, 138], [184, 112], [98, 164], [172, 168]].map(([x, y]) => g => { g.fillStyle = 'rgba(232,54,43,.8)'; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }), yaz('everywhere', 130, 222, 26, KR)),
  approximately: p(3, e('🫙', 82, 130, 92), yaz('98? 103?', 186, 104, 24, GR), yaz('about', 186, 144, 26, K1), yaz('100', 186, 184, 42, YS)),
  relatively: p(4, e('🐘', 190, 130, 88), e('🐕', 110, 164, 46), e('🐜', 54, 182, 22), yaz('The dog is small...', 120, 78, 19, MV), yaz('...next to him', 120, 220, 20, MV)),
  significantly: p(5, cz([[44, 186], [110, 178], [134, 96], [214, 76]], YS, 10), cz([[40, 62], [40, 196], [222, 196]], K1, 5), yaz('much, much more', 130, 222, 21, YS)),
  slightly: p(1, blk(70, 96, 42, 98, MV, 3), blk(150, 88, 42, 106, YS, 3), cz([[60, 92], [204, 92]], KR, 3), yaz('+ 1 cm', 130, 78, 24, KR), yaz('a bit', 130, 220, 26, MV)),
  considerably: p(2, e('🏠', 62, 168, 50), e('🏢', 176, 132, 116), ok(92, 160, 118, 148, YS, 8), yaz('a lot bigger', 130, 222, 24, YS)),
  entirely: p(3, cember(100, 130, 56, '#d8dce4', 24), cember(100, 130, 56, YS, 24), yaz('100%', 100, 141, 30, YS), yaz('all', 200, 120, 32, K1), yaz('of it', 200, 156, 32, K1)),
  barely: p(4, e('🏃', 74, 138, 78), e('🚪', 184, 124, 86), ok(216, 74, 196, 92, KR, 6), yaz('just in time!', 130, 218, 26, KR), e('😮‍💨', 124, 88, 36)),
});
void SR;
