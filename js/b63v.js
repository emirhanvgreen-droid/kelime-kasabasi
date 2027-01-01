// 63. bölümün bilgileri: Uyuyan Robotlar Köyü, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';
import { V55, arazi, boya } from './kit55v.js';

const PI = Math.PI;
export default V55(63, {
  key: 'robot63g', ad: 'Uyuyan Robotlar Köyü', mini: '#5a7a9a', hos: ['The Village of Sleeping Robots', 'Şşş, herkes uyuyor'],
  id: ['meydan63', 'zihin63', 'fabrika63', 'atolye63', 'kalp63', 'sabah63'], yen: ['The silent square', 'The thinking machine', 'The argument factory', 'The little robots', 'The heart machine', 'The hill of the first morning'], ner: ['sessiz meydanda', 'düşünen makinenin yanında', 'tartışma fabrikasında', 'minik robotların atölyesinde', 'köyün kalbinde', 'ilk sabahın tepesinde'],
  y: arazi.dag(.34, 15, 3), renk: boya('#5a7a8a', '#4a6a7e', '#3a5670', 60), sky: { top: '#1e2a5a', bot: '#c88aa8', fog: '#7a6a98', sun: '#ffd8c0', si: 1.9, amb: '#dce4ff', gr: '#5a6a88', ai: 2.1, night: .35 },
  kapi: [-28, 100], ken: 'The sleepy round door', kyazi: 'Köye gir', donus: ['Good night, robots!', 'Kasabadasın. Saçların elektrikten dimdik'], kapali: ['The door is snoring', 'Kapı horluyor. Önce gece bekçisi Pia ile konuş'], knere: 'Kasabanın güneyindeki uykucu kapıdan', env: [['gece', 0, 1.2], ['calisma', 0, .5]],
  ik: { kv63: '<path d="M13 2L5 13h5l-1 9 9-12h-5.500z"/><path d="M3 5l1.500 1.500M21 17l-1.500-1.500M3 19l2-1"/>', rb63: '<rect x="6" y="8" width="12" height="10" rx="2"/><path d="M12 8V4M9 12.500h.010M15 12.500h.010M9 15.500h6M4 11v4M20 11v4M9 18v3M15 18v3"/><circle cx="12" cy="3.500" r="1"/>' },
  sarki: [['robotkoy', 'Mors Alfabesiyle Ninni', 'Uykulu, tıkırtılı bir ninni']],
  rozet: [['sabah63', 'Günaydın!', '63. bölümü tamamla, köy uyansın', K => K.gorev.sabah63], ['kivilcim63', 'Çalar saat', 'Kıvılcımla 12 robotu uyandır', K => Object.keys(K.kivilcim63 || {}).length >= 12]],
  toyun: [['uyandir63', 'rb63', 'Robotu uyandır', 'Kıvılcımla doğru resmin robotunu uyandır', 'meydan63'], ['zincir63', 'kv63', 'Kıvılcım zinciri', 'Kıvılcımı doğru resme giden direğe at', 'kalp63']],
  yeni3: { uyandir63: ['meydan63y', 'pia63'], zincir63: ['zihin63y', 'brum63'] },
  kisi: [
    ['pia63', 'meydan63y', 'uyandir63', 'I slept for three days! When I woke up, two hundred robots had made me breakfast. It was mostly screws.', 'Üç gün uyudum! Uyandığımda iki yüz robot bana kahvaltı hazırlamıştı. Çoğu vidaydı.', 'Wake the right robot with a spark!', 'Doğru robotu kıvılcımla uyandır!', 'Good morning, you!', 'Günaydın sana!'],
    ['brum63', 'zihin63y', 'zincir63', 'I dreamed last night. I was a toaster. I was very good at it.', 'Dün gece rüya gördüm. Ekmek kızartma makinesiydim. Bu işte çok iyiydim.', 'Send the spark to the right picture!', 'Kıvılcımı doğru resme gönder!', 'Correct. I am smiling inside.', 'Doğru. İçimden gülümsüyorum.'],
    ['theo62', 'hol62y', 'boyut62', 'The robots get a lot of letters now. They write them to themselves, and they are always surprised.', 'Robotlara artık çok mektup geliyor. Kendilerine yazıyorlar ve her seferinde şaşırıyorlar.', 'Put a big cube in front of the right picture!', 'Doğru resmin önüne büyük bir küp koy!', 'Big enough to live in!', 'İçinde yaşanacak kadar büyük!'],
    ['ines62', 'ayna62y', 'yedi62', 'I drew a window for Brum. He looks out of it, and he says, "Interesting." That is love.', 'Brum için bir pencere çizdim. Oradan bakıyor ve "İlginç" diyor. Bu sevgi demek.', 'Find the door with the right picture!', 'Doğru resmin olduğu kapıyı bul!', 'The house likes you!', 'Ev seni sevdi!'],
  ],
  sapka: [['ampul63', 'Ampul şapka', 690], ['uyku63s', 'Uyku şapkası', 540]], arac: [['*hasere63', 'Robot böcek', 5600]],
  wear: {
    ampul63: b => { b.cyl(0, .06, 0, .3, .12, '#8a94a8', 18).add(G.tor(.14), 0, .1, 0, .34, .34, .5, '#5a6480', 0, PI / 2).sph(0, .5, 0, .36, .4, .36, '#ffe8a0', 18, 14).cyl(0, .16, 0, .17, .16, '#c8ccd8', 14); for (let i = 0; i < 3; i++) b.add(G.tor(.05), 0, .44, 0, .12, .16, .3, '#ff9a2a', i * 1.05, 0); },
    uyku63s: b => { b.add(G.tor(.2), 0, .06, 0, .38, .38, .6, '#fffaf0', 0, PI / 2).cyl(0, .08, 0, .37, .24, '#5a78c8', 20, .84).add(G.cyl(14, .5), .14, .46, 0, .3, .36, .3, '#5a78c8', 0, 0, -.7).add(G.cyl(12, .5), .4, .5, 0, .15, .36, .15, '#4a68b8', 0, 0, -1.9).sph(.58, .36, 0, .1, .1, .1, '#fffaf0', 10, 8); for (let i = 0; i < 5; i++) b.sph(Math.sin(i * 1.3) * .36, .2, Math.cos(i * 1.3) * .36, .04, .04, .02, '#ffe27a', 6, 5); },
  },
  giysi: [['g_bekci63', 'ceket', 'night guard coat', 'gece bekçisi paltosu', 710, { c: '#2a3a6a', yaka: '#ffcf2e' }], ['g_63', 'ust', 'robot pyjamas', 'robotlu pijama', 300, { c: '#7ab0d8' }], ['g_corap63', 'ayak', 'electric socks', 'elektrikli çorap', 260, { c: '#ffcf2e' }]],
  esyaYap: {
    robot63e: b => { b.box(0, .06, 0, .5, .5, .4, '#8ab0c8', 0, 0).box(0, .6, 0, .42, .34, .36, '#a8c8dc', 0, 0).box(0, .68, .18, .32, .12, .02, '#22304a', 0, 0); for (const s of [-1, 1]) b.box(s * .09, .73, .2, .1, .02, .01, '#8ae0ff', 0, 0).box(s * .32, .2, .04, .12, .34, .16, '#6a90a8', 0, 0).box(s * .13, 0, .1, .16, .08, .34, '#5a6480', 0, 0); b.cyl(0, .94, 0, .02, .16, '#5a6480', 6).sph(0, 1.14, 0, .05, .05, .05, '#ffcf2e', 8, 6).box(0, .26, .21, .2, .14, .01, '#ffcf2e', 0, 0); },
    lamba63: b => { b.cyl(0, 0, 0, .3, .06, '#5a6480', 20).cyl(0, .06, 0, .05, .3, '#c8ccd8', 8).sph(0, .68, 0, .34, .34, .34, '#d8ecff', 18, 14).sph(0, .68, 0, .08, .08, .08, '#8a5ae0', 9, 7); for (let i = 0; i < 6; i++) b.add(G.cyl(5, 1), Math.sin(i * 1.05) * .17, .68 + Math.cos(i * 1.9) * .14, Math.cos(i * 1.05) * .17, .014, .3, .014, '#a878ff', i * 1.05, 1.2); },
  },
  esya: [['robot63e', '*robot63e', 'sleepy little robot', 'uykucu minik robot', 520, 78, 14, 0, 1, 0, .6, .5], ['lamba63', '*lamba63', 'lightning lamp', 'şimşek lambası', 490, 81, 14, 0, 1, 0, .5, .5]],
  kadro: {
    pia63: { m: 'hoodie-man', s: .9, skin: '#e8b894', hair: '#a84a2a', c: { DarkGrey: '#2a3a6a', Grey: '#3a4a80', White: '#ffcf2e', Black: '#1e2848' }, w: [], ad: 'Pia' },
    brum63: { m: 'casual-man', s: 1.06, skin: '#8ab0c8', hair: '#5a7088', brow: '#4a6078', c: { Red_Dark: '#6a90a8', LightBlue: '#5a6c84', LightBrown: '#4a5a70', White: '#c8d8e4' }, w: ['ampul63'], ad: 'Brum' },
  },
  sahne(y, K1) { if (K1.sabah63) { y('brum63', 'sabah63y', 2.6, 1); } },
});
