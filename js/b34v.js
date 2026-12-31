// 34. bölümün bilgileri: Sessiz Ülke, eşyalar, rozetler ve tekrar oyunları (B1 finali)
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 34,
  bolge: { sessiz34g: {
    n: 34, ad: 'Sessiz Ülke', E: 46, R: 120, mini: '#9aa0b4', duvar: '#4a4e64', acik: 'radyo34', cikYazi: 'Kasabaya dön', hosgeldin: ['The Silent Land', 'Sessiz Ülke. Kendi ayak seslerini duyuyorsun'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z); return d < 46 ? 0 : (1.6 + 1.6 * Math.sin((d - 46) * .42)) * Math.min(1, (d - 46) / 8) + Math.max(0, d - 74) * .2; },
    renk(c, x, z, y, e, r) { const d = Math.hypot(x, z); c.set(Math.sin((d - 46) * .42) > 0 ? '#b0b6ca' : '#8e94aa'); c.offsetHSL(0, 0, (r - .5) * .03); },
    sky: ['sssky34', { top: '#5a6488', bot: '#d8dcea', fog: '#c0c6d8', sun: '#f4f0ff', si: 1.7, amb: '#e8ecff', gr: '#8a90a8', ai: 1.9, el: .7, az: 1, night: .05, fn: 50, ff: 200 }],
    kapi: { x: 13, z: 26, r: 3.2, a: 0, on: 3.2, sabit: 1, yer: 'radyo34y', en: 'The big old radio', yazi: 'Radyonun içine gir', yaz: 5.6, donus: ['Back in town', 'Kasabadasın. Kuşların sesi ne güzelmiş'], kapali: ['No signal', 'Radyo cızırdıyor. Önce Vivi ile konuş'], nerede: 'Kasabanın ortasındaki dev radyodan ya da haritadan git.', post: [[-1.5, 0, 1, 3], [1.5, 0, 1, 3]] },
    yerler: { bkap34: ['The old radio', 0, 37, 0], sokak34y: ['The silent street', -18, 16, -PI / 2], pazar34y: ['The quiet market', 18, 15, PI / 2], mutfak34y: ['The little kitchen', 24, -8, PI / 2], banka34y: ['The bank of voices', -23, -9, -PI / 2], kule34y: ['The silent tower', 0, -19, PI] },
    harita: { bkap34: [0, 6], sokak34y: [-6, 3], pazar34y: [6, 3], mutfak34y: [6, -2], banka34y: [-6, -2], kule34y: [0, -5] },
    env: [['wind', 0, 6]],
  } },
  nerede: { radyo34y: 'kasabanın ortasındaki dev radyonun önünde', sokak34y: 'Sessiz Ülke\'de, sokağın başında', pazar34y: 'sessiz pazarın önünde', mutfak34y: 'küçük mutfağın önünde', banka34y: 'bankanın önünde', kule34y: 'sessiz kulenin altında' },
  ik: { ses34: '<path d="M4 9v6h4l6 5V4L8 9zM17 8c2 2 2 6 0 8M20 5c4 4 4 10 0 14"/>', zipla34: '<path d="M12 13V3M8 7l4-4 4 4M5 17c4-2 10-2 14 0M7 21c3-1.2 7-1.2 10 0"/>', radyo34: '<path d="M3 9h18v11H3zM7 9l9-6"/><circle cx="8" cy="14.5" r="2.5"/><path d="M14 13h4M14 16h4"/>', kus34: '<path d="M3 15c5 0 6-7 11-7 3 0 4 2 4 4l3 1-3 1c0 4-4 6-8 6-3 0-5-1-7-5zM15 11h.1"/>' },
  sarki: [['sessizlik', 'Büyük Sessizlik', 'Yavaşça uyanan, umutlu bir ezgi']], sarkiYer: { sessiz34g: 'sessizlik' },
  sand: [[1186, 19216], [1216, 19186]],
  rozet: [['kule34', 'Sesler geri geldi', '34. bölümü tamamla, Sessiz Ülke yeniden konuşsun', K => K.gorev.kule34], ['kus34', 'Kuşların sesi', 'Sesinle 12 suskun kuşu uyandır', K => Object.keys(K.kus34 || {}).length >= 12]],
  toyun: [['frekans34', 'radyo34', 'Radyo avı', 'Frekansı çevir, doğru resmin yayınını bul', 'radyo34'], ['yanki34', 'kus34', 'Kuş korosu', 'Doğru resmi taşıyan kuşa sesini ulaştır', 'sokak34']],
  yeni3: { frekans34: ['bkap34', 'vivi'], yanki34: ['sokak34y', 'penn'] },
  kisi: [
    ['vivi', 'bkap34', 'frekans34', 'Good morning, listeners! There is something strange on the air.', 'Günaydın dinleyiciler! Yayında tuhaf bir şey var.', 'Turn the dial, and find the right picture.', 'Düğmeyi çevir ve doğru resmi bul.', 'Loud and clear! You are my favourite listener.', 'Net ve gür! En sevdiğim dinleyicimsin.'],
    ['penn', 'sokak34y', 'yanki34', 'The birds are singing again, and I can\'t count my money.', 'Kuşlar yine ötüyor ve paramı sayamıyorum.', 'Say hello to the bird with the right picture.', 'Doğru resimli kuşa merhaba de.', 'It said thank you. I think. I don\'t speak bird.', 'Teşekkür etti. Sanırım. Ben kuşça bilmem.'],
    ['velour', 'cati33', 'aski33', 'Red socks are in fashion this year. The Count started it!', 'Bu yıl kırmızı çoraplar moda. Kont başlattı!', 'Wait for the right picture, and pull it down.', 'Doğru resmi bekle ve onu aşağı çek.', 'Wonderful, darling! Simply wonderful!', 'Harika canım! Tek kelimeyle harika!'],
    ['saffron', 'ocak33', 'tabak33', 'I made a new soup. It talks. I will not say more.', 'Yeni bir çorba yaptım. Konuşuyor. Daha fazlasını söylemem.', 'Take the plate with the right picture!', 'Doğru resimli tabağı al!', 'Good eyes! Sit down, eat something.', 'Gözlerin keskin! Otur, bir şeyler ye.'],
  ],
  sapka: [['kulaklik34', 'Radyocu kulaklığı', 400], ['gramofon34', 'Gramofon şapka', 620]], arac: [['*mikro34', 'Mikrofon araba', 2300]],
  wear: {
    kulaklik34: b => { b.add(G.tor(.1, PI), 0, 0, 0, .26, .33, .3, '#e2352c'); for (const s of [-1, 1]) b.add(G.cyl(18, 1), s * .26, -.05, 0, .11, .08, .11, '#22242c', 0, 0, PI / 2).add(G.cyl(18, 1), s * .305, -.05, 0, .075, .03, .075, '#ffcf5a', 0, 0, PI / 2); b.box(.29, -.16, .14, .03, .03, .26, '#22242c', 0, .3).sph(.27, -.21, .27, .05, .05, .05, '#4a5468', 8, 6); },
    gramofon34: b => { b.box(0, 0, 0, .42, .12, .36, '#8a5a34', 0, 0).box(0, .11, 0, .46, .03, .4, '#ffcf5a', 0, 0).cyl(-.03, .14, .02, .15, .025, '#16181f', 24).cyl(-.03, .165, .02, .05, .012, '#e2352c', 14).box(.16, .14, -.1, .03, .14, .03, '#ffcf5a', 0, 0); for (let i = 0; i < 6; i++) b.add(G.cyl(16, 1.25), .13 - i * .015, .3 + i * .045, -.08 + i * .05, .03 + i * .03, .07, .03 + i * .03, i > 4 ? '#ffe08a' : '#ffcf5a', 0, .7); },
  },
  giysi: [['g_radyo34', 'ceket', 'radio jacket', 'radyocu ceketi', 460, { c: '#e2352c', yaka: '#ffffff' }], ['g_nota34', 'ust', 'music shirt', 'notalı tişört', 210, { c: '#3a3a6a' }], ['g_gumus34', 'ayak', 'silver shoes', 'gümüş ayakkabı', 260, { c: '#c8d0dc' }]],
  esyaYap: {
    radyoev34: b => { b.box(0, 0, 0, 1.3, .8, .5, '#c8303a', 0, 0).box(0, .8, 0, 1.36, .06, .56, '#ffcf5a', 0, 0).add(G.cyl(24, 1), -.34, .42, .25, .24, .04, .24, '#22242c', 0, PI / 2).box(.3, .54, .26, .5, .2, .03, '#fff4d8', 0, 0).box(.36, .54, .28, .02, .2, .02, '#e2352c', 0, 0); for (const s of [-1, 1]) b.add(G.cyl(14, 1), .3 + s * .14, .26, .28, .07, .06, .07, '#ffcf5a', 0, PI / 2); b.cyl(.5, .86, -.1, .015, .7, '#d8dce4', 6).sph(.5, 1.58, -.1, .04, .04, .04, '#d8dce4', 7, 5); },
    kupa34: b => { b.cyl(0, 0, 0, .5, .9, '#3a3a5a', 24).cyl(0, .9, 0, .54, .08, '#ffcf5a', 24).cyl(0, .98, 0, .22, .12, '#ffcf5a', 18).cyl(0, 1.1, 0, .06, .24, '#ffcf5a', 10).cyl(0, 1.34, 0, .2, .5, '#ffd94a', 24, 1.6); for (const s of [-1, 1]) b.add(G.tor(.16), s * .38, 1.62, 0, .16, .18, .2, '#ffcf5a'); b.sph(0, 2, 0, .16, .16, .16, '#ffffff', 12, 9).box(0, .36, .5, .5, .3, .03, '#ffffff', 0, 0).box(-.08, .4, .52, .05, .22, .02, '#e2352c', 0, 0).box(.1, .4, .52, .05, .22, .02, '#e2352c', 0, 0); },
  },
  esya: [['radyoev34', '*radyoev34', 'old radio', 'eski radyo', 380, 3.4, 12.5, PI, 1, 0, .6, .3], ['kupa34', '*kupa34', 'golden trophy', 'altın kupa', 100, 6.6, 6.6, 0, 1, 0, .5, .5]],
  kadro: {
    vivi: { m: 'woman-b', s: 1, skin: '#f0c39d', hair: '#ff6aa8', brow: '#a83a6a', c: { White: '#e2352c', Grey: '#3a3a5a', Hair_Blond: '#ff6aa8', Hair_Brown: '#e84a90', Orange: '#ffffff' }, w: ['kulaklik34'], ad: 'Vivi' },
    penn: { m: 'business-man', s: 1.04, skin: '#d99a6c', hair: '#4a3a2a', brow: '#3a2a1c', c: { Suit: '#2a7a5a', Black: '#1e5a42', Tie: '#ffcf5a', White: '#ffffff' }, w: ['gozluk'], ad: 'Mr Penn' },
    fisil: { m: 'casual-man', s: .74, skin: '#b8bcc8', hair: '#8a90a2', brow: '#6a7082', c: { Red_Dark: '#9aa0b2', LightBlue: '#7a8092', LightBrown: '#aab0c0', White: '#c8ccd8' }, w: [], ad: 'Whisper' },
  },
  ani: [],
  sahne(y, K1) { if (K1.radyo34) y('vivi', 'bkap34', 2.4, 0); if (K1.pazar34) y('penn', 'pazar34y', -2.4, 1); if (K1.kule34) y('fisil', 'kule34y', 2.4, 2); },
};
void TAU;
