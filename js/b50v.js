// 50. bölümün bilgileri: Dönen Şehir, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';

const PI = Math.PI;
export default {
  n: 50,
  bolge: { donen50g: {
    n: 50, ad: 'Dönen Şehir', E: 46, R: 120, mini: '#f4b8a8', duvar: '#ffffff', acik: 'ev50', cikYazi: 'Kasabaya dön', hosgeldin: ['The Turning City', 'Evler ağır ağır dönüyor. Kimse şaşırmıyor'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z); return d < 47 ? 0 : -Math.min(26, (d - 47) * 2.4); },
    renk(c, x, z, y, e, r) { if (Math.hypot(x, z) < 47) c.set('#f4c8b0'); else c.set('#d89a9a'); c.offsetHSL(0, 0, (r - .5) * .04); },
    sky: ['dnsky50', { top: '#6ab8e8', bot: '#ffe8d0', fog: '#fbdcc8', sun: '#fff4dc', si: 2.1, amb: '#fff4f0', gr: '#d8a8a0', ai: 1.8, el: .9, az: .5, night: 0, fn: 55, ff: 210 }],
    kapi: { x: -140, z: -18, r: 3.4, a: 0, on: 3.8, sabit: 1, yer: 'ev50y', en: 'The turning door', yazi: 'Dönen kapıdan geç', yaz: 6, donus: ['The door stops turning', 'Kasabadasın. Yer yine aşağıda'], kapali: ['The door turns too fast', 'Kapı çok hızlı dönüyor. Önce Olive Turner ile konuş'], nerede: 'Kasabadaki dönen kapıdan ya da haritadan git.', post: [[-2.6, .2, .6, 5], [2.6, .2, .6, 5]] },
    yerler: { ev50y: ['The upside down house', 0, 37, 0], kup50y: ['The cube square', 16, 17, PI / 2], pizza50y: ['Otis\'s pizza', -19, 15, -PI / 2], kule50y: ['The still tower', 24, -8, PI / 2], depo50y: ['The storeroom', -24, -9, -PI / 2], kalp50y: ['The heart', 0, -19, PI] },
    harita: { ev50y: [0, 6], kup50y: [6, 3], pizza50y: [-6, 3], kule50y: [6, -2], depo50y: [-6, -2], kalp50y: [0, -5] },
    env: [['wind', 0, 1.6], ['window', 0, .8]],
  } },
  nerede: { ev50y: 'ters evin önünde', kup50y: 'küp meydanında', pizza50y: 'Otis\'in pizzacısında', kule50y: 'dönmeyen kulenin dibinde', depo50y: 'deponun önünde', kalp50y: 'şehrin kalbinde' },
  ik: { sol50: '<path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M7.4 1.6L6.6 6l4.4.8"/><path d="M9.5 9.5h5v5h-5z"/>', sag50: '<path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M16.6 1.6l.8 4.4-4.4.8"/><path d="M9.5 9.5h5v5h-5z"/>' },
  sarki: [['donen', 'Yukarısı Neresi', 'Şıkır şıkır, şakacı bir müzik kutusu']], sarkiYer: { donen50g: 'donen' },
  sand: [[1186, 28816], [1216, 28786]],
  rozet: [['kalp50', 'Dört pencere', '50. bölümü tamamla, şehrin kalbine pencere tak', K => K.gorev.kalp50], ['don50', 'Kutu çözücü', '12 kaplumbağayı dönen kutusundan çıkar', K => Object.keys(K.don50 || {}).length >= 12]],
  toyun: [['zar50', 'sag50', 'Odayı çevir', 'Odayı çevir, doğru resme dokun', 'ev50'], ['gulle50', 'sol50', 'Topu düşür', 'Topu doğru resmin deliğine düşür', 'kup50']],
  yeni3: { zar50: ['ev50y', 'olive50'], gulle50: ['pizza50y', 'otis50'] },
  kisi: [
    ['olive50', 'ev50y', 'zar50', 'My soup is in a bowl now, dear. On a table. On the floor. I keep looking at it.', 'Çorbam artık kasede canım. Masada. Yerde. Durup durup ona bakıyorum.', 'Turn the room, and touch the right picture!', 'Odayı çevir ve doğru resme dokun!', 'Smoothly done, dear!', 'Ne yumuşak çevirdin canım!'],
    ['otis50', 'pizza50y', 'gulle50', 'Every pizza is on time now. It is a little boring. The duck drives.', 'Artık her pizza zamanında gidiyor. Biraz sıkıcı. Ördek sürüyor.', 'Drop the ball onto the right picture!', 'Topu doğru resme düşür!', 'Hot and on time!', 'Sıcak ve tam vaktinde!'],
    ['moth49', 'liman49y', 'fener49', 'I followed a thread across three streets. It went up. Threads shouldn\'t go up, kid.', 'Bir ipi üç sokak boyunca izledim. Yukarı gidiyordu. İpler yukarı gitmez evlat.', 'Shine the lamp on the right picture!', 'Lambayı doğru resme tut!', 'Case closed, kid.', 'Dava kapandı evlat.'],
    ['grin49', 'tiyatro49y', 'yalan49', 'I did a show with no smile, and people laughed more. Isn\'t that funny? It is, darling.', 'Gülümsemesiz bir gösteri yaptım, insanlar daha çok güldü. Komik değil mi? Komik canım.', 'Run through the right door before the lies come!', 'Yalanlar gelmeden doğru kapıdan geç!', 'Honestly? Wonderful.', 'Dürüst olayım mı? Harika.'],
  ],
  sapka: [['lamba50', 'Baş aşağı lamba', 500], ['pizza50s', 'Pizza şapka', 520]], arac: [['*kup50', 'Küp araba', 4200]],
  wear: {
    lamba50: b => { b.cyl(0, .02, 0, .2, .1, '#c89a3a', 16).cyl(0, .1, 0, .04, .36, '#c89a3a', 8).cyl(0, .4, 0, .22, .34, '#ffb0a0', 20, .4).cyl(0, .41, 0, .17, .3, '#fff4c8', 16, .3); for (let i = 0; i < 9; i++) b.sph(Math.sin(i * .7) * .37, .72, Math.cos(i * .7) * .37, .03, .06, .03, '#ffffff', 6, 5); },
    pizza50s: b => { b.cyl(0, .04, 0, .5, .07, '#e0a050', 26).cyl(0, .1, 0, .43, .04, '#ffd24a', 24); for (let i = 0; i < 7; i++) b.cyl(Math.sin(i * 2.4) * (.12 + i * .035), .13, Math.cos(i * 2.4) * (.12 + i * .035), .08, .03, '#d8402a', 12); for (let i = 0; i < 6; i++) b.sph(Math.sin(i * 1.9 + 1) * .3, .15, Math.cos(i * 1.9 + 1) * .3, .05, .02, .03, '#4aa84a', 7, 4); },
  },
  giysi: [['g_kurye50', 'ceket', 'courier jacket', 'kurye ceketi', 490, { c: '#ff8a5a', yaka: '#ffffff' }], ['g_ters50', 'ust', 'upside down shirt', 'ters tişört', 260, { c: '#8ad8d0' }], ['g_miknat50', 'ayak', 'sticky shoes', 'yapışkan ayakkabı', 240, { c: '#c86ad8' }]],
  esyaYap: {
    masa50: b => { b.box(0, 1.9, 0, 1.5, .1, 1, '#c8844a', 0, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) b.box(x * .66, 2, z * .42, .09, .7, .09, '#8a5a34', 0, 0); b.cyl(0, 1.76, 0, .22, .14, '#ffffff', 16).cyl(0, 1.75, 0, .18, .02, '#ff9a4a', 14); b.cyl(0, 0, 0, .05, 1.9, '#d8dce4', 7).cyl(0, 0, 0, .5, .08, '#8a94a8', 20); },
    muzkutu50: b => { b.box(0, 0, 0, .9, .5, .7, '#e86a8a', 0, 0).box(0, .5, 0, .96, .07, .76, '#ffcf5a', 0, 0).box(0, .9, -.34, .96, .74, .07, '#e86a8a', -.0, 0); b.cyl(0, .57, 0, .22, .05, '#ffcf5a', 18).box(-.16, .62, -.1, .34, .34, .34, '#8ad8d0', .5, 0).box(.5, .2, 0, .2, .05, .05, '#c89a3a', 0, 0).sph(.64, .22, 0, .07, .07, .07, '#ffffff', 8, 6); },
  },
  esya: [['masa50', '*masa50', 'upside down table', 'ters masa', 320, 48, 14, 0, 1, 0, .8, .6], ['muzkutu50', '*muzkutu50', 'music box', 'müzik kutusu', 360, 51, 14, 0, 1, 0, .5, .5]],
  kadro: {
    olive50: { m: 'woman-a', s: .98, skin: '#eac8b0', hair: '#e8e8f0', brow: '#c8c8d4', c: { White: '#f4b8c8', Red: '#c86a8a', Blue: '#8a6ab8', Yellow: '#ffe0a0' }, w: ['lamba50'], ad: 'Olive Turner' },
    otis50: { m: 'hoodie-man', s: 1.02, skin: '#9a6a4a', hair: '#2a1a14', brow: '#2a1a14', c: { White: '#ffffff', Black: '#3a3a4a', Grey: '#ff8a5a', Blue: '#4a90c8', Red: '#ff8a5a', Green: '#ff8a5a' }, w: ['pizza50s'], ad: 'Otis' },
  },
  ani: [],
  sahne(y, K1) { if (K1.kalp50) { y('otis50', 'kalp50y', 2.6, 0); y('olive50', 'kule50y', 2.6, 1); } },
};
