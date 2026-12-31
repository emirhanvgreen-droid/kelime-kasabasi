// 35. bölümün bilgileri: Ölçüler Adası, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 35,
  bolge: { olcu35g: {
    n: 35, ad: 'Ölçüler Adası', E: 46, R: 120, mini: '#8fd0c0', duvar: '#c8a050', acik: 'uzay35', cikYazi: 'Kasabaya dön', hosgeldin: ['The Island of Measures', 'Ölçüler Adası. Burada her şeyin boyu değişebilir'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(z, x); return d < 46 ? 0 : -Math.min(5, (d - 46) * .5) + Math.max(0, d - 66) * (.25 + .2 * Math.sin(a * 7)); },
    renk(c, x, z, y, e, r) { const d = Math.hypot(x, z); c.set(d < 52 ? '#f0dca8' : y < -1 ? '#58b8d8' : '#7ac8a8'); c.offsetHSL(0, 0, (r - .5) * .04); },
    sky: ['olsky35', { top: '#3a88d8', bot: '#ffeccc', fog: '#e8e4d0', sun: '#fff2d0', si: 2.2, amb: '#fff8ec', gr: '#b0b898', ai: 1.7, el: .8, az: .7, night: 0, fn: 60, ff: 220 }],
    kapi: { x: 52, z: 93, r: 3.4, a: PI, on: 4.4, sabit: 1, yer: 'tele35y', en: 'The giant telescope', yazi: 'Teleskobun içine tırman', yaz: 8, donus: ['Back in town', 'Kasabadasın. Her şey doğru boyda, galiba'], kapali: ['Out of focus', 'Mercek bulanık. Önce Profesör Tilda ile konuş'], nerede: 'Kasabanın kuzeyindeki dev teleskoptan ya da haritadan git.', post: [[0, 0, 1.6, 4], [-2.2, -1.6, .4, 4], [2.2, -1.6, .4, 4]] },
    yerler: { bkap35: ['The big lens', 0, 37, 0], cetvel35y: ['The ruler road', 15, 18, PI / 2], dil35y: ['The village of tongues', -19, 16, -PI / 2], zaman35y: ['The clock valley', 25, -8, PI / 2], lab35y: ['The laboratory', -24, -9, -PI / 2], gol35y: ['The top of the island', 0, -19, PI] },
    harita: { bkap35: [0, 6], cetvel35y: [6, 3], dil35y: [-6, 3], zaman35y: [6, -2], lab35y: [-6, -2], gol35y: [0, -5] },
    env: [['wind', 0, 5]],
  } },
  nerede: { tele35y: 'kasabanın kuzeyindeki dev teleskobun önünde', cetvel35y: 'Ölçüler Adası\'nda, cetvel yolunda', dil35y: 'diller köyünün girişinde', zaman35y: 'saat vadisinin başında', lab35y: 'laboratuvarın kapısında', gol35y: 'adanın tepesine çıkan yolda' },
  ik: { goz35: '<path d="M2 12c4-7 16-7 20 0-4 7-16 7-20 0z"/><circle cx="12" cy="12" r="3.4"/>', cu35: '<path d="M12 21V3M7 8l5-5 5 5M7 16l5 5 5-5"/>', ck35: '<path d="M12 2v7M8 6l4 4 4-4M12 22v-7M8 18l4-4 4 4M4 12h16"/>', cet35: '<path d="M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l3 3M13 6l2 2"/>', tele35: '<path d="M3 13l13-7 3 5-13 6zM10 15l-3 6M12 14l4 7"/>' },
  sarki: [['olcu', 'Dev ve Minik', 'Meraklı, tıkır tıkır bir keşif ezgisi']], sarkiYer: { olcu35g: 'olcu' },
  sand: [[1186, 19816], [1216, 19786]],
  rozet: [['olcu35', 'Tam ölçüsünde', '35. bölümü tamamla, söylentiyi kısalt', K => K.gorev.soylenti35], ['boy35', 'Terzi gözü', 'Cetvelinle 12 şeyi doğru boya getir', K => Object.keys(K.boy35 || {}).length >= 12]],
  toyun: [['kuyruklu35', 'tele35', 'Yıldız avı', 'Doğru resmi taşıyan yıldızı gözünle takip et', 'uzay35'], ['direk35', 'cet35', 'Uzayan direkler', 'Cetvelinle doğru resme uzan', 'cetvel35']],
  yeni3: { kuyruklu35: ['bkap35', 'tilda'], direk35: ['dil35y', 'babil'] },
  kisi: [
    ['tilda', 'bkap35', 'kuyruklu35', 'Good evening! Or morning. My clock is the wrong size.', 'İyi akşamlar! Ya da günaydın. Saatimin boyu yanlış.', 'Follow the star with the right picture, and don\'t blink!', 'Doğru resimli yıldızı izle, gözünü kırpma!', 'Excellent eyes! I should build a telescope around you.', 'Mükemmel gözler! Etrafına bir teleskop kurmalıyım.'],
    ['babil', 'dil35y', 'direk35', 'Hello! Hola! I found my words, but some of them are very high up.', 'Merhaba! Hola! Sözcüklerimi buldum ama bazıları çok yüksekte.', 'Make the pole taller, and reach the right picture.', 'Direği uzat ve doğru resme ulaş.', 'Bravo! That means bravo in every language.', 'Bravo! Bu her dilde bravo demek.'],
    ['vivi', 'radyo34y', 'frekans34', 'Good morning! The Silent Land has its own radio show now.', 'Günaydın! Artık Sessiz Ülke\'nin de bir radyo programı var.', 'Turn the dial, and find the right picture.', 'Düğmeyi çevir ve doğru resmi bul.', 'Loud and clear! Stay with us.', 'Net ve gür! Bizden ayrılma.'],
    ['penn', 'sokak34y', 'yanki34', 'The birds asked me for a loan this morning. Birds!', 'Kuşlar bu sabah benden borç istedi. Kuşlar!', 'Say hello to the bird with the right picture.', 'Doğru resimli kuşa merhaba de.', 'Thank you. They promise to pay in feathers.', 'Teşekkürler. Tüyle ödeyeceklerine söz veriyorlar.'],
  ],
  sapka: [['mercek35', 'Bilgin gözlüğü ve bere', 420], ['satelit35', 'Gezegenli taç', 680]], arac: [['*mezura35', 'Mezura araba', 2400]],
  wear: {
    mercek35: b => { b.add(G.sph(20, 12, 0, PI / 2), 0, .02, 0, .3, .2, .3, '#3a5ab0').cyl(0, 0, 0, .31, .05, '#ffcf5a', 22).sph(0, .23, 0, .05, .05, .05, '#ffcf5a', 8, 6); for (const s of [-1, 1]) b.add(G.tor(.16), s * .11, -.12, .27, .085, .085, .1, '#c8904a'); },
    satelit35: b => { b.add(G.tor(.1), 0, .02, 0, .3, .3, .24, '#ffcf5a', 0, PI / 2).cyl(0, .02, 0, .012, .3, '#d8dce4', 6).sph(0, .42, 0, .13, .13, .13, '#ff8a4a', 14, 10).add(G.tor(.07), 0, .42, 0, .22, .22, .1, '#ffe08a', .3, 1.3); for (const [a, r, c] of [[0, .3, '#6ac8ff'], [2.1, .3, '#ff7ac0'], [4.2, .3, '#7ae08a']]) b.sph(Math.sin(a) * r, .2, Math.cos(a) * r, .055, .055, .055, c, 9, 7).cyl(Math.sin(a) * r, .02, Math.cos(a) * r, .008, .16, '#d8dce4', 5); },
  },
  giysi: [['g_bilim35', 'ceket', 'white lab coat', 'beyaz laboratuvar önlüğü', 420, { c: '#f4f6fa', yaka: '#8ac8f0' }], ['g_yildiz35', 'ust', 'galaxy shirt', 'galaksi tişörtü', 240, { c: '#2a2a6a' }], ['g_sari35', 'ayak', 'yellow boots', 'sarı bot', 230, { c: '#ffcf2e' }]],
  esyaYap: {
    teleskop35: b => { for (let i = 0; i < 3; i++) { const a = i * 2.09; b.box(Math.sin(a) * .32, 0, Math.cos(a) * .32, .07, 1.2, .07, '#8a5a34', a, -.28); } b.add(G.cyl(18, 1.2), 0, 1.5, .1, .17, 1.3, .17, '#e8b04a', 0, 1.15).add(G.cyl(18, 1), 0, 1.78, .68, .24, .2, .24, '#c8803a', 0, 1.15).add(G.cyl(14, 1), 0, 1.22, -.52, .1, .16, .1, '#22242c', 0, 1.15); },
    kure35: b => { b.cyl(0, 0, 0, .34, .1, '#8a5a34', 22).cyl(0, .1, 0, .05, .3, '#ffcf5a', 10).sph(0, .86, 0, .44, .44, .44, '#2a4a9a', 22, 16).add(G.tor(.05), 0, .86, 0, .54, .54, .5, '#ffcf5a', 0, .4); for (let i = 0; i < 26; i++) { const a = i * 2.4, u = -1 + i / 12.6, r = Math.sqrt(Math.max(0, 1 - u * u)); b.sph(Math.sin(a) * r * .44, .86 + u * .44, Math.cos(a) * r * .44, .02, .02, .02, '#ffffff', 5, 4); } },
  },
  esya: [['teleskop35', '*teleskop35', 'brass telescope', 'pirinç teleskop', 460, 11.5, 2.4, PI, 1, 0, .5, .5], ['kure35', '*kure35', 'star globe', 'yıldız küresi', 340, 13.2, -2.4, 0, 1, 0, .5, .5]],
  kadro: {
    tilda: { m: 'woman-b', s: .98, skin: '#f0c39d', hair: '#e8e8f0', brow: '#b8b8c8', c: { White: '#f4f6fa', Grey: '#3a5ab0', Hair_Blond: '#e8e8f0', Hair_Brown: '#d0d0de', Orange: '#8ac8f0' }, w: ['mercek35'], ad: 'Professor Tilda' },
    babil: { m: 'casual-man', s: 1.02, skin: '#c98f62', hair: '#22242c', brow: '#22242c', c: { Red_Dark: '#2fa58a', LightBlue: '#4a3a6a', LightBrown: '#ffcf5a', White: '#ffffff' }, w: ['gozluk'], ad: 'Babil' },
    golge35: { m: 'casual-man', s: .7, skin: '#3a3658', hair: '#2a2644', brow: '#1a1830', c: { Red_Dark: '#46416a', LightBlue: '#35304f', LightBrown: '#4a4570', White: '#8a84b0' }, w: [], ad: 'Rumour' },
  },
  ani: [],
  sahne(y, K1) { if (K1.uzay35) y('tilda', 'bkap35', 2.6, 0); if (K1.dil35) y('babil', 'dil35y', -2.6, 1); if (K1.soylenti35) y('golge35', 'gol35y', 2.6, 2); },
};
void TAU;
