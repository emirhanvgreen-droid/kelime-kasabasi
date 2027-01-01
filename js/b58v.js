// 58. bölümün bilgileri: Hiç Kapanmayan Ofis, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';
import { V55, arazi, boya } from './kit55v.js';

const PI = Math.PI;
export default V55(58, {
  key: 'ofis58g', ad: 'Hiç Kapanmayan Ofis', mini: '#8aa0b8', hos: ['The Office That Never Closes', 'Gökdelenlerin arasındasın. Burada ışıklar hiç sönmez'],
  id: ['posta58', 'toplanti58', 'sahip58', 'para58', 'vardiya58', 'cati58'], yen: ['The mail room', 'The endless meeting', 'The owners\' floor', 'The money floor', 'The night shift', 'The machine on the roof'], ner: ['posta odasının önünde', 'toplantı kulesinde', 'sahiplerin asansöründe', 'para katında', 'gece vardiyası kapısında', 'çatı merdiveninde'],
  y: arazi.duz(-3, 12), renk: boya('#9aa8bc', '#7a8aa0', '#5a6a84', 60), sky: { top: '#3a5a9a', bot: '#ffd8b0', fog: '#d8c8c4', sun: '#ffe0b8', si: 2, amb: '#f8f4ff', gr: '#8a90a8', ai: 1.9, night: .1, el: .45, az: -.8 },
  kapi: [112, -12], ken: 'The office lift', kyazi: 'Asansöre bin', donus: ['Ding! Ground floor.', 'Kasabadasın. Asansör yerinden kımıldamamış gibi'], kapali: ['Please wait. You are number 9000', 'Sıra numaran 9000. Önce stajyer Otto ile konuş'], knere: 'Kasabanın doğusundaki asansörden', env: [['office', 0, 1.6], ['skyscraper', 0, .8]],
  ik: { ky58: '<path d="M2 12c2 2 4 2.500 6 2.500h8c2 0 4-.5 6-2.500"/><circle cx="7.500" cy="18" r="1.600"/><circle cx="16.500" cy="18" r="1.600"/><path d="M5 7h6M8 4h7"/>', pk58: '<path d="M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9"/>' },
  sarki: [['kediholding', 'Mesai Bitmez Blues', 'Kravatlı, sallanan, saatine bakan']],
  rozet: [['cati58', 'Işıkları söndüren', '58. bölümü tamamla, ofis kapansın', K => K.gorev.cati58], ['kaykay58', 'Hızlı kurye', 'Uçan kaykayla 12 acil paketi yetiştir', K => Object.keys(K.kaykay58 || {}).length >= 12]],
  toyun: [['kurye58', 'pk58', 'Acil kurye', 'Paketi doğru resmin kapısına yetiştir', 'posta58'], ['serit58', 'ky58', 'Hızlı şerit', 'Kaykayla doğru resmin şeridinden geç', 'sahip58']],
  yeni3: { kurye58: ['posta58y', 'otto58'], serit58: ['toplanti58y', 'grind58'] },
  kisi: [
    ['otto58', 'posta58y', 'kurye58', 'I am the boss now. I sent everybody home at two. Then I sent myself home. I was very strict.', 'Artık patron benim. Herkesi ikide eve gönderdim. Sonra kendimi de gönderdim. Çok katıydım.', 'Ride fast, and bring the parcel to the right picture!', 'Hızlı sür ve paketi doğru resme götür!', 'On time! Like lunch!', 'Tam vaktinde! Öğle yemeği gibi!'],
    ['grind58', 'toplanti58y', 'serit58', 'I flew a kite into a tree. It was my first mistake in twenty six years. I want to make another one.', 'Uçurtmamı ağaca taktım. Yirmi altı yıldaki ilk hatamdı. Bir tane daha yapmak istiyorum.', 'Ride through the lane with the right picture!', 'Doğru resmin olduğu şeritten geç!', 'Excellent. Now have a biscuit.', 'Mükemmel. Şimdi bir bisküvi ye.'],
    ['lottie57', 'revir57y', 'basam57', 'I was going to study business too. Then I saw the office. I would rather study sleep.', 'İşletme de okuyacaktım. Sonra ofisi gördüm. Uykuyu okumayı tercih ederim.', 'Change the colour, and jump to the right picture!', 'Rengi değiştir ve doğru resme zıpla!', 'Full marks! Nearly.', 'Tam puan! Neredeyse.'],
    ['hum57', 'kogus57y', 'perde57', 'Three mice have asked me for a job. They have very good references. They ate them.', 'Üç fare benden iş istedi. Referansları çok iyiymiş. Yemişler.', 'Look with both colours, and find the right picture!', 'İki renkle de bak ve doğru resmi bul!', 'Correct! Write it down!', 'Doğru! Yaz bunu!'],
  ],
  sapka: [['ucurt58', 'Uçurtma şapka', 700], ['kulak58', 'Kulaklıklı kep', 560]], arac: [['*koltuk58', 'Turbo ofis koltuğu', 5000]],
  wear: {
    ucurt58: b => { b.cyl(0, 0, 0, .38, .14, '#3a5a9a', 20).cyl(0, .12, 0, .03, .5, '#c8ccd8', 6).add(G.cone(4), 0, .8, 0, .34, .4, .06, '#e8483a', 0, 0, 0).add(G.cone(4), 0, .5, 0, .34, .24, .06, '#ffcf2e', 0, 0, PI); for (let i = 0; i < 4; i++) b.box(.1 + i * .1, .34 - i * .08, 0, .12, .05, .03, ['#4ac86a', '#4a90e8', '#ff8ac0', '#ffcf2e'][i], 0, 0); },
    kulak58: b => { b.sph(0, .06, 0, .39, .3, .4, '#4a5a8a', 18, 11).box(0, .02, .42, .42, .05, .3, '#3a4870', 0, 0).add(G.tor(.1, PI), 0, .04, 0, .43, .43, .5, '#22284a'); for (const s of [-1, 1]) b.sph(s * .43, .02, 0, .1, .14, .14, '#ffcf2e', 10, 8); b.cyl(-.43, -.14, .14, .025, .2, '#22284a', 5).sph(-.4, -.18, .24, .05, .04, .04, '#22284a', 7, 5); },
  },
  giysi: [['g_takim58', 'ceket', 'office suit', 'ofis takımı', 640, { c: '#3a4a6a', yaka: '#ffcf2e' }], ['g_pazar58', 'ust', 'no-meeting T-shirt', 'toplantısız tişört', 280, { c: '#ffcf2e' }], ['g_kay58', 'ayak', 'skate shoes', 'kaykay ayakkabısı', 360, { c: '#4ad0c8' }]],
  esyaYap: {
    ucur58: b => { b.cyl(0, 0, 0, .4, .08, '#8a5a34', 18).cyl(0, .08, 0, .03, 1, '#c8ccd8', 6).add(G.cone(4), 0, 1.7, 0, .5, .6, .08, '#e8483a').add(G.cone(4), 0, 1.24, 0, .5, .34, .08, '#4a90e8', 0, 0, PI); for (let i = 0; i < 5; i++) b.box(.1 + Math.sin(i) * .1, .96 - i * .14, 0, .16, .07, .03, ['#ffcf2e', '#4ac86a', '#ff8ac0'][i % 3], 0, 0); },
    fare58: b => { b.box(0, 0, 0, 1.1, .5, .9, '#7a4a34', 0, 0).box(0, .5, -.38, 1.1, .9, .16, '#7a4a34', 0, 0); for (const s of [-1, 1]) b.box(s * .5, .5, 0, .14, .3, .8, '#7a4a34', 0, 0); for (let i = 0; i < 3; i++) { const x = -.28 + i * .28; b.sph(x, .64, .05, .1, .13, .11, '#a8a8b4', 10, 8).sph(x, .8, .1, .08, .08, .08, '#b8b8c4', 9, 7); for (const s of [-1, 1]) b.sph(x + s * .07, .88, .07, .05, .05, .02, '#ffb0c0', 7, 5); } },
  },
  esya: [['ucur58', '*ucur58', 'the first kite', 'ilk uçurtma', 440, 78, 14, 0, 1, 0, .5, .5], ['fare58', '*fare58', 'the three owners', 'üç patron fare', 540, 81, 14, 0, 1, 0, .6, .5]],
  kadro: {
    otto58: { m: 'hoodie-man', s: .95, skin: '#f0c8a4', hair: '#c8703a', brow: '#a8562a', c: { White: '#e8ecf4', Blue: '#4a78c8', Red: '#4a78c8', Black: '#3a4254', Orange: '#4a78c8', Yellow: '#ffcf2e' }, w: ['kulak58'], ad: 'Otto' },
    grind58: { m: 'suit-woman', s: 1.06, skin: '#e8c8b4', hair: '#3a3a4a', brow: '#22222c', c: { Black: '#4a4a62', White: '#ffffff', Red: '#c83a4a', DarkGrey: '#3a3a4e', Grey: '#5a5a74' }, w: [], ad: 'Ms. Grind' },
    memur58: { m: 'business-man', s: 1, skin: '#d8a888', hair: '#3a2a1e', c: { Black: '#6a7a94', White: '#ffffff', Red: '#4a90e8', DarkGrey: '#5a6a84', Grey: '#7a8aa4', Brown: '#3a2a1e' }, w: [], ad: 'Office worker' },
    memur58k: { m: 'suit-woman', s: .98, skin: '#a8704a', hair: '#22181c', c: { Black: '#7a6a94', White: '#ffffff', Red: '#ff8ac0', DarkGrey: '#6a5a84', Grey: '#8a7aa4' }, w: [], ad: 'Office worker' },
  },
  sahne(y, K1) { if (K1.cati58) { y('memur58', 'vardiya58y', 2.4, 1); y('memur58k', 'cati58y', 2.4, 0); } },
});
