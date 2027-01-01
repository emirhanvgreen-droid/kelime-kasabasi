// 59. bölümün bilgileri: Hangar 59, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';
import { V55, arazi, boya } from './kit55v.js';

const PI = Math.PI;
export default V55(59, {
  key: 'hangar59g', ad: 'Hangar 59', mini: '#a8b088', hos: ['Hangar 59', 'Hiç uçmamış bir uçağın evindesin'],
  id: ['depo59', 'bilgi59', 'tasarim59', 'motor59', 'kule59', 'ucus59'], yen: ['The warehouse of lost parts', 'The computer that laughs', 'The drawing room', 'The engine workshop', 'The control tower', 'The runway'], ner: ['kayıp parçalar deposunda', 'gülen bilgisayarın kapısında', 'çizim odasında', 'motor atölyesinde', 'kontrol kulesinin dibinde', 'pistin başında'],
  y: arazi.duz(0, 6), renk: boya('#a8b088', '#b8c078', '#98a868', 66), sky: { top: '#4a90e0', bot: '#f0f4e8', fog: '#dce8e8' },
  kapi: [-134, -2], ken: 'The old hangar door', kyazi: 'Hangara gir', donus: ['Fasten your seat belt!', 'Kasabadasın. Saçlarını pervane dağıtmış'], kapali: ['The door is too heavy', 'Kapı çok ağır. Önce mühendis Runa ile konuş'], knere: 'Kasabanın batı ucundaki hangar kapısından', env: [['hangar', 0, 1.6], ['airfield', 0, .8]],
  ik: { ag59: '<path d="M3 10h18v5H3zM9.500 8.500h5v8h-5z"/><path d="M6 7l1.500-3L9 7M7.500 4v3M16 17l1.500 3 1.500-3M17.500 20v-3"/>', pv59: '<circle cx="12" cy="12" r="2"/><path d="M12 10c-3-2-3-7 0-8 3 1 3 6 0 8zM12 14c3 2 3 7 0 8-3-1-3-6 0-8zM10 12c-2 3-7 3-8 0 1-3 6-3 8 0zM14 12c2-3 7-3 8 0-1 3-6 3-8 0z"/>' },
  sarki: [['hangar', 'Altmış Yıllık Kalkış', 'Umutlu, parlak, pistte hızlanan']],
  rozet: [['ucus59', 'İlk uçuş', '59. bölümü tamamla, uçak havalansın', K => K.gorev.ucus59], ['agir59', 'Tüy ve kaya', 'Hafifleyip rüzgârla 12 bayrağa yüksel', K => Object.keys(K.agir59 || {}).length >= 12]],
  toyun: [['ruzgar59', 'pv59', 'Rüzgârla yüksel', 'Hafifle, doğru resmin üfleyicisiyle yüksel', 'depo59'], ['plaka59', 'ag59', 'Ağır plaka', 'Ağırlaş, doğru resmin plakasına bas', 'kule59']],
  yeni3: { ruzgar59: ['depo59y', 'runa59'], plaka59: ['tasarim59y', 'bolt59'] },
  kisi: [
    ['runa59', 'depo59y', 'ruzgar59', 'The captain flies every morning now. He sends me photographs of his own shoes, because he doesn\'t look down.', 'Kaptan artık her sabah uçuyor. Bana kendi ayakkabılarının fotoğrafını gönderiyor, çünkü aşağı bakmıyor.', 'Be light, and fly up at the right picture!', 'Hafifle ve doğru resimde yüksel!', 'Up you go!', 'Yukarı!'],
    ['bolt59', 'tasarim59y', 'plaka59', 'I am seventy nine, and I have a new job. My mother would say, "Finally."', 'Yetmiş dokuz yaşındayım ve yeni bir işim var. Annem olsa "Nihayet" derdi.', 'Be heavy, and press the right picture!', 'Ağırlaş ve doğru resme bas!', 'Strong as an engine!', 'Motor gibi güçlü!'],
    ['otto58', 'posta58y', 'kurye58', 'Runa asked me for a kite. Now it is tied to the plane. They are very happy together.', 'Runa benden uçurtma istedi. Şimdi uçağa bağlı. Birlikte çok mutlular.', 'Ride fast, and bring the parcel to the right picture!', 'Hızlı sür ve paketi doğru resme götür!', 'On time! Like lunch!', 'Tam vaktinde! Öğle yemeği gibi!'],
    ['grind58', 'toplanti58y', 'serit58', 'I flew in that plane. There was no meeting. We just looked out of the window. I recommend it.', 'O uçakla uçtum. Toplantı yoktu. Yalnızca pencereden baktık. Tavsiye ederim.', 'Ride through the lane with the right picture!', 'Doğru resmin olduğu şeritten geç!', 'Excellent. Now have a biscuit.', 'Mükemmel. Şimdi bir bisküvi ye.'],
  ],
  sapka: [['pilot59', 'Eski pilot başlığı', 680], ['perv59', 'Pervaneli kep', 740]], arac: [['*ucak59', 'Yerde giden uçak', 5200]],
  wear: {
    pilot59: b => { b.sph(0, .06, 0, .41, .36, .42, '#8a5a34', 18, 12); for (const s of [-1, 1]) { b.sph(s * .36, -.14, 0, .1, .2, .15, '#7a4a28', 9, 7).add(G.cyl(18, 1), s * .16, .22, .34, .14, .07, .14, '#a8e0f4', 0, PI / 2 - .5).add(G.tor(.16), s * .16, .22, .36, .14, .14, .14, '#c8902a', 0, -.5); } b.box(0, .2, .36, .1, .04, .06, '#c8902a', 0, 0); },
    perv59: b => { b.sph(0, .06, 0, .39, .3, .4, '#e8483a', 18, 11).box(0, .02, .4, .42, .05, .3, '#c8342a', 0, 0).cyl(0, .34, 0, .03, .16, '#c8ccd8', 7).box(0, .48, 0, .9, .03, .13, '#ffcf2e', .5, 0).sph(0, .5, 0, .06, .06, .06, '#4a90e8', 8, 6); },
  },
  giysi: [['g_tulum59', 'ceket', 'flight jacket', 'pilot ceketi', 690, { c: '#7a5234', yaka: '#f0e0c0' }], ['g_59', 'ust', 'Hangar 59 T-shirt', 'Hangar 59 tişörtü', 290, { c: '#5a7a9a' }], ['g_bot59', 'ayak', 'heavy boots', 'ağır botlar', 370, { c: '#4a4a54' }]],
  esyaYap: {
    ucak59e: b => { b.cyl(0, 0, 0, .44, .08, '#8a5a34', 20).cyl(0, .08, 0, .03, .6, '#c8ccd8', 6).sph(0, .86, 0, .2, .2, .62, '#e8483a', 16, 11).box(0, .9, .06, 1.7, .05, .34, '#f4f0e4', 0, 0).box(0, .9, -.5, .6, .04, .2, '#f4f0e4', 0, 0).box(0, .92, -.52, .04, .3, .2, '#f4f0e4', 0, 0).sph(0, 1.02, .1, .12, .1, .16, '#a8e0f4', 9, 7).box(0, .84, .66, .6, .06, .03, '#ffcf2e', .6, 0).sph(0, .86, .66, .05, .05, .05, '#5a6480', 7, 5); },
    beyin59: b => { b.box(0, 0, 0, 1, 1.5, .7, '#e8e0cc', 0, 0).box(0, .8, .36, .8, .54, .04, '#1a3a2a', 0, 0); for (const s of [-1, 1]) b.box(s * .18, 1.1, .39, .1, .12, .02, '#6ad05a', 0, 0); b.add(G.tor(.14, PI), 0, 1.02, .39, .2, .16, .1, '#6ad05a', 0, 0, PI); for (let i = 0; i < 4; i++) b.cyl(-.3 + i * .2, .5, .36, .05, .05, ['#e8483a', '#ffcf2e', '#4ac86a', '#4a90e8'][i], 8); b.cyl(.3, 1.5, 0, .03, .4, '#8a94a8', 5).sph(.3, 1.94, 0, .07, .07, .07, '#e8483a', 8, 6); },
  },
  esya: [['ucak59e', '*ucak59e', 'little Albatross', 'küçük uçak', 520, 78, 14, 0, 1, 0, .8, .5], ['beyin59', '*beyin59', 'the laughing computer', 'gülen bilgisayar', 500, 81, 14, 0, 1, 0, .6, .5]],
  kadro: {
    runa59: { m: 'worker-woman', s: .94, skin: '#a8683e', hair: '#22141a', c: { Orange: '#4a78a8', Yellow: '#4a78a8', DarkGrey: '#3a4a64', Grey: '#5a7a9a', White: '#ffcf2e', LightBlue: '#4a78a8' }, w: [], ad: 'Runa' },
    bolt59: { m: 'casual-man', s: .97, skin: '#e8c0a4', hair: '#f4f4f8', brow: '#e0e0e8', c: { Red_Dark: '#7a5234', LightBlue: '#5a4a3a', LightBrown: '#7a5234', White: '#f4f0e4' }, w: ['pilot59'], ad: 'Captain Bolt' },
  },
  sahne(y, K1) { if (K1.ucus59) { y('runa59', 'ucus59y', 2.6, 1); } },
});
