// 41. bölümün bilgileri: Dilek Kuyusu (B1'in sonu), eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 41,
  bolge: { dilek41g: {
    n: 41, ad: 'Dilek Kuyusu', E: 46, R: 120, mini: '#1a6a7a', duvar: '#ffcf5a', acik: 'kuyu41', cikYazi: 'Yukarı, kasabaya çık', hosgeldin: ['The Wishing Well', 'Dilek Kuyusu. Attığın her para burada parlıyor'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(z, x); return d < 46 ? 0 : (d - 46) * .5 + Math.sin(a * 8 + d * .2) * 1.8 * Math.min(1, (d - 46) / 8); },
    renk(c, x, z, y, e, r) { c.set(Math.hypot(x, z) < 47 ? '#2a7a86' : ['#3a5a8a', '#4a4a8a'][r > .5 ? 1 : 0]); c.offsetHSL(0, 0, (r - .5) * .06); },
    sky: ['dlsky41', { top: '#0a1a3e', bot: '#1f7a8a', fog: '#1a5a70', sun: '#ffe0a0', si: 1.6, amb: '#c8f0ff', gr: '#3a6a88', ai: 2, el: 1.2, az: .3, night: .8, fn: 40, ff: 170 }],
    kapi: { x: -116, z: 6, r: 3.2, a: 0, on: 3.6, sabit: 1, yer: 'kuyu41y', en: 'The wishing well', yazi: 'Kuyuya atla', yaz: 5.4, donus: ['Back in the sunlight', 'Kasabadasın. Cebinde ıslak bir para var'], kapali: ['Something is talking down there', 'Aşağıda biri konuşuyor. Önce onu dinle'], nerede: 'Kasabanın batısındaki taş kuyudan ya da haritadan git.', post: [[0, 0, 1.9, 1.4]] },
    yerler: { kuyu41y: ['The coin beach', 0, 37, 0], yagmur41y: ['The rainy street', 16, 17, PI / 2], saat41y: ['The stopped party', -19, 15, -PI / 2], dev41y: ['The giants\' fair', 24, -8, PI / 2], ada41y: ['The sky door', -24, -9, -PI / 2], lamba41y: ['The old lamp', 0, -19, PI] },
    harita: { kuyu41y: [0, 6], yagmur41y: [6, 3], saat41y: [-6, 3], dev41y: [6, -2], ada41y: [-6, -2], lamba41y: [0, -5] },
    env: [['wind', 0, 2]],
  } },
  nerede: { kuyu41y: 'kasabanın batısındaki dilek kuyusunun yanında', yagmur41y: 'kuyunun dibindeki yağmurlu sokakta', saat41y: 'durmuş partinin kapısında', dev41y: 'dev panayırının girişinde', ada41y: 'gökyüzü kapısında', lamba41y: 'eski lambanın önünde' },
  ik: { el41: '<path d="M7 12V6.5a1.5 1.5 0 013 0V11M10 11V4.5a1.5 1.5 0 013 0V11M13 11V5.5a1.5 1.5 0 013 0V12M16 12V8.5a1.5 1.5 0 013 0V15c0 4-3 7-6.5 7S7 20 5 17l-1.6-3a1.5 1.5 0 012.6-1.5L7 14"/>', at41: '<path d="M4 20L18 6M10 5h9v9"/><circle cx="6" cy="18" r="2.6"/>', av41: '<path d="M3 15c4 4 14 4 18 0M5 13V9M9 14V8M15 14V8M19 13V9"/><path d="M12 11V3M9 6l3-3 3 3"/>' },
  sarki: [['dilekk', 'Kuyudaki Yıldızlar', 'Masalsı, sıcak bir doğu ezgisi']], sarkiYer: { dilek41g: 'dilekk' },
  sand: [[1186, 23416], [1216, 23386]],
  rozet: [['b1tamam41', 'B1 tamam', 'B1 seviyesinin bütün bölümlerini bitirdin!', K => K.gorev.son41], ['el41', 'Bir el at', 'Dev elle 12 şeyi yerine koy', K => Object.keys(K.el41 || {}).length >= 12]],
  toyun: [['tepsi41', 'el41', 'Dev elle taşı', 'Doğru resimli kutuyu halkaya koy', 'kuyu41'], ['avuc41', 'av41', 'Avuçta uçuş', 'Avucun üstünde doğru halkaya uç', 'ada41']],
  yeni3: { tepsi41: ['kuyu41y', 'cin41'], avuc41: ['ada41y', 'ela41'] },
  kisi: [
    ['cin41', 'kuyu41y', 'tepsi41', 'I bought socks today. Two of them! One for each foot.', 'Bugün çorap aldım. İki tane! Her ayağa bir tane.', 'Put the box with the right picture into the ring!', 'Doğru resimli kutuyu halkaya koy!', 'My old hand still likes you.', 'Eski elim seni hâlâ seviyor.'],
    ['ela41', 'ada41y', 'avuc41', 'I live with my family now. But on Sundays, we fly!', 'Artık ailemle yaşıyorum. Ama pazarları uçuyoruz!', 'Fly through the ring with the right picture!', 'Doğru resimli halkadan uç!', 'Look! I can say "look!" to you now.', 'Bak! Artık sana "bak!" diyebiliyorum.'],
    ['nova40', 'akad40y', 'yans40', 'Danny made coffee. It is grey. We are working on it.', 'Danny kahve yaptı. Gri. Üstünde çalışıyoruz.', 'Send the light to the right picture!', 'Işığı doğru resme gönder!', 'Quick arms, slow coffee. I like this life.', 'Hızlı kollar, yavaş kahve. Bu hayatı seviyorum.'],
    ['dull40', 'dag40y', 'kayk40', 'Why did the shield go to school? To be more protective. Terrible, isn\'t it?', 'Kalkan neden okula gitmiş? Daha koruyucu olmak için. Berbat, değil mi?', 'Slide through the gate with the right picture!', 'Doğru resimli kapıdan kay!', 'You laughed! I saw it!', 'Güldün! Gördüm!'],
  ],
  sapka: [['sarik41', 'Cin sarığı', 520], ['mezun41', 'B1 mezuniyet kepi', 300]], arac: [['*hali41', 'Uçan halı arabası', 3100]],
  wear: {
    sarik41: b => { for (let i = 0; i < 4; i++) b.add(G.tor(.34), 0, .02 + i * .1, 0, .3 - i * .05, .3 - i * .05, .34, i % 2 ? '#fff0c8' : '#ffffff', 0, PI / 2 + (i % 2 ? .12 : -.08)); b.sph(0, .3, 0, .2, .2, .2, '#fff6dc', 14, 10).sph(0, .12, .34, .09, .11, .05, '#e8283a', 10, 8).add(G.cone(8), 0, .42, .28, .05, .4, .03, '#4ad0ff', 0, -.1); },
    mezun41: b => { b.cyl(0, -.02, 0, .29, .2, '#1e2a5a', 20).box(0, .2, 0, .82, .05, .82, '#2a3a7a', PI / 4, 0).sph(0, .26, 0, .04, .03, .04, '#ffcf2e', 8, 6).box(.26, .24, .1, .5, .02, .02, '#ffcf2e', .3, 0).cyl(.5, .0, .16, .035, .24, '#ffcf2e', 7); },
  },
  giysi: [['g_yelek41', 'ceket', 'genie waistcoat', 'cin yeleği', 480, { c: '#7a3ac8', yaka: '#ffcf5a' }], ['g_b1tisort', 'ust', 'B1 T-shirt', 'B1 tişörtü', 200, { c: '#1f9aa8' }], ['g_terlik41', 'ayak', 'golden slippers', 'altın terlik', 320, { c: '#ffcf5a' }]],
  esyaYap: {
    kupa41: b => { b.box(0, 0, 0, .9, .3, .9, '#2a3a7a', 0, 0).box(0, .3, 0, .7, .14, .7, '#ffffff', 0, 0).cyl(0, .44, 0, .16, .3, '#ffcf2e', 14).cyl(0, .74, 0, .24, .74, '#ffcf2e', 24, 1.9).add(G.tor(.08), 0, 1.48, 0, .46, .46, .5, '#ffe88a', 0, PI / 2); for (const s of [-1, 1]) b.add(G.tor(.16), s * .5, 1.12, 0, .2, .26, .2, '#ffcf2e'); b.box(0, .06, .46, .6, .18, .02, '#ffcf2e', 0, 0).add(G.cone(5), 0, 1.1, .42, .16, .05, .16, '#ffffff', 0, PI / 2).sph(0, 1.74, 0, .16, .16, .16, '#e8483a', 12, 9); },
    lamba41e: b => { b.cyl(0, 0, 0, .5, .7, '#8a5a34', 18).cyl(0, .7, 0, .56, .06, '#ffcf5a', 18).cyl(0, .78, 0, .2, .1, '#ffcf5a', 14).sph(0, 1.02, 0, .42, .2, .24, '#ffcf5a', 18, 12).add(G.cone(10), .52, 1.1, 0, .08, .4, .08, '#ffcf5a', 0, 0, -PI / 2 + .4).add(G.tor(.16), -.44, 1.06, 0, .15, .15, .16, '#ffcf5a').sph(0, 1.24, 0, .1, .1, .1, '#ffe88a', 9, 7).sph(.78, 1.3, 0, .1, .13, .1, '#8af0ff', 9, 7).sph(.86, 1.52, 0, .14, .16, .14, '#b8f6ff', 9, 7); },
  },
  esya: [['kupa41', '*kupa41', 'B1 cup', 'B1 kupası', 100, 6, 14, 0, 1, 0, .5, .5], ['lamba41e', '*lamba41e', 'genie lamp', 'cin lambası', 360, 9, 14, 0, 1, 0, .5, .5]],
  kadro: {
    cin41: { m: 'casual-man', s: 1.12, skin: '#5ac8e8', hair: '#1a4a7a', brow: '#123a60', c: { Red_Dark: '#7a3ac8', LightBlue: '#ffcf5a', LightBrown: '#ffcf5a', White: '#ffcf5a' }, w: ['sarik41'], ad: 'Zed' },
    ela41: { m: 'woman-a', s: .64, skin: '#e8b88f', hair: '#4a2c18', brow: '#3a2012', c: { White: '#ffcf5a', Red_Dark: '#4fae5a', Grey: '#4a90e8' }, w: [], ad: 'Ella' },
  },
  ani: [],
  sahne(y, K1) { if (K1.ada41) y('ela41', 'ada41y', 2.6, 0); if (K1.son41) y('cin41', 'kuyu41y', 2.6, 1); },
};
void TAU;
