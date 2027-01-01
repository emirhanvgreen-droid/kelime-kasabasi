// 52. bölümün bilgileri: Son Baraj, eşyalar, rozetler ve tekrar oyunları
import { G } from './temel.js';

const PI = Math.PI;
export default {
  n: 52,
  bolge: { baraj52g: {
    n: 52, ad: 'Son Baraj', E: 46, R: 120, mini: '#7ab06a', duvar: '#ffffff', acik: 'tepe52', cikYazi: 'Kasabaya dön', hosgeldin: ['The Last Dam', 'Dev duvarın arkasında koca bir göl bekliyor'], cikis: [0, 40], gel: [0, 33, PI],
    y: (x, z) => { const d = Math.hypot(x, z), a = Math.atan2(x, -z); return d < 47 ? 0 : Math.min(40, (d - 47) * (Math.abs(a) < .62 ? .02 : .95)) + Math.sin(a * 13) * Math.min(3, (d - 47) * .2); },
    renk(c, x, z, y, e, r) { if (Math.hypot(x, z) < 47) c.set('#7ab06a'); else c.set(y > 14 ? '#9a9aa4' : y > 5 ? '#8a9a78' : '#6a9a5c'); c.offsetHSL(0, 0, (r - .5) * .05); },
    sky: ['brsky52', { top: '#5a7ab0', bot: '#d8e4f0', fog: '#c0d0e0', sun: '#fff4e0', si: 2, amb: '#f0f6ff', gr: '#90a898', ai: 1.9, el: .8, az: .5, night: 0, fn: 55, ff: 210 }],
    kapi: { x: -110, z: 99, r: 3.4, a: PI, on: 3.8, sabit: 1, yer: 'tepe52y', en: 'The round tunnel', yazi: 'Tünele gir', yaz: 6, donus: ['The water is quiet', 'Kasabadasın. Ayakkabıların ıslak'], kapali: ['The tunnel is full of water', 'Tünel suyla dolu. Önce Marisol Vega ile konuş'], nerede: 'Kasabanın kıyısındaki yuvarlak tünelden ya da haritadan git.', post: [[-2.6, .2, .8, 5], [2.6, .2, .8, 5]] },
    yerler: { tepe52y: ['The top of the dam', 0, 37, 0], koy52y: ['The village below', 16, 17, PI / 2], ic52y: ['Inside the dam', -19, 15, -PI / 2], orman52y: ['The rising river', 24, -8, PI / 2], oda52y: ['The control room', -24, -9, -PI / 2], kapak52y: ['The last gate', 0, -19, PI] },
    harita: { tepe52y: [0, 6], koy52y: [6, 3], ic52y: [-6, 3], orman52y: [6, -2], oda52y: [-6, -2], kapak52y: [0, -5] },
    env: [['wind', 0, 1.6], ['dam', 0, .8]],
  } },
  nerede: { tepe52y: 'barajın tepesinde', koy52y: 'aşağıdaki köyde', ic52y: 'barajın içine giren kapıda', orman52y: 'taşan nehrin kıyısında', oda52y: 'kontrol odasının önünde', kapak52y: 'son kapağın önünde' },
  ik: { jt52: '<path d="M3 9h6v6H3z"/><path d="M9 12h3"/><path d="M13 12c3-5 6-5 9-4M13 12c4 0 6 0 9 0M13 12c3 5 6 5 9 4"/>', al52: '<path d="M7 3h10v6H7z"/><path d="M9 11c-1 4-2 6-4 9M12 11v10M15 11c1 4 2 6 4 9"/>' },
  sarki: [['baraj', 'Duvar Dayanıyor', 'Kararlı, güçlü, umutlu davullar']], sarkiYer: { baraj52g: 'baraj' },
  sand: [[1186, 30016], [1216, 29986]],
  rozet: [['kapak52', 'Vega ve Brook', '52. bölümü tamamla, barajı kurtar', K => K.gorev.kapak52], ['jet52', 'Su ustası', 'Su jetiyle 12 ateşi söndür', K => Object.keys(K.jet52 || {}).length >= 12]],
  toyun: [['it52', 'jt52', 'Topu it', 'Topu suyla doğru resme it', 'tepe52'], ['yuksel52', 'al52', 'Suyla yüksel', 'Suyla yüksel, doğru resme kon', 'koy52']],
  yeni3: { it52: ['tepe52y', 'vega52'], yuksel52: ['koy52y', 'brook52'] },
  kisi: [
    ['vega52', 'tepe52y', 'it52', 'I slept for eleven hours. The dam was still here. I checked twice, in my pyjamas.', 'On bir saat uyudum. Baraj hâlâ buradaydı. Pijamayla iki kez kontrol ettim.', 'Push the ball onto the right picture with water!', 'Topu suyla doğru resmin üstüne it!', 'Good work! I am not shouting!', 'İyi iş! Bağırmıyorum!'],
    ['brook52', 'koy52y', 'yuksel52', 'The egg opened. Concrete is yellow, and very loud. Marisol says he is an engineer.', 'Yumurta çatladı. Beton sarı ve çok gürültücü. Marisol mühendis olacak diyor.', 'Fly up with your jet, and land on the right picture!', 'Jetinle yüksel ve doğru resmin üstüne kon!', 'The ducks are impressed.', 'Ördekler etkilendi.'],
    ['pegs51', 'koy51y', 'kurba51', 'I saw rain yesterday. Real rain! I got swollen knees. It was wonderful.', 'Dün yağmur gördüm. Gerçek yağmur! Dizlerim şişti. Harikaydı.', 'Be the frog, and jump to the right picture!', 'Kurbağa ol ve doğru resme zıpla!', 'Above average frog!', 'Ortalamanın üstünde bir kurbağa!'],
    ['alder51', 'sahne51y', 'karga51', 'I have written a second play. It is about a king who goes swimming. I have never seen the sea.', 'İkinci bir oyun yazdım. Yüzmeye giden bir kral hakkında. Denizi hiç görmedim.', 'Be the crow, and fly to the right picture!', 'Karga ol ve doğru resme uç!', 'How refreshing!', 'Ne kadar ferahlatıcı!'],
  ],
  sapka: [['baret52', 'Mühendis bareti', 560], ['ordek52', 'Ördek şapka', 600]], arac: [['*kamyon52', 'Su kamyonu', 4400]],
  wear: {
    baret52: b => { b.sph(0, .04, 0, .38, .34, .4, '#ffcf2e', 20, 13).cyl(0, .02, .06, .46, .04, '#ffcf2e', 24).box(0, .26, 0, .1, .12, .7, '#f4b01e', 0, 0); b.sph(0, .22, .34, .1, .1, .06, '#ffffff', 10, 7).sph(0, .22, .39, .06, .06, .03, '#8ad8ff', 8, 6); },
    ordek52: b => { b.cyl(0, .02, 0, .34, .1, '#4ab0f0', 20).sph(0, .26, -.04, .26, .2, .32, '#ffd94a', 15, 11).sph(0, .5, .16, .17, .17, .17, '#ffd94a', 13, 10).sph(0, .47, .34, .09, .03, .1, '#ff8a2e', 9, 6); for (const s of [-1, 1]) b.sph(s * .08, .55, .29, .025, .035, .02, '#22161c', 6, 5).sph(s * .25, .28, -.06, .07, .12, .2, '#f4c02e', 9, 6); },
  },
  giysi: [['g_yelek52', 'ceket', 'safety vest', 'güvenlik yeleği', 520, { c: '#ff8a1e', yaka: '#f4f46a' }], ['g_dalga52', 'ust', 'wave shirt', 'dalgalı tişört', 260, { c: '#3a9ad8' }], ['g_lastik52', 'ayak', 'rubber boots', 'lastik çizme', 240, { c: '#3ac86a' }]],
  esyaYap: {
    havuz52: b => { b.cyl(0, 0, 0, .86, .4, '#c8ccd8', 26).cyl(0, .4, 0, .8, .03, '#4ab8f0', 26).cyl(0, .3, 0, .16, .6, '#c8ccd8', 14).cyl(0, .9, 0, .4, .1, '#c8ccd8', 20, .3); for (let i = 0; i < 7; i++) b.sph(Math.sin(i * .9) * .3, .86, Math.cos(i * .9) * .3, .04, .2, .04, '#8ad8ff', 6, 5); b.sph(.5, .5, .3, .13, .1, .17, '#ffd94a', 11, 8).sph(.54, .62, .42, .08, .08, .08, '#ffd94a', 9, 7).sph(.56, .61, .51, .04, .015, .05, '#ff8a2e', 6, 4); },
    maket52: b => { b.box(0, 0, 0, 1.5, .5, .9, '#8a5a34', 0, 0).box(0, .5, 0, 1.4, .05, .8, '#6aa85a', 0, 0); for (let i = 0; i < 7; i++) b.box(-.6 + i * .2, .55, -.05 - Math.cos((i - 3) * .4) * .16, .2, .42, .12, '#d0d4dc', (i - 3) * -.13, 0); b.box(0, .55, -.3, 1.36, .34, .26, '#4aa8e8', 0, 0); for (const [x, z] of [[-.4, .24], [.1, .28], [.46, .2]]) b.box(x, .55, z, .16, .14, .14, '#fff4e0', 0, 0).add(G.cone(4), x, .75, z, .13, .12, .12, '#c8583a', PI / 4, 0); },
  },
  esya: [['havuz52', '*havuz52', 'little fountain', 'küçük çeşme', 420, 60, 14, 0, 1, 0, .9, .9], ['maket52', '*maket52', 'dam model', 'baraj maketi', 390, 63, 14, 0, 1, 0, .8, .5]],
  kadro: {
    vega52: { m: 'worker-woman', s: .96, skin: '#c8906a', hair: '#2a1a1c', brow: '#2a1a1c', c: { Yellow: '#ff8a1e', Orange: '#f4f46a', Blue: '#3a4a6a', White: '#ffffff' }, w: ['baret52'], ad: 'Marisol Vega' },
    brook52: { m: 'farmer-man', s: 1, skin: '#eac8b0', hair: '#f0f0f4', brow: '#d8d8e0', c: {}, w: ['ordek52'], ad: 'Mr. Brook' },
    koylu52: { m: 'casual-man', s: 1, skin: '#d8a888', hair: '#6a4a3a', brow: '#5a3a2a', c: { White: '#e8d8b8', Blue: '#4a7a9a', Red: '#c86a4a', Black: '#3a4a5a' }, w: [], ad: 'A man from the village' },
    koylu52k: { m: 'woman-b', s: .97, skin: '#f0d0b8', hair: '#a8643a', brow: '#8a4a2a', c: { White: '#f4e8d0', Red: '#4a9a7a', Blue: '#3a6a5a', Yellow: '#ffcf5a' }, w: [], ad: 'A woman from the village' },
  },
  ani: [],
  sahne(y, K1) { y('koylu52', 'koy52y', -2.8, 0); if (K1.kapak52) { y('brook52', 'kapak52y', 2.6, 1); y('koylu52k', 'tepe52y', 2.8, 2); } },
};
