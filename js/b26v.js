// 26. bölümün bilgileri: Gizli Laboratuvar, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 26,
  bolge: { lab26g: {
    n: 26, ad: 'Gizli Laboratuvar', E: 48, R: 110, mini: '#5a6a84', duvar: '#2a3448', acik: 'deney26', cikYazi: 'Yukarı çık', hosgeldin: ['The secret laboratory', 'Gizli laboratuvar. Dokuz her şeyi görüyor'], cikis: [0, -42], gel: [0, -34, 0],
    y: (x, z) => { const d = Math.hypot(x, z); return d < 45 ? 0 : Math.min(26, (d - 45) * 3.4); },
    renk(c, x, z, y, e, r) { c.set(y > .5 ? y > 14 ? '#1e2638' : '#2e3a52' : '#6a7a94'); c.offsetHSL(0, 0, (r - .5) * .03); },
    sky: ['labsky26', { top: '#0c1424', bot: '#24405a', fog: '#1e3248', sun: '#e8f6ff', si: 1.7, amb: '#d0ecff', gr: '#5a7088', ai: 2.5, el: 1.1, az: .3, night: .2, fn: 50, ff: 150 }],
    kapi: { x: -107, z: -75, r: 3.4, a: 0, on: 3.8, sabit: 1, yer: 'lab26k', en: 'The hidden hatch', yazi: 'Laboratuvara in', yaz: 4.6, donus: ['Fresh air!', 'Temiz hava! Yeniden kasabadasın'], kapali: ['It is only grass', 'Burada yalnız çimen var gibi. Önce Volt ile konuş'], nerede: 'Hastanenin arkasındaki kayalıkta, gizli kapaktan ya da haritadan git.', post: [] },
    yerler: { lkap26: ['The way up', 0, -39, PI], masa26: ['The glass table', -18, -12, PI / 2], kutu26: ['The open box', 18, -12, -PI / 2], sunucu26: ['The server room', -20, 14, PI / 2], cekirdek26: ['Nine', 0, 17, PI] },
    harita: { lkap26: [0, -6], masa26: [-14, 0], kutu26: [14, 0], sunucu26: [-16, 4], cekirdek26: [0, 12] },
    env: [['robot', 0, 30], ['computer', -30, 18]],
  } },
  nerede: { lab26k: 'hastanenin arkasındaki kayalıkta', masa26: 'laboratuvardaki cam masada', kutu26: 'laboratuvardaki açık kutunun yanında', sunucu26: 'laboratuvarın sunucu odasında', cekirdek26: 'Dokuz\'un önünde' },
  ik: { dron26: '<path d="M8 12h8v4H8zM9 12 5 8M15 12l4-4M9 16l-3 3M15 16l3 3M2.500 8h5M16.500 8h5"/>', dronin26: '<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>', pence26: '<path d="M12 3v7M8 10h8l3 5-3 5-2-2 1.500-3-2.500-2h-2l-2.500 2L10 18l-2 2-3-5z"/>', tup26: '<path d="M9 3h6M10 3v6l-5 10a1.500 1.500 0 0 0 1.500 2h11a1.500 1.500 0 0 0 1.500-2l-5-10V3M8 15h8"/>' },
  sarki: [['lab', 'Uyanan Makine', 'Yumuşak elektronik sesler, merak ve biraz gerilim']], sarkiYer: { lab26g: 'lab' },
  sand: [[1166, 14408], [1232, 14422]],
  rozet: [['lab26', 'Dokuz\'un dostu', '26. bölümü tamamla', K => K.gorev.uyanis26], ['cip26', 'Pilot', 'Beep ile gökteki 12 parlak çipi topla', K => Object.keys(K.cip26 || {}).length >= 12], ['hazine22', 'Laboratuvar hazinesi', '76 sandık bul', K => Object.keys(K.sandik).length >= 76]],
  toyun: [['pence26', 'pence26', 'Uçan pençe', 'Pençeyi doğru resmin üstüne getir ve indir', 'malzeme26'], ['tup26', 'tup26', 'Renkli tüpler', 'Doğru resimli tüpü kazana dök', 'deney26']],
  yeni3: { pence26: ['kutu26', 'beep'], tup26: ['masa26', 'volt'] },
  kisi: [
    ['volt', 'masa26', 'tup26', 'I have mixed all your words by mistake. Sorry!', 'Bütün kelimelerini yanlışlıkla karıştırdım. Özür dilerim!', 'Pour only the right one, please. The others explode.', 'Yalnız doğru olanı dök lütfen. Diğerleri patlıyor.', 'No explosion! I am almost disappointed.', 'Patlama yok! Neredeyse hayal kırıklığına uğradım.'],
    ['beep', 'kutu26', 'pence26', 'Beep! I enjoy carrying things. Let\'s carry words!', 'Bip! Bir şeyler taşımaktan hoşlanırım. Hadi kelime taşıyalım!', 'Stop me over the right picture!', 'Beni doğru resmin üstünde durdur!', 'We are a good team. Beep!', 'İyi bir takımız. Bip!'],
    ['kont25', 'saray25', 'oy25', 'They let me count votes on Thursdays, too.', 'Artık perşembeleri de oy saymama izin veriyorlar.', 'Put each vote in the box which has the right picture!', 'Her oyu doğru resimli sandığa at!', 'Every one of them is honest. How boring.', 'Hepsi dürüst. Ne sıkıcı.'],
    ['ruby', 'mahkeme25k', 'canli25', 'The evening news starts soon, and I have no pictures!', 'Akşam haberleri birazdan başlıyor ve hiç görüntüm yok!', 'Turn the camera to the thing that I say!', 'Kamerayı söylediğim şeye çevir!', 'You should work in television.', 'Televizyonda çalışmalısın.'],
  ],
  sapka: [['gozluk26', 'Laboratuvar gözlüğü', 360], ['anten26', 'Anten şapka', 380]], arac: [['*kapsul26', 'Uçan kapsül', 1900]],
  wear: {
    gozluk26: b => { b.add(G.tor(.1), 0, -.02, 0, .235, .235, .3, '#3a4458', 0, PI / 2); for (const s of [-1, 1]) b.add(G.cyl(18, 1), s * .095, .0, .2, .09, .07, .09, '#c8ccd8', 0, PI / 2).add(G.cyl(18, 1), s * .095, .0, .238, .072, .02, .072, '#6affc8', 0, PI / 2); },
    anten26: b => { b.add(G.sph(18, 10), 0, .03, 0, .25, .17, .26, '#5ac8e8').cyl(0, 0, 0, .265, .04, '#3a8ab0', 22).cyl(0, .18, 0, .014, .2, '#c8ccd8', 6).sph(0, .4, 0, .05, .05, .05, '#ff6a4a', 9, 7); for (const s of [-1, 1]) b.add(G.cyl(6, 1), s * .1, .2, 0, .01, .16, .01, '#c8ccd8', 0, 0, -s * .5).sph(s * .145, .29, 0, .035, .035, .035, '#ffcf2e', 8, 6); },
  },
  giysi: [['g_onluk26', 'ceket', 'lab coat', 'laboratuvar önlüğü', 420, { c: '#ffffff', yaka: '#6affc8' }], ['g_devre26', 'ust', 'circuit shirt', 'devre desenli tişört', 200, { c: '#1f8a7a' }], ['g_robot26', 'ayak', 'robot boots', 'robot bot', 190, { c: '#8a94a8' }]],
  esyaYap: {
    lavlamba26: b => { b.cyl(0, 0, 0, .24, .3, '#c8ccd8', 20, .7).cyl(0, .3, 0, .17, .8, '#6affc8', 20, .8).add(G.cone(18), 0, 1.24, 0, .15, .28, .15, '#c8ccd8'); for (let i = 0; i < 6; i++) b.sph(Math.sin(i * 2.3) * .06, .42 + i * .11, Math.cos(i * 2.3) * .06 + .08, .05 + (i % 3) * .015, .06, .05, i % 2 ? '#ff5aa8' : '#ff8ac8', 9, 7); },
    robotsup26: b => { b.cyl(0, .06, 0, .36, .2, '#e8ecf4', 26).cyl(0, .24, 0, .3, .06, '#3a4458', 24).sph(0, .3, 0, .1, .06, .1, '#6affc8', 12, 8); for (const s of [-1, 1]) b.sph(s * .12, .17, .33, .05, .05, .03, '#22262e', 8, 6).add(G.cyl(12, 1), s * .28, .05, .1, .07, .06, .07, '#3a4458', 0, 0, PI / 2); for (let i = 0; i < 5; i++) b.box((i - 2) * .1, .02, .37, .05, .1, .05, '#ffcf2e'); },
  },
  esya: [['lavlamba26', '*lavlamba26', 'lava lamp', 'lav lambası', 290, 9.4, 9.8, 0, 1, 0, .3, .3], ['robotsup26', '*robotsup26', 'robot cleaner', 'robot süpürge', 360, -3.2, 6.4, 0, 1, 0, .4, .4]],
  kadro: {
    volt: { m: 'suit-woman', s: .98, skin: '#e9b78f', hair: '#f4f4f8', brow: '#d8d8e0', c: { Black: '#ffffff', White: '#6affc8', Hair_Blond: '#f4f4f8', Hair_Brown: '#e4e4ec', 'Feet/Black': '#3a4458' }, w: ['gozluk26'], ad: 'Doctor Volt' },
    beep: { hayvan: 'beep26', s: 1, boy: 1.75, ad: 'Beep', w: [] },
    nine: { hayvan: 'dokuz26', s: 1.1, boy: 2.5, ad: 'Nine', w: [] },
  },
  ani: [],
  sahne(y, K1) { if (K1.deney26) y('volt', 'masa26', 2, 0); if (K1.beep26) y('beep', 'kutu26', 2, 0); if (K1.uyanis26) y('nine', 'cekirdek26', 2.6, 0); },
};
