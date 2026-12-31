// 40. bölümün bilgileri: Kahramanlar Şehri, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 40,
  bolge: { kahra40g: {
    n: 40, ad: 'Kahramanlar Şehri', E: 46, R: 120, mini: '#3a5aa8', duvar: '#e8483a', acik: 'akademi40', cikYazi: 'Kasabaya dön', hosgeldin: ['Hero City', 'Kahramanlar Şehri. Burada herkes pelerinini çamaşır ipine asar'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(z, x); return d < 46 ? 0 : (d - 46) * -.3 + Math.sin(a * 7) * .8 * Math.min(1, (d - 46) / 10); },
    renk(c, x, z, y, e, r) { c.set(Math.hypot(x, z) < 47 ? '#8a96b4' : '#5a6a94'); c.offsetHSL(0, 0, (r - .5) * .03); },
    sky: ['khsky40', { top: '#2a4ab0', bot: '#ffb87a', fog: '#d8a898', sun: '#ffd8a0', si: 2.2, amb: '#ffeedd', gr: '#7a88b0', ai: 1.8, el: .5, az: .9, night: .1, fn: 60, ff: 220 }],
    kapi: { x: -83, z: 78, r: 3.2, a: PI, on: 3.6, sabit: 1, yer: 'akad40y', en: 'The changing cabin', yazi: 'Kabine gir ve kostümünü giy', yaz: 6.2, donus: ['Back in your normal clothes', 'Kasabadasın. Pelerinin bir ucu hâlâ kapıya sıkışmış'], kapali: ['Somebody is changing', 'İçeride biri giyiniyor. Önce Nova ile konuş'], nerede: 'Kasabanın kuzeybatısındaki kırmızı kabinden ya da haritadan git.', post: [[0, 0, 1.7, 5]] },
    yerler: { akad40y: ['The Hero Academy', 0, 37, 0], mahal40y: ['The old town', 16, 17, PI / 2], lab40y: ['The science tower', -19, 15, -PI / 2], beled40y: ['The city hall', 24, -8, PI / 2], dag40y: ['The mountain road', -24, -9, -PI / 2], kule40y: ['The grey tower', 0, -19, PI] },
    harita: { akad40y: [0, 6], mahal40y: [6, 3], lab40y: [-6, 3], beled40y: [6, -2], dag40y: [-6, -2], kule40y: [0, -5] },
    env: [['wind', 0, 5]],
  } },
  nerede: { akad40y: 'Kahramanlar Şehri\'nde, akademinin önünde', mahal40y: 'eski şehrin girişinde', lab40y: 'bilim kulesinin önünde', beled40y: 'belediyenin önünde', dag40y: 'dağ yolunun başında', kule40y: 'gri kulenin önünde' },
  ik: { kl40: '<path d="M12 2l8 3v6c0 5-3.4 9-8 11-4.6-2-8-6-8-11V5z"/><path d="M12 7l1.4 3 3.2.3-2.4 2.1.7 3.2L12 14l-2.9 1.6.7-3.2-2.4-2.1 3.2-.3z"/>', ky40: '<path d="M3 17c6 3 12 3 18-3M8 13l3-5 4 2 2-3"/><circle cx="12" cy="4.6" r="1.8"/>' },
  sarki: [['kahraman', 'Pelerinler Kururken', 'Gururlu, tempolu bir kahraman marşı']], sarkiYer: { kahra40g: 'kahraman' },
  sand: [[1186, 22816], [1216, 22786]],
  rozet: [['kule40', 'Kalkanı indiren', '40. bölümü tamamla, Danny\'yi geri kazan', K => K.gorev.kule40], ['kalkan40', 'Geri gönderen', 'Kalkanla 12 yaramaz robotu durdur', K => Object.keys(K.kalkan40 || {}).length >= 12]],
  toyun: [['yans40', 'kl40', 'Işığı geri gönder', 'Işığı doğru resimli aynaya yansıt', 'akademi40'], ['kayk40', 'ky40', 'Kalkanla iniş', 'Yokuşta doğru resimli kapıdan kay', 'doga40']],
  yeni3: { yans40: ['akad40y', 'nova40'], kayk40: ['dag40y', 'dull40'] },
  kisi: [
    ['nova40', 'akad40y', 'yans40', 'My knees say good morning. The rest of me is still asleep.', 'Dizlerim günaydın diyor. Geri kalanım hâlâ uyuyor.', 'Send the light to the right picture!', 'Işığı doğru resme gönder!', 'Good. If I were younger, I would be jealous.', 'Güzel. Daha genç olsaydım kıskanırdım.'],
    ['dull40', 'dag40y', 'kayk40', 'What do you call a grey joke? A bit dull. Ha! I made that myself.', 'Gri şakaya ne denir? Biraz donuk. Ha! Bunu ben yaptım.', 'Slide through the gate with the right picture!', 'Doğru resimli kapıdan kay!', 'I taught Nova this move. She fell in a bush.', 'Bu hareketi Nova\'ya ben öğrettim. Çalıya düşmüştü.'],
    ['otto', 'apart39y', 'kapi39', 'A new door appeared this morning. It says HERO on it. Your name again, of course.', 'Bu sabah yeni bir kapı belirdi. Üstünde KAHRAMAN yazıyor. Yine sizin adınız, elbette.', 'Open the thing with the right picture, please.', 'Doğru resimli eşyayı açın lütfen.', 'Very kind of you.', 'Çok naziksiniz.'],
    ['kucuk39', 'cocuk39y', 'asan39', 'I am a hero today! This blanket is my cape.', 'Bugün kahramanım! Bu battaniye benim pelerinim.', 'Open the door with the right picture while we go up!', 'Yukarı çıkarken doğru resimli kapıyı aç!', 'Heroes always win!', 'Kahramanlar hep kazanır!'],
  ],
  sapka: [['maske40', 'Kahraman maskesi', 420], ['anten40', 'Işıklı kask', 460]], arac: [['*kahraman40', 'Kahraman arabası', 2950]],
  wear: {
    maske40: b => { b.box(0, -.16, .27, .56, .16, .06, '#e8283a', 0, 0).box(0, -.16, -.02, .62, .1, .58, '#e8283a', 0, 0); for (const s of [-1, 1]) b.sph(s * .13, -.08, .305, .085, .045, .02, '#ffffff', 9, 6).add(G.cone(4), s * .27, .04, .24, .05, .2, .05, '#e8283a', 0, 0, -s * .5); b.box(.05, -.18, -.36, .1, .06, .3, '#e8283a', .3, .3).box(-.05, -.18, -.36, .1, .06, .3, '#c81e30', -.3, .4); },
    anten40: b => { b.sph(0, .02, 0, .34, .34, .35, '#2a5ad8', 18, 12).box(0, .0, .3, .44, .16, .08, '#7fe8ff', 0, 0).box(0, .3, -.02, .1, .1, .5, '#ffcf2e', 0, 0); for (const s of [-1, 1]) b.cyl(s * .34, .04, 0, .03, .34, '#ffcf2e', 7).sph(s * .34, .4, 0, .06, .06, .06, '#ff4a5a', 8, 6); },
  },
  giysi: [['g_kahraman40', 'ceket', 'hero suit', 'kahraman kostümü', 520, { c: '#2a5ad8', yaka: '#ffcf2e' }], ['g_yildiz40', 'ust', 'star T-shirt', 'yıldızlı tişört', 240, { c: '#e8283a' }], ['g_cizme40', 'ayak', 'red hero boots', 'kırmızı kahraman çizmesi', 300, { c: '#e8283a' }]],
  esyaYap: {
    kalkan40e: b => { b.box(0, 0, 0, .9, .1, .6, '#6a4024', 0, 0).cyl(0, .1, 0, .07, .7, '#8a5a34', 8).add(G.cyl(30, 1), 0, 1.3, .06, .8, .1, .8, '#2a5ad8', 0, PI / 2 - .1).add(G.cyl(30, 1), 0, 1.3, .1, .62, .1, .62, '#ffffff', 0, PI / 2 - .1).add(G.cyl(30, 1), 0, 1.3, .14, .44, .1, .44, '#e8283a', 0, PI / 2 - .1).add(G.cone(5), 0, 1.3, .2, .3, .06, .3, '#ffcf2e', 0, PI / 2 - .1); },
    poster40: b => { b.box(0, .4, 0, 1.3, 1.9, .07, '#22242c', 0, 0).box(0, .46, .02, 1.18, 1.78, .06, '#ffcf2e', 0, 0); for (let i = 0; i < 10; i++) b.box(0, 1.35, .056, .05, .86, .004, '#ff8a3a', 0, 0, i * .628); b.sph(0, 1.5, .07, .16, .18, .03, '#f0c39d', 12, 9).box(0, .9, .07, .34, .44, .03, '#2a5ad8', 0, 0).box(-.28, 1.1, .065, .5, .4, .01, '#e8283a', 0, 0, .5).box(0, .52, .07, .9, .2, .02, '#22242c', 0, 0); for (const s of [-1, 1]) b.box(s * .5, 0, 0, .08, .4, .3, '#22242c', 0, 0); },
  },
  esya: [['kalkan40e', '*kalkan40e', 'old hero shield', 'eski kahraman kalkanı', 380, 19.4, -8.4, 0, 1, 0, .5, .4], ['poster40', '*poster40', 'hero poster', 'kahraman posteri', 240, 21.4, -8.4, 0, 1, 0, .7, .2]],
  kadro: {
    nova40: { m: 'suit-woman', s: 1.02, skin: '#f0c8a8', hair: '#eef0f8', brow: '#c8ccd8', c: { White: '#ffcf2e', Suit: '#2a5ad8', Black: '#1e40a8', Grey: '#2a5ad8' }, w: ['maske40'], ad: 'Nova' },
    dull40: { m: 'business-man', s: 1.03, skin: '#c8c8d0', hair: '#5a5e6c', brow: '#3a3e4a', c: { Suit: '#6a6e7c', Tie: '#ffcf2e', Black: '#5a5e6c', White: '#d8dae2' }, w: [], ad: 'Danny Dull' },
    baskan40: { m: 'suit-woman', s: 1, skin: '#8a5a3e', hair: '#22242c', brow: '#16161e', c: { White: '#ffffff', Suit: '#c83a5a', Black: '#a82a4a', Grey: '#c83a5a' }, w: [], ad: 'Mayor Bloom' },
  },
  ani: [],
  sahne(y, K1) { if (K1.belediye40) y('baskan40', 'beled40y', 2.6, 0); if (K1.kule40) { y('dull40', 'dag40y', 2.6, 1); y('nova40', 'akad40y', -2.6, 2); } },
};
void TAU;
