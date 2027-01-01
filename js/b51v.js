// 51. bölümün bilgileri: Kukla Krallığı, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';

const PI = Math.PI;
export default {
  n: 51,
  bolge: { kukla51g: {
    n: 51, ad: 'Kukla Krallığı', E: 46, R: 120, mini: '#c8945a', duvar: '#ffe9c8', acik: 'koy51', cikYazi: 'Kasabaya dön', hosgeldin: ['The Puppet Kingdom', 'Herkesin ipi bulutlara çıkıyor. Oyun yüz yıldır sürüyor'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z); return d < 47 ? 0 : Math.min(9, (d - 47) * .3) + Math.sin(Math.atan2(x, z) * 11) * Math.min(1.6, (d - 47) * .1); },
    renk(c, x, z, y, e, r) { c.set(Math.hypot(x, z) < 47 ? '#c8945a' : ['#8a6a9a', '#9a7aa8', '#7a5a8a'][Math.floor(r * 3)]); c.offsetHSL(0, 0, (r - .5) * .04); },
    sky: ['kksky51', { top: '#5a4a8a', bot: '#ffcf9a', fog: '#e8b89a', sun: '#ffe0b0', si: 2, amb: '#fff0e0', gr: '#a87a5a', ai: 1.9, el: .7, az: .5, night: 0, fn: 50, ff: 190 }],
    kapi: { x: -98, z: -90, r: 3.4, a: 0, on: 3.8, sabit: 1, yer: 'koy51y', en: 'The little theatre', yazi: 'Perdenin arkasına geç', yaz: 6, donus: ['The curtain closes', 'Kasabadasın. Omzundaki ip gitmiş'], kapali: ['The curtain is closed', 'Perde kapalı. Önce Pegs ile konuş'], nerede: 'Kasabadaki küçük tiyatro perdesinden ya da haritadan git.', post: [[-2.9, .2, .6, 5], [2.9, .2, .6, 5]] },
    yerler: { koy51y: ['The puppet village', 0, 37, 0], atolye51y: ['The workshop', 16, 17, PI / 2], sahne51y: ['The long stage', -19, 15, -PI / 2], saray51y: ['The wooden palace', 24, -8, PI / 2], dikis51y: ['The string machine', -24, -9, -PI / 2], son51y: ['The last curtain', 0, -19, PI] },
    harita: { koy51y: [0, 6], atolye51y: [6, 3], sahne51y: [-6, 3], saray51y: [6, -2], dikis51y: [-6, -2], son51y: [0, -5] },
    env: [['wind', 0, 1.6], ['puppet', 0, .8]],
  } },
  nerede: { koy51y: 'kukla köyünün meydanında', atolye51y: 'tahta atölyenin önünde', sahne51y: 'uzun sahnenin yanında', saray51y: 'tahta sarayın kapısında', dikis51y: 'ip makinesinin önünde', son51y: 'son perdenin önünde' },
  ik: { sp51: '<path d="M3 17c4 2.4 14 2.4 18 0"/><path d="M7 17c-1-8 1-10 5-10s6 2 5 10"/><path d="M6.8 13.6c3 1.3 7.4 1.3 10.4 0"/>', ge51: '<path d="M9 5L4 10l5 5"/><path d="M4 10h10a6 6 0 0 1 0 12h-3"/>', oz51: '<path d="M12 2.6l2.6 6 6.4.6-4.8 4.3 1.4 6.4L12 16.6l-5.6 3.3 1.4-6.4L3 9.2l6.4-.6z"/>' },
  sarki: [['kukla', 'Tahta Ayaklar', 'Tıkır tıkır, çarpık bir saray dansı']], sarkiYer: { kukla51g: 'kukla' },
  sand: [[1186, 29416], [1216, 29386]],
  rozet: [['son51', 'Son sayfa', '51. bölümü tamamla, oyunu bitir', K => K.gorev.son51], ['sapka51', 'Herkes olabilen', 'Ödünç şapkayla 12 kayıp düğmeyi bul', K => Object.keys(K.sapka51 || {}).length >= 12]],
  toyun: [['kurba51', 'sp51', 'Kurbağa ol', 'Kurbağa ol, doğru resme zıpla', 'koy51'], ['karga51', 'oz51', 'Karga ol', 'Karga ol, doğru resme uç', 'sahne51']],
  yeni3: { kurba51: ['koy51y', 'pegs51'], karga51: ['sahne51y', 'alder51'] },
  kisi: [
    ['pegs51', 'koy51y', 'kurba51', 'I woke up today and nothing was planned. I walked into a tree. On purpose!', 'Bugün uyandım ve hiçbir şey planlı değildi. Bir ağaca çarptım. Bilerek!', 'Be the frog, and jump to the right picture!', 'Kurbağa ol ve doğru resme zıpla!', 'Above average frog!', 'Ortalamanın üstünde bir kurbağa!'],
    ['alder51', 'sahne51y', 'karga51', 'I said something new this morning. I said "pancakes." I am still shaking.', 'Bu sabah yeni bir şey söyledim. "Krep" dedim. Hâlâ titriyorum.', 'Be the crow, and fly to the right picture!', 'Karga ol ve doğru resme uç!', 'How refreshing!', 'Ne kadar ferahlatıcı!'],
    ['olive50', 'ev50y', 'zar50', 'A puppet came for tea, dear. She asked where my strings were. I said I knit.', 'Çaya bir kukla geldi canım. İplerimin nerede olduğunu sordu. Örgü ördüğümü söyledim.', 'Turn the room, and touch the right picture!', 'Odayı çevir ve doğru resme dokun!', 'Smoothly done, dear!', 'Ne yumuşak çevirdin canım!'],
    ['otis50', 'pizza50y', 'gulle50', 'Big order from a wooden king. He wanted "whatever people have." I like him.', 'Tahta bir kraldan büyük sipariş geldi. "İnsanlar ne yiyorsa ondan" istedi. Onu sevdim.', 'Drop the ball onto the right picture!', 'Topu doğru resme düşür!', 'Hot and on time!', 'Sıcak ve tam vaktinde!'],
  ],
  sapka: [['odunc51', 'Ödünç şapka', 540], ['tac51', 'Tahta taç', 580]], arac: [['*tahta51', 'Tahta at arabası', 4300]],
  wear: {
    odunc51: b => { b.cyl(0, .02, 0, .5, .05, '#7a3a8a', 24).cyl(0, .06, 0, .3, .42, '#8a4a9a', 20, .34).cyl(0, .08, 0, .315, .09, '#ffcf5a', 20); for (const s of [-1, 1]) b.sph(s * .12, .28, .29, .07, .09, .04, '#ffffff', 9, 7).sph(s * .12, .27, .33, .035, .05, .02, '#22161c', 7, 5); b.add(G.cone(7), .28, .44, 0, .05, .4, .05, '#e8483a', 0, 0, -.5); },
    tac51: b => { b.cyl(0, .02, 0, .36, .2, '#c8945a', 20, .38); for (let i = 0; i < 7; i++) b.add(G.cone(4), Math.sin(i * .898) * .36, .32, Math.cos(i * .898) * .36, .1, .26, .1, '#c8945a', i * .898, 0).sph(Math.sin(i * .898) * .36, .47, Math.cos(i * .898) * .36, .045, .045, .045, ['#e8483a', '#4a90e8', '#4ac86a'][i % 3], 8, 6); for (let i = 0; i < 4; i++) b.sph(Math.sin(i * 1.57) * .37, .12, Math.cos(i * 1.57) * .37, .05, .05, .05, '#ffcf5a', 7, 5); },
  },
  giysi: [['g_sahne51', 'ceket', 'stage jacket', 'sahne ceketi', 510, { c: '#a8342a', yaka: '#ffcf5a' }], ['g_dugme51', 'ust', 'button shirt', 'düğmeli gömlek', 260, { c: '#f4e0b8' }], ['g_tahta51', 'ayak', 'wooden shoes', 'tahta ayakkabı', 240, { c: '#c8945a' }]],
  esyaYap: {
    sahne51e: b => { b.box(0, 0, 0, 1.7, .5, .8, '#a8744a', 0, 0).box(-.8, .5, 0, .12, 1.5, .5, '#c8342a', 0, 0).box(.8, .5, 0, .12, 1.5, .5, '#c8342a', 0, 0).box(0, 1.8, 0, 1.8, .3, .6, '#c8342a', 0, 0).box(0, 1.76, .3, 1.8, .08, .06, '#ffcf5a', 0, 0).box(0, .5, -.3, 1.6, 1.4, .05, '#5a4a8a', 0, 0); b.cyl(-.2, .5, 0, .1, .36, '#e86a8a', 10, .06).sph(-.2, .96, 0, .12, .13, .12, '#e8b888', 10, 8).cyl(.25, .5, 0, .11, .4, '#4a90c8', 10, .07).sph(.25, 1.02, 0, .12, .13, .12, '#e8b888', 10, 8); },
    at51: b => { b.sph(0, .9, 0, .3, .3, .56, '#c8945a', 14, 10).box(0, 1, .46, .22, .5, .24, '#c8945a', 0, 0, -.3).box(0, 1.34, .66, .2, .22, .42, '#c8945a', 0, 0); for (const s of [-1, 1]) for (const z of [-.36, .36]) b.cyl(s * .18, .24, z, .06, .5, '#a8744a', 8); for (const s of [-1, 1]) b.add(G.tor(.07, PI), s * .2, .24, 0, .86, .2, .8, '#e8483a', PI / 2, PI); b.box(0, 1.16, 0, .4, .08, .4, '#e8483a', 0, 0); },
  },
  esya: [['sahne51e', '*sahne51e', 'puppet stage', 'kukla sahnesi', 400, 54, 14, 0, 1, 0, .9, .5], ['at51', '*at51', 'rocking horse', 'sallanan at', 340, 57, 14, 0, 1, 0, .5, .9]],
  kadro: {
    pegs51: { m: 'woman-b', s: .84, skin: '#d8a06a', hair: '#e8683a', brow: '#a8442a', c: { White: '#f4e0b8', Red: '#4a9a8a', Blue: '#3a7a6a', Yellow: '#ffcf5a' }, w: [], ad: 'Pegs' },
    alder51: { m: 'business-man', s: 1.12, skin: '#c8905a', hair: '#8a5a34', brow: '#6a4024', c: { Suit: '#8a2a3a', Tie: '#ffcf5a', Black: '#4a1a24', White: '#fff4e0' }, w: ['tac51'], ad: 'King Alder' },
    tahta51: { m: 'casual-man', s: .98, skin: '#d8a870', hair: '#a8744a', brow: '#8a5a34', c: { White: '#e8d0a0', Blue: '#8a6ab8', Red: '#c86a4a', Black: '#6a4a8a' }, w: [], ad: 'A wooden man' },
    tahta51k: { m: 'suit-woman', s: .96, skin: '#d8a870', hair: '#c8a05a', brow: '#a8744a', c: { Suit: '#c86a8a', White: '#ffe8d0', Black: '#8a4a6a', Tie: '#ffcf5a' }, w: [], ad: 'A wooden woman' },
  },
  ani: [],
  sahne(y, K1) { y('tahta51', 'koy51y', -3, 0); y('tahta51k', 'sahne51y', 2.8, 1); if (K1.son51) y('pegs51', 'son51y', 2.6, 2); },
};
