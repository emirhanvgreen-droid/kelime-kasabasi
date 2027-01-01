// 55. bölümün bilgileri: Ayrılan Adalar, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';
import { V55, arazi, boya } from './kit55v.js';

const PI = Math.PI;
export default V55(55, {
  key: 'ada55g', ad: 'Ayrılan Adalar', mini: '#8ac07a', hos: ['The Drifting Islands', 'Bulut denizinin üstündesin. Adalar yavaş yavaş yaklaşıyor'],
  id: ['kopuk55', 'degir55', 'mektup55', 'cay55', 'kapi55', 'baris55'], yen: ['The broken bridge', 'The time mill', 'The letter house', 'The silent tea house', 'The pass of nine gates', 'The middle island'], ner: ['kopuk köprünün başında', 'değirmenin önünde', 'mektup evinin kapısında', 'sessiz çay evinde', 'dokuz kapılı geçitte', 'ortadaki adaya bakan uçta'],
  y: arazi.ada(1.3, -40, 9), renk: boya('#8ac07a', '#a08a6a', '#f4f6fc', 60), sky: { top: '#5a9ae8', bot: '#fdf0e4', fog: '#eef0f8', gr: '#a8b89a' },
  kapi: [-44, 100], ken: 'The bridge of light', kyazi: 'Adalara geç', donus: ['Mind the gap!', 'Kasabadasın. Köprü arkandan söndü'], kapali: ['The bridge is broken', 'Köprü kopuk. Önce köprü bekçisi Arlo ile konuş'], knere: 'Kasabanın kenarındaki yarım köprüden', env: [['island', 0, 1.6], ['cloud', 0, .8]],
  ik: { kp55: '<path d="M2 15c5-8 15-8 20 0M2 19h20M6 19v-6M10 19v-9M14 19v-9M18 19v-6"/><path d="M12 2v3M7 3l1 2M17 3l-1 2"/>', fn55: '<path d="M8 21h8M9 18h6l1-9H8zM9 9l1-5h4l1 5M12 4V2"/>' },
  sarki: [['adalar', 'On Bir Yıllık Mektup', 'Sıcak, hafif, iki sesin birbirini bulduğu']],
  rozet: [['baris55', 'Köprü kuran', '55. bölümü tamamla, ikizler barışsın', K => K.gorev.baris55], ['kopru55', 'Işık yolu', 'Işık köprüsüyle 12 fenere ulaş', K => Object.keys(K.kopru55 || {}).length >= 12]],
  toyun: [['kopa55', 'kp55', 'Köprünü kur', 'Doğru resmin adasına köprü kur', 'kopuk55'], ['fener55', 'fn55', 'Kuleye köprü', 'Yukarı bak, doğru kuleye eğik köprü kur', 'mektup55']],
  yeni3: { kopa55: ['kopuk55y', 'arlo55'], fener55: ['mektup55y', 'bea55'] },
  kisi: [
    ['arlo55', 'kopuk55y', 'kopa55', 'I am a bridge keeper again! Nine bridges! My back hurts, and I have never been so happy.', 'Yine köprü bekçisiyim! Dokuz köprü! Belim ağrıyor ve hiç bu kadar mutlu olmamıştım.', 'Build a bridge to the right picture!', 'Doğru resme köprü kur!', 'Straight and strong!', 'Dümdüz ve sağlam!'],
    ['bea55', 'mektup55y', 'fener55', 'Cora answered all my letters. All four thousand! She wrote one word on each: "Yes."', 'Cora bütün mektuplarıma cevap verdi. Dört binine de! Her birine tek kelime yazmış: "Evet."', 'Look up, and build a bridge to the right tower!', 'Yukarı bak ve doğru kuleye köprü kur!', 'I knew it! I told Cora!', 'Biliyordum! Cora\'ya da söyledim!'],
    ['hilda54', 'ayak54y', 'tirma54', 'I climbed nine islands on Sunday. They are quite flat. I was finished before lunch.', 'Pazar günü dokuz adaya tırmandım. Epey düzler. Öğle yemeğinden önce bitti.', 'Climb the wall with the right picture!', 'Doğru resmin olduğu duvara tırman!', 'Like a young goat!', 'Genç bir keçi gibi!'],
    ['theo54', 'sirt54y', 'zirve54', 'Old Moss can hear the twins from his bay. He puts his ears under the water now.', 'Yaşlı Yosun koyundan ikizleri duyabiliyor. Artık kulaklarını suyun altına sokuyor.', 'The water is rising! Climb the tower with the right picture!', 'Su yükseliyor! Doğru resmin kulesine tırman!', 'You are higher than the birds!', 'Kuşlardan daha yüksektesin!'],
  ],
  sapka: [['caydan55', 'Çaydanlık şapka', 660], ['bekci55', 'Köprü bekçisi kasketi', 540]], arac: [['*ada55a', 'Uçan adacık', 4800]],
  wear: {
    caydan55: b => { b.sph(0, .2, 0, .42, .34, .42, '#f4f0e4', 20, 14).cyl(0, .48, 0, .2, .07, '#4a78c8', 18).sph(0, .6, 0, .07, .07, .07, '#4a78c8', 9, 7).add(G.cyl(10, .6), .46, .28, 0, .07, .36, .07, '#f4f0e4', 0, 0, -.8).add(G.tor(.16, PI), -.4, .24, 0, .17, .17, .17, '#4a78c8', 0, 0, PI / 2); for (let i = 0; i < 6; i++) b.sph(Math.sin(i * 1.05) * .4, .2, Math.cos(i * 1.05) * .4, .05, .05, .04, '#4a78c8', 7, 5); },
    bekci55: b => { b.cyl(0, 0, 0, .39, .2, '#3a5a8a', 20).cyl(0, .18, 0, .46, .1, '#3a5a8a', 22).box(0, 0, .42, .5, .05, .26, '#22304a', 0, 0).box(0, .1, .38, .2, .12, .05, '#ffcf2e', 0, 0); },
  },
  giysi: [['g_bekci55', 'ceket', 'bridge keeper\'s coat', 'köprü bekçisi paltosu', 590, { c: '#3a5a8a', yaka: '#ffcf2e' }], ['g_mektup55', 'ust', 'letter T-shirt', 'mektuplu tişört', 260, { c: '#f4f0e4' }], ['g_cizme55', 'ayak', 'cloud boots', 'bulut botu', 340, { c: '#dce8f8' }]],
  esyaYap: {
    cay55e: b => { b.cyl(0, 0, 0, .6, .08, '#8a5a34', 22).cyl(0, .08, 0, .1, .6, '#8a5a34', 9).cyl(0, .68, 0, .74, .08, '#a8744a', 24).sph(0, 1.04, 0, .34, .29, .34, '#f4f0e4', 18, 12).cyl(0, 1.28, 0, .16, .06, '#4a78c8', 16).sph(0, 1.38, 0, .06, .06, .06, '#4a78c8', 8, 6).add(G.cyl(9, .6), .38, 1.1, 0, .06, .3, .06, '#f4f0e4', 0, 0, -.8); for (const s of [-1, 1]) b.cyl(s * .5, .76, .3, .12, .14, s > 0 ? '#ff8ac0' : '#8ac8ff', 14); },
    ada55e: b => { b.sph(0, 1.1, 0, .8, .2, .6, '#8ac07a', 18, 9).add(G.cone(12), 0, .6, 0, .74, .9, .56, '#a08a6a', 0, PI).cyl(-.3, 1.24, 0, .05, .3, '#7a5234', 6).sph(-.3, 1.66, 0, .24, .24, .24, '#5aa04e', 10, 8).box(.3, 1.24, 0, .34, .26, .3, '#f4f0e4', 0, 0).add(G.cone(4), .3, 1.6, 0, .3, .22, .28, '#4a78c8', PI / 4).cyl(0, 0, 0, .4, .06, '#c8ccd8', 20).cyl(0, .06, 0, .04, .2, '#c8ccd8', 6); },
  },
  esya: [['cay55e', '*cay55e', 'the twins\' teapot', 'ikizlerin çaydanlığı', 430, 78, 14, 0, 1, 0, .5, .5], ['ada55e', '*ada55e', 'little floating island', 'küçük uçan ada', 490, 81, 14, 0, 1, 0, .6, .5]],
  kadro: {
    arlo55: { m: 'casual-man', s: 1.01, skin: '#e0b898', hair: '#d8d8e0', c: { Red_Dark: '#3a5a8a', LightBlue: '#3a4254', LightBrown: '#3a5a8a', White: '#ffcf2e' }, w: ['bekci55'], ad: 'Arlo' },
    bea55: { m: 'woman-b', s: .97, skin: '#f0cdb0', hair: '#c86a3a', c: { White: '#ff8ac0', Grey: '#a84a78', Hair_Blond: '#c86a3a', Hair_Brown: '#c86a3a', Orange: '#fff6e0' }, w: [], ad: 'Bea' },
    cora55: { m: 'woman-b', s: .97, skin: '#f0cdb0', hair: '#c86a3a', c: { White: '#6aa8e8', Grey: '#3a5a8a', Hair_Blond: '#c86a3a', Hair_Brown: '#c86a3a', Orange: '#e8f0ff' }, w: [], ad: 'Cora' },
  },
  sahne(y, K1) { if (K1.baris55) { y('cora55', 'mektup55y', 2.6, 1); y('arlo55', 'baris55y', 2.4, 0); } },
});
