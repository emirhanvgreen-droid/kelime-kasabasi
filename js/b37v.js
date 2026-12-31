// 37. bölümün bilgileri: Uçan Stadyum, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 37,
  bolge: { stat37g: {
    n: 37, ad: 'Uçan Stadyum', E: 46, R: 120, mini: '#e86a4a', duvar: '#c8c0b0', acik: 'kamp37', cikYazi: 'Kasabaya dön', hosgeldin: ['The Flying Stadium', 'Uçan Stadyum. Bulutların üstünde bir turnuva şehri'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(z, x); return d < 46 ? 0 : -(d - 46) * .5 + Math.sin(a * 9) * 1.4 * Math.min(1, (d - 46) / 8); },
    renk(c, x, z, y, e, r) { const d = Math.hypot(x, z); c.set(d < 49 ? '#d8b088' : '#ffffff'); c.offsetHSL(0, 0, (r - .5) * .03); },
    sky: ['stsky37', { top: '#2a78d8', bot: '#e8f4ff', fog: '#e4f0fa', sun: '#fff4dc', si: 2.3, amb: '#ffffff', gr: '#c0c8d8', ai: 1.7, el: .8, az: .4, night: 0, fn: 60, ff: 230 }],
    kapi: { x: 88, z: 78, r: 3.4, a: PI, on: 3.8, sabit: 1, yer: 'bilet37y', en: 'The ticket gate', yazi: 'Biletini okut ve gir', yaz: 7, donus: ['Back in town', 'Kasabadasın. Kulaklarında hâlâ tezahürat var'], kapali: ['No ticket', 'Biletin yok. Önce Koa ile konuş'], nerede: 'Kasabanın doğusundaki turnike kapısından ya da haritadan git.', post: [[-2.6, 0, .8, 6], [2.6, 0, .8, 6]] },
    yerler: { bkap37: ['The ticket gate', 0, 37, 0], su37y: ['The water track', 16, 17, PI / 2], hayvan37y: ['The animal park', -19, 15, -PI / 2], bilim37y: ['The science hall', 24, -8, PI / 2], gosteri37y: ['The big stage', -24, -9, -PI / 2], final37y: ['The big stadium', 0, -19, PI] },
    harita: { bkap37: [0, 6], su37y: [6, 3], hayvan37y: [-6, 3], bilim37y: [6, -2], gosteri37y: [-6, -2], final37y: [0, -5] },
    env: [['wind', 0, 7]],
  } },
  nerede: { bilet37y: 'kasabanın doğusundaki turnike kapısının önünde', su37y: 'Uçan Stadyum\'da, su parkurunun önünde', hayvan37y: 'hayvan parkının girişinde', bilim37y: 'bilim salonunun önünde', gosteri37y: 'büyük sahnenin önünde', final37y: 'büyük stadyumun kapısında' },
  ik: { bm37: '<path d="M4 6c8-3 15 3 16 14-1 1-3 1-4 0-1-7-6-11-12-11-1-1-1-2 0-3z"/>', hedef37: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>', robot37: '<path d="M6 9h12v9H6zM12 5v4M9 13h.1M15 13h.1M10 16h4M3 12v3M21 12v3"/>' },
  sarki: [['stadyum', 'Turnuva Marşı', 'Alkışlı, coşkulu bir stadyum marşı']], sarkiYer: { stat37g: 'stadyum' },
  sand: [[1186, 21016], [1216, 20986]],
  rozet: [['final37', 'Turnuva şampiyonu', '37. bölümü tamamla, Dokuz Numara\'yı takıma al', K => K.gorev.final37], ['bume37', 'Keskin göz', 'Bumerangla yüksekte kalmış 12 şeyi indir', K => Object.keys(K.bume37 || {}).length >= 12]],
  toyun: [['tahta37', 'hedef37', 'Hareketli tahtalar', 'Bumerangı doğru resimli tahtaya at', 'kamp37'], ['tasi37', 'bm37', 'Getir bakalım', 'Bumerangla doğru resmi kendine getir', 'su37']],
  yeni3: { tahta37: ['bkap37', 'koa'], tasi37: ['gosteri37y', 'dokuz'] },
  kisi: [
    ['koa', 'bkap37', 'tahta37', 'Warm up! I had been sleeping for ten hours, and I am still faster than you.', 'Isın! On saattir uyuyordum ve hâlâ senden hızlıyım.', 'Hit the board with the right picture!', 'Doğru resimli tahtayı vur!', 'Good arm! You can stay in my team.', 'Kolun iyi! Takımımda kalabilirsin.'],
    ['dokuz', 'gosteri37y', 'tasi37', 'I am learning to be myself. It is very difficult.', 'Kendim olmayı öğreniyorum. Çok zor.', 'Bring me the right picture. I won\'t copy you this time.', 'Bana doğru resmi getir. Bu sefer seni taklit etmem.', 'I laughed! Did you hear that? It was my own laugh.', 'Güldüm! Duydun mu? Bu benim kendi gülüşümdü.'],
    ['melo', 'sahne36y', 'kurbaga36', 'The turtle has moved again. Now we have a better view.', 'Kaplumbağa yine yürüdü. Artık manzaramız daha güzel.', 'Bring me the frog with the right picture!', 'Bana doğru resimli kurbağayı getir!', 'Bravo, maestro!', 'Bravo maestro!'],
    ['ode', 'bkap36', 'nota36', 'I wrote a poem about sport. It is very short. I got tired.', 'Spor hakkında bir şiir yazdım. Çok kısa. Yoruldum.', 'Jump, and catch the note with the right picture.', 'Zıpla ve doğru resimli notayı yakala.', 'Lovely! That was better than my poem.', 'Harika! Şiirimden daha iyiydi.'],
  ],
  sapka: [['bant37', 'Şampiyon bandı', 360], ['robot37', 'Robot kaskı', 720]], arac: [['*skor37', 'Kupa araba', 2700]],
  wear: {
    bant37: b => { b.cyl(0, -.04, 0, .3, .1, '#ff5a4a', 24).cyl(0, -.015, 0, .305, .03, '#ffffff', 24).cyl(0, .015, .31, .06, .02, '#ffcf2e', 12).add(G.cone(3), 0, .22, -.02, .1, .3, .03, '#ff8a3a', 0, 0); },
    robot37: b => { b.box(0, -.12, 0, .56, .44, .54, '#c8d0dc', 0, 0).box(0, .32, 0, .4, .06, .4, '#8a94a8', 0, 0).cyl(0, .38, 0, .02, .2, '#4a5068', 6).sph(0, .62, 0, .06, .06, .06, '#ff5a4a', 9, 7); for (const s of [-1, 1]) b.add(G.cyl(12, 1), s * .31, .08, 0, .1, .07, .1, '#ffcf2e', 0, 0, PI / 2); b.box(0, .2, .28, .4, .05, .02, '#6af0ff', 0, 0); },
  },
  giysi: [['g_forma37', 'ust', 'team shirt', 'takım forması', 230, { c: '#ff5a4a' }], ['g_esof37', 'alt', 'track trousers', 'eşofman altı', 210, { c: '#22305a' }], ['g_kosu37', 'ayak', 'running shoes', 'koşu ayakkabısı', 280, { c: '#4aff9a' }]],
  esyaYap: {
    kupar37: b => { b.box(0, 0, 0, 1.5, 2, .4, '#8a5a34', 0, 0).box(0, .1, .03, 1.36, .8, .36, '#5a3a20', 0, 0).box(0, 1.04, .03, 1.36, .84, .36, '#5a3a20', 0, 0); for (let i = 0; i < 6; i++) { const x = -.44 + (i % 3) * .44, y = .12 + Math.floor(i / 3) * .94; b.cyl(x, y, .12, .1, .08, '#22242c', 12).cyl(x, y + .08, .12, .03, .16, '#ffcf5a', 8).cyl(x, y + .24, .12, .12, .22, ['#ffd94a', '#e8ecf4', '#d8904a'][i % 3], 14, 1.5); } },
    hedef37: b => { b.box(-.4, 0, -.1, .08, 1.8, .08, '#8a5a34', 0, -.08).box(.4, 0, -.1, .08, 1.8, .08, '#8a5a34', 0, -.08).add(G.cyl(28, 1), 0, 1.2, 0, .62, .12, .62, '#ffffff', 0, PI / 2 - .08).add(G.cyl(28, 1), 0, 1.2, .04, .46, .08, .46, '#e2352c', 0, PI / 2 - .08).add(G.cyl(28, 1), 0, 1.2, .07, .28, .08, .28, '#ffffff', 0, PI / 2 - .08).add(G.cyl(20, 1), 0, 1.2, .1, .12, .08, .12, '#e2352c', 0, PI / 2 - .08); },
  },
  esya: [['kupar37', '*kupar37', 'trophy cabinet', 'kupa dolabı', 480, 11.4, -5.4, 0, 1, 0, .8, .3], ['hedef37', '*hedef37', 'target board', 'hedef tahtası', 300, 13.4, -5.4, 0, 1, 0, .5, .4]],
  kadro: {
    koa: { m: 'woman-b', s: .96, skin: '#a86a42', hair: '#22242c', brow: '#16161e', c: { White: '#ff5a4a', Grey: '#22305a', Hair_Blond: '#22242c', Hair_Brown: '#32343e', Orange: '#ffffff' }, w: ['bant37'], ad: 'Koa' },
    dokuz: { m: 'casual-man', s: .9, skin: '#c8d0dc', hair: '#8a94a8', brow: '#4a5068', c: { Red_Dark: '#8a94b8', LightBlue: '#5a6488', LightBrown: '#ffcf2e', White: '#e8ecf4' }, w: ['robot37'], ad: 'Number Nine' },
  },
  ani: [],
  sahne(y, K1) { if (K1.su37) y('koa', 'su37y', 2.6, 0); if (K1.final37) y('dokuz', 'final37y', -2.6, 1); },
};
void TAU;
