// 64. bölümün bilgileri: Kayıp Şeyler Ülkesi, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';
import { V55, arazi, boya } from './kit55v.js';

const PI = Math.PI;
export default V55(64, {
  key: 'kayip64g', ad: 'Kayıp Şeyler Ülkesi', mini: '#8ac0b0', hos: ['The Land of Lost Things', 'Sol çorabın buradaymış'],
  id: ['buro64', 'vadi64', 'orman64', 'firtina64', 'muze64', 'tepe64'], yen: ['The lost property office', 'The single sock valley', 'The umbrella forest', 'The storm gate', 'The museum of memories', 'The tent on the hill'], ner: ['kayıp eşya bürosunda', 'tek çorapların vadisinde', 'şemsiye ormanında', 'fırtına kapısında', 'anılar müzesinde', 'tepedeki çadırda'],
  y: arazi.ada(.9, -30, 6), renk: boya('#9accb4', '#88bca8', '#c8b0d8', 58), sky: { top: '#5ab4d8', bot: '#ffe0d0', fog: '#d8e0e8', sun: '#fff0d8', si: 2.5, amb: '#eaf6ff', gr: '#8ab0a0', ai: 2.1, night: 0 },
  kapi: [96, 54], ken: 'The lost suitcase', kyazi: 'Bavula gir', donus: ['Back home, nothing lost!', 'Kasabadasın. Cebini kontrol et, her şey yerinde'], kapali: ['The suitcase is locked', 'Bavul kilitli. Önce kayıp eşya bürosundan Odile ile konuş'], knere: 'Kasabanın doğusundaki dev bavuldan', env: [['wind', 0, 1.1]],
  ik: { sm64: '<path d="M12 3v1M3 13a9 9 0 0 1 18 0c-1.500-1.500-4.500-1.500-6 0-1.500-1.500-4.500-1.500-6 0-1.500-1.500-4.500-1.500-6 0z"/><path d="M12 13v6a2 2 0 0 0 4 0"/>', bv64: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3M8 8v12M16 8v12"/>' },
  sarki: [['kayipulke', 'Sol Çorabın Valsi', 'Özlemli, rüzgarlı bir vals']],
  rozet: [['tepe64', 'Bulundu!', '64. bölümü tamamla, kardeşler buluşsun', K => K.gorev.tepe64], ['semsiye64', 'Rüzgar yolcusu', 'Şemsiyeyle 12 kayıp eşyaya yüksel', K => Object.keys(K.semsiye64 || {}).length >= 12]],
  toyun: [['yuksel64', 'sm64', 'Rüzgarla yüksel', 'Doğru resmin altındaki rüzgara şemsiyeyle bin', 'buro64'], ['in64', 'bv64', 'Doğru yere in', 'Kuleden süzül ve doğru resmin üstüne in', 'orman64']],
  yeni3: { yuksel64: ['buro64y', 'odile64'], in64: ['vadi64y', 'fitz64'] },
  kisi: [
    ['odile64', 'buro64y', 'yuksel64', 'The office is closed on Sundays now. We don\'t lose anything on Sundays. We eat soup.', 'Büro artık pazarları kapalı. Pazarları bir şey kaybetmiyoruz. Çorba içiyoruz.', 'Ride the wind up to the right picture!', 'Rüzgara bin, doğru resme yüksel!', 'Found! Next, please.', 'Bulundu! Sıradaki lütfen.'],
    ['fitz64', 'vadi64y', 'in64', 'It was my turn to carry the umbrella today. I let her do it. I am growing up.', 'Bugün şemsiyeyi taşıma sırası bendeydi. Ona bıraktım. Büyüyorum.', 'Glide from the tower, and land on the right picture!', 'Kuleden süzül ve doğru resmin üstüne in!', 'What a landing!', 'Ne iniş ama!'],
    ['pia63', 'meydan63y', 'uyandir63', 'One robot lost his left foot, and he wrote to Odile. She sent back three.', 'Robotlardan biri sol ayağını kaybetti ve Odile\'e yazdı. O da üç tane yolladı.', 'Wake the right robot with a spark!', 'Doğru robotu kıvılcımla uyandır!', 'Good morning, you!', 'Günaydın sana!'],
    ['brum63', 'zihin63y', 'zincir63', 'I have made a list of things that I have never lost. It is very long. Friends are on it.', 'Hiç kaybetmediğim şeylerin listesini yaptım. Çok uzun. Arkadaşlar da listede.', 'Send the spark to the right picture!', 'Kıvılcımı doğru resme gönder!', 'Correct. I am smiling inside.', 'Doğru. İçimden gülümsüyorum.'],
  ],
  sapka: [['mini64', 'Minik şemsiye şapka', 640], ['bavul64s', 'Bavul şapka', 720]], arac: [['*bavul64', 'Bavul araba', 5700]],
  wear: {
    mini64: b => { b.add(G.tor(.16), 0, .06, 0, .37, .37, .6, '#5a6480', 0, PI / 2).cyl(0, .1, 0, .025, .5, '#8a5a34', 7); for (let i = 0; i < 8; i++) b.add(G.cone(4), Math.sin(i * .785) * .26, .6, Math.cos(i * .785) * .26, .26, .2, .26, i % 2 ? '#ffcf2e' : '#fffaf0', i * .785); b.add(G.cone(16), 0, .64, 0, .46, .26, .46, '#ffcf2e').sph(0, .8, 0, .04, .05, .04, '#8a5a34', 7, 6); },
    bavul64s: b => { b.box(0, .08, 0, .8, .44, .56, '#c8783a', 0, 0).box(0, .26, 0, .82, .05, .58, '#8a4a24', 0, 0).add(G.tor(.16, PI), 0, .52, 0, .12, .12, .6, '#5a3a24'); for (const s of [-1, 1]) b.box(s * .26, .08, 0, .07, .46, .6, '#8a4a24', 0, 0).box(s * .16, .22, .29, .08, .1, .03, '#ffcf2e', 0, 0); b.cyl(-.2, .4, .285, .07, .01, '#4a90e8', 10); },
  },
  giysi: [['g_yagmur64', 'ceket', 'yellow raincoat', 'sarı yağmurluk', 690, { c: '#ffcf2e', yaka: '#e0a820' }], ['g_64', 'ust', 'lost and found T-shirt', 'kayıp eşya tişörtü', 300, { c: '#8accc0' }], ['g_cizme64', 'ayak', 'rain boots', 'yağmur çizmesi', 330, { c: '#e8485a' }]],
  esyaYap: {
    semsiyelik64: b => { b.cyl(0, 0, 0, .36, .7, '#4a90e8', 20, 1.12).cyl(0, .66, 0, .42, .06, '#fffaf0', 22); ['#ffcf2e', '#e8485a', '#4ac86a', '#9a6af0'].forEach((c, i) => { const a = i * 1.57 + .4, x = Math.sin(a) * .16, z = Math.cos(a) * .16; b.add(G.cone(10), x * 1.3, .96, z * 1.3, .1, .7, .1, c, 0, z * .7, PI - x * .7).add(G.tor(.2, PI), x * 1.9, 1.34, z * 1.9, .08, .08, .1, '#8a5a34', a); }); },
    bavul64e: b => { b.box(0, .06, 0, 1, .62, .36, '#c8783a', 0, 0).add(G.tor(.16, PI), 0, .68, 0, .15, .13, .5, '#5a3a24'); for (const s of [-1, 1]) b.box(s * .32, .05, 0, .08, .65, .39, '#8a4a24', 0, 0).box(s * .2, .4, .19, .1, .1, .03, '#ffcf2e', 0, 0); b.cyl(0, 0, 0, .05, .06, '#5a3a24', 8).box(-.12, .22, .185, .22, .16, .01, '#4ac86a', 0, 0, .2).box(.1, .2, .186, .16, .16, .01, '#ff8ac0', 0, 0, -.2); },
  },
  esya: [['semsiyelik64', '*semsiyelik64', 'umbrella stand', 'şemsiyelik', 430, 78, 14, 0, 1, 0, .5, .5], ['bavul64e', '*bavul64e', 'old travel suitcase', 'eski seyahat bavulu', 390, 81, 14, 0, 1, 0, .6, .4]],
  kadro: {
    odile64: { m: 'suit-woman', s: .94, skin: '#f0c8a8', hair: '#8a8ea0', c: { Black: '#2a6a6a', White: '#fffaf0', Grey: '#3a8080', DarkGrey: '#22585a' }, w: [], ad: 'Odile' },
    fitz64: { m: 'beach-man', s: .98, skin: '#f0c8a8', hair: '#b8b0a8', brow: '#8a8480', c: {}, w: [], ad: 'Fitz' },
  },
  sahne(y, K1) { if (K1.tepe64) { y('odile64', 'tepe64y', 2.4, 1); } },
});
