// 38. bölümün bilgileri: Karalama Defteri, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 38,
  bolge: { defter38g: {
    n: 38, ad: 'Karalama Defteri', E: 46, R: 120, mini: '#f4f4ee', duvar: '#5a7ad8', acik: 'kayit38', cikYazi: 'Kasabaya dön', hosgeldin: ['The Notebook', 'Karalama Defteri. Burada her şey kalemle çizilmiş'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(z, x); return d < 46 ? 0 : (d - 46) * .16 + Math.sin(a * 6 + d * .1) * 1.6 * Math.min(1, (d - 46) / 10); },
    renk(c, x, z, y, e, r) { c.set(Math.abs(((z % 5) + 5) % 5 - 2.5) < .5 ? '#c4d8f4' : '#fbfaf2'); c.offsetHSL(0, 0, (r - .5) * .015); },
    sky: ['dfsky38', { top: '#dfe8f8', bot: '#fffdf4', fog: '#faf8ee', sun: '#fffaf0', si: 2, amb: '#ffffff', gr: '#d8d8e4', ai: 2, el: .9, az: .5, night: 0, fn: 55, ff: 210 }],
    kapi: { x: 34, z: -90, r: 3.4, a: 0, on: 3.6, sabit: 1, yer: 'defter38y', en: 'The giant notebook', yazi: 'Defterin içine atla', yaz: 7, donus: ['Back in town', 'Kasabadasın. Üstünde biraz mürekkep var'], kapali: ['The page is empty', 'Sayfa boş. Önce Karala ile konuş'], nerede: 'Kasabanın güneyindeki dev defterden ya da haritadan git.', post: [[-1.8, -.4, 1, 5], [1.8, -.4, 1, 5]] },
    yerler: { bkap38: ['Page one', 0, 37, 0], vadi38y: ['Doodle Valley', 16, 17, PI / 2], makine38y: ['Paper Town', -19, 15, -PI / 2], otel38y: ['The Ink Hotel', 24, -8, PI / 2], banka38y: ['The colour bank', -24, -9, -PI / 2], son38y: ['The last page', 0, -19, PI] },
    harita: { bkap38: [0, 6], vadi38y: [6, 3], makine38y: [-6, 3], otel38y: [6, -2], banka38y: [-6, -2], son38y: [0, -5] },
    env: [['wind', 0, 4]],
  } },
  nerede: { defter38y: 'kasabanın güneyindeki dev defterin önünde', vadi38y: 'Karalama Defteri\'nde, vadinin başında', makine38y: 'Kağıt Kasaba\'nın girişinde', otel38y: 'Mürekkep Oteli\'nin önünde', banka38y: 'renk bankasının önünde', son38y: 'son sayfaya giden yolda' },
  ik: { tp38: '<circle cx="12" cy="12" r="9"/><path d="M5 8c4 3 10 3 14 0M4 14c5-3 11-3 16 0M12 3c-3 6-3 12 0 18"/>', hz38: '<path d="M13 2L5 13h6l-1 9 9-12h-6z"/>', ogr38: '<path d="M6 2v6l-2 2h9l-2-2V2M7 10v3M11 10v3M4 16h12v5H4z"/>', kalem38: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>' },
  sarki: [['karala', 'Kağıttan Dünya', 'Zıpır, komik bir çizgi film ezgisi']], sarkiYer: { defter38g: 'karala' },
  sand: [[1186, 21616], [1216, 21586]],
  rozet: [['silgi38', 'Güzel hatalar', '38. bölümü tamamla, Silgi ile arkadaş ol', K => K.gorev.silgi38], ['top38', 'Yuvarlanan top', 'Kağıt top olup 12 kuleyi devir', K => Object.keys(K.top38 || {}).length >= 12]],
  toyun: [['bow38', 'tp38', 'Top ve kuleler', 'Doğru resimli kuleye yuvarlan', 'kayit38'], ['serit38', 'hz38', 'Üç şeritli yol', 'Yuvarlanırken doğru kapıdan geç', 'vadi38']],
  yeni3: { bow38: ['bkap38', 'karala'], serit38: ['vadi38y', 'silgi38k'] },
  kisi: [
    ['karala', 'bkap38', 'bow38', 'I drew some towers. They are a bit crooked. Like me.', 'Birkaç kule çizdim. Biraz yamuklar. Benim gibi.', 'Roll into the tower with the right picture!', 'Doğru resimli kuleye yuvarlan!', 'Boom! Now I can draw better ones.', 'Bum! Şimdi daha iyilerini çizebilirim.'],
    ['silgi38k', 'vadi38y', 'serit38', 'I am not removing anything today. I am only watching.', 'Bugün hiçbir şey silmiyorum. Yalnızca izliyorum.', 'Roll through the gate with the right picture.', 'Doğru resimli kapıdan yuvarlanarak geç.', 'That was not perfect. It was much better than perfect.', 'Kusursuz değildi. Kusursuzdan çok daha iyiydi.'],
    ['koa', 'bkap37', 'tahta37', 'My team is back! Now we have ten players and one robot.', 'Takımım geri döndü! Artık on oyuncumuz ve bir robotumuz var.', 'Hit the board with the right picture!', 'Doğru resimli tahtayı vur!', 'Good arm!', 'Kolun iyi!'],
    ['dokuz', 'gosteri37y', 'tasi37', 'Today I invented a joke. Do you want to hear it? I forgot it.', 'Bugün bir şaka icat ettim. Duymak ister misin? Unuttum.', 'Bring me the right picture.', 'Bana doğru resmi getir.', 'Ha! I remember now. No, I don\'t.', 'Ha! Şimdi hatırladım. Yok, hatırlamadım.'],
  ],
  sapka: [['kalem38', 'Dev kalem şapka', 440], ['kagit38', 'Kağıt gemi şapka', 320]], arac: [['*kagit38', 'Kağıttan araba', 2750]],
  wear: {
    kalem38: b => { b.cyl(0, -.02, 0, .3, .1, '#ff8a9a', 6).cyl(0, .08, 0, .3, .06, '#c8d0dc', 6).cyl(0, .14, 0, .28, .42, '#ffcf2e', 6).add(G.cone(6), 0, .74, 0, .28, .36, .28, '#f0d0a0').add(G.cone(6), 0, .87, 0, .1, .14, .1, '#22242c'); },
    kagit38: b => { b.add(G.cone(4), 0, .16, 0, .44, .36, .2, '#ffffff', PI / 4 * 0).box(0, -.04, 0, .74, .12, .34, '#f4f4ee', 0, 0).box(-.3, .06, 0, .22, .12, .32, '#ffffff', 0, 0, .5).box(.3, .06, 0, .22, .12, .32, '#ffffff', 0, 0, -.5); for (let i = 0; i < 3; i++) b.box(0, .0 + i * .1, .175 - i * .03, .5 - i * .12, .012, .01, '#8ab0e8', 0, 0); },
  },
  giysi: [['g_cizgi38', 'ust', 'striped shirt', 'çizgili tişört', 220, { c: '#e8ecf8' }], ['g_murek38', 'ceket', 'ink jacket', 'mürekkep mavisi ceket', 440, { c: '#2a3a9a', yaka: '#ffffff' }], ['g_kirmizi38', 'ayak', 'red crayon shoes', 'kırmızı boya ayakkabı', 260, { c: '#ff4a3a' }]],
  esyaYap: {
    kalemlik38: b => { b.cyl(0, 0, 0, .5, .8, '#5a7ad8', 24).cyl(0, .8, 0, .54, .06, '#ffffff', 24); [['#ff5a4a', -.2, .1, .1], ['#ffcf2e', .1, -.2, -.08], ['#4fae5a', .24, .14, -.16], ['#8a5ac8', -.06, .24, .04]].forEach(([c, x, z, e]) => { b.box(x, .4, z, .12, 1.2, .12, c, 0, 0, e).add(G.cone(6), x - e * 1.3, 1.68, z, .07, .2, .07, '#f0d0a0'); }); },
    tahta38: b => { b.box(0, .5, 0, 1.7, 1.2, .1, '#8a5a34', 0, 0).box(0, .57, .03, 1.56, 1.06, .08, '#2f6a4a', 0, 0); for (const s of [-1, 1]) b.box(s * .7, 0, -.1, .08, 1.8, .08, '#8a5a34', 0, .06); b.box(0, .46, .12, 1.4, .05, .14, '#a8743f', 0, 0).box(-.3, .51, .12, .2, .04, .05, '#ffffff', .3, 0).add(G.tor(.1), -.4, 1.15, .08, .2, .2, .2, '#ffffff').box(.3, 1.1, .08, .5, .03, .01, '#ffe06a', 0, 0, .3).box(.3, .9, .08, .5, .03, .01, '#ff9ab0', 0, 0, -.2); },
  },
  esya: [['kalemlik38', '*kalemlik38', 'giant pencil pot', 'dev kalemlik', 260, 11.4, -8.4, 0, 1, 0, .5, .5], ['tahta38', '*tahta38', 'blackboard', 'kara tahta', 320, 13.4, -8.4, 0, 1, 0, .8, .3]],
  kadro: {
    karala: { m: 'casual-man', s: .8, skin: '#ffffff', hair: '#22242c', brow: '#16161e', c: { Red_Dark: '#ffffff', LightBlue: '#22242c', LightBrown: '#e8e8f0', White: '#ffffff' }, w: ['kalem38'], ad: 'Scribble' },
    murekkep: { m: 'woman-b', s: 1.02, skin: '#8aa0e8', hair: '#1a2a7a', brow: '#101a50', c: { White: '#2a3a9a', Grey: '#1a2a7a', Hair_Blond: '#1a2a7a', Hair_Brown: '#22348a', Orange: '#ffffff' }, w: [], ad: 'Madam Ink' },
    silgi38k: { m: 'casual-man', s: .72, skin: '#ffb8c8', hair: '#ff8aa8', brow: '#c84a6a', c: { Red_Dark: '#ff9ab0', LightBlue: '#5a8ad8', LightBrown: '#ffd0d8', White: '#ffffff' }, w: [], ad: 'The Rubber' },
  },
  ani: [],
  sahne(y, K1) { if (K1.vadi38) y('karala', 'vadi38y', 2.6, 0); if (K1.otel38) y('murekkep', 'otel38y', -2.6, 1); if (K1.silgi38) y('silgi38k', 'son38y', 2.6, 2); },
};
void TAU;
