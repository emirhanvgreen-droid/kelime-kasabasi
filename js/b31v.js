// 31. bölümün bilgileri: Bulut Limanı, eşyalar, rozetler ve tekrar oyunları
import { TAU, G } from './temel.js';

const PI = Math.PI;
export default {
  n: 31,
  bolge: { gok31g: {
    n: 31, ad: 'Bulut Limanı', E: 46, R: 130, mini: '#c89a6a', duvar: '#5a4a6a', acik: 'tayfa31', cikYazi: 'Kasabaya in', hosgeldin: ['Port Cloud', 'Bulut Limanı. Aşağısı yalnızca bulut'], cikis: [0, -40], gel: [0, -33, 0],
    y: (x, z) => { const d = Math.hypot(x, z); return d < 46 ? 0 : -4 - Math.min(26, (d - 46) * 3); },
    renk(c, x, z, y, e, r) { c.set(y < -2 ? '#fbe8dc' : '#9a6a40'); c.offsetHSL(0, 0, (r - .5) * .03); },
    sky: ['goksky31', { top: '#3a5ac8', bot: '#ffc890', fog: '#f8c8a4', sun: '#ffe4b8', si: 2.3, amb: '#ffece0', gr: '#c8a08a', ai: 1.8, el: .55, az: 2, night: 0, fn: 70, ff: 250 }],
    kapi: { x: 118, z: 54, r: 3.6, a: -PI / 2, on: 3.8, sabit: 1, yer: 'iskele31', en: 'The flying boat', yazi: 'Gökyüzüne çık', yaz: 7.4, donus: ['Back on the ground', 'Kasabadasın. Yer hiç sallanmıyor'], kapali: ['Captain only', 'Bu tekne yalnızca tayfa için. Önce Kaptan Vera ile konuş'], nerede: 'Kasabanın doğusundaki uçan tekneden ya da haritadan git.', post: [[0, -1, 1.7, 3], [0, 1.4, 1.5, 3]] },
    yerler: { gkap31: ['The flying boat', 0, -37, PI], top31k: ['The cannon', 20, -18, PI / 2], gumruk31: ['The office', -21, -16, -PI / 2], ada31k: ['The rope bridge', -22, 12, -PI / 2], hazine31: ['The treasure room', 20, 12, PI / 2], kule31: ['The lookout tower', 0, 26, 0] },
    harita: { gkap31: [0, -6], top31k: [6, 0], gumruk31: [-6, 0], ada31k: [-6, 2], hazine31: [6, 2], kule31: [0, 6] },
    env: [['wind', 0, 10]],
  } },
  nerede: { iskele31: 'kasabanın doğusundaki uçan teknenin yanında', top31k: 'Bulut Limanı\'nda, büyük topun başında', gumruk31: 'liman ofisinin önünde', ada31k: 'halat köprünün başında', hazine31: 'hazine odasının kapısında', kule31: 'gözcü kulesinin altında' },
  ik: { top31: '<path d="M4 15l11-8 4 5-11 7z"/><circle cx="8" cy="18" r="3"/><path d="M18 5l3-2M20 8h2"/>', ates31: '<path d="M12 3l2 6 6-2-3 5 5 3-6 1 1 6-5-4-5 4 1-6-6-1 5-3-3-5 6 2z"/>', bicak31: '<path d="M5 19l9-13 3 2-8 12zM5 19l-1 2 3-1M15 5l2-2 3 2-2 3"/>', papagan31: '<path d="M8 20c-2-8 0-15 6-16 4 0 5 3 5 5l-4 1c0 5-2 8-7 10zM14 7h.1M10 20l-3 1"/>' },
  sarki: [['korsan', 'Gök Korsanları', 'Hızlı, neşeli bir denizci dansı']], sarkiYer: { gok31g: 'korsan' },
  sand: [[1186, 17414], [1214, 17386]],
  rozet: [['ruzgar31', 'Rüzgarın dostu', '31. bölümü tamamla', K => K.gorev.ruzgar31], ['sandik31', 'Uçan denizci', 'Topla uçarak denizdeki 12 sandığa ulaş', K => Object.keys(K.sandik31 || {}).length >= 12]],
  toyun: [['gulle31', 'top31', 'Top atışı', 'Doğru resimli gemiye nişan al ve ateş et', 'topa31'], ['bicak31', 'papagan31', 'Konuşan papağan', 'Papağanı doğru resme uçur', 'tayfa31']],
  yeni3: { gulle31: ['top31k', 'pip'], bicak31: ['hazine31', 'kapvera'] },
  kisi: [
    ['pip', 'top31k', 'gulle31', 'I look after the cannon, but I never hit anything.', 'Topa ben bakıyorum ama hiçbir şeyi vuramıyorum.', 'Look for the ship with the right picture, and fire!', 'Doğru resimli gemiyi ara ve ateş et!', 'Amazing! I am so excited that I can\'t stand still.', 'Harika! O kadar heyecanlıyım ki yerimde duramıyorum.'],
    ['kapvera', 'hazine31', 'bicak31', 'My parrot is bored. When he is bored, he talks. Help me!', 'Papağanım sıkılıyor. Sıkılınca konuşuyor. Yardım et!', 'Send him to the right picture.', 'Onu doğru resme gönder.', 'Silence at last. What a beautiful sound.', 'Sonunda sessizlik. Ne güzel bir ses.'],
    ['profsaba', 'cadir30', 'kaz30', 'The wind has covered my pictures again.', 'Rüzgar yine resimlerimin üstünü örttü.', 'Clean the sand yourself, and find the right one.', 'Kumu kendin temizle ve doğru olanı bul.', 'Excellent work! My camel is proud of you.', 'Mükemmel iş! Devem seninle gurur duyuyor.'],
    ['tamo', 'kuyu30', 'vazo30', 'I painted these vases myself. Do you like them?', 'Bu vazoları kendim boyadım. Beğendin mi?', 'Take the vase with the right picture, but be fast!', 'Doğru resimli vazoyu al ama hızlı ol!', 'You can keep it for three thousand years!', 'Onu üç bin yıl saklayabilirsin!'],
  ],
  sapka: [['korsan31', 'Kaptan şapkası', 390], ['papagan31', 'Papağanlı bandana', 480]], arac: [['*gemi31', 'Tekerlekli korsan gemisi', 2150]],
  wear: {
    korsan31: b => { b.cyl(0, .04, 0, .22, .16, '#22222e', 22, .9).sph(0, .19, 0, .2, .07, .2, '#22222e', 16, 8); for (const s of [-1, 1]) b.add(G.sph(18, 9), 0, .14, s * .2, .37, .16, .07, '#2a2a38', 0, s * .3).sph(s * .3, .12, 0, .1, .07, .18, '#2a2a38', 10, 7); b.add(G.tor(.05, PI), 0, .06, .26, .33, .2, .3, '#ffcf5a').sph(0, .16, .275, .055, .055, .03, '#ffffff', 10, 8).box(0, .06, .28, .16, .025, .02, '#ffffff', 0, 0, .5).box(0, .06, .28, .16, .025, .02, '#ffffff', 0, 0, -.5).add(G.sph(9, 6), .26, .3, -.06, .05, .2, .09, '#e2352c', 0, 0, -.5); },
    papagan31: b => { b.sph(0, .08, -.01, .245, .17, .25, '#c8303a', 18, 12); for (let i = 0; i < 9; i++) b.sph(Math.sin(i * .7) * .2, .12 + (i % 2) * .06, Math.cos(i * .7) * .2, .025, .025, .02, '#ffffff', 6, 5); b.sph(.26, .02, -.1, .06, .05, .06, '#a82030', 8, 6); b.sph(.04, .36, 0, .1, .15, .11, '#2faa55', 13, 10).sph(.04, .5, .05, .085, .08, .08, '#e2352c', 12, 9).add(G.cone(6), .04, .48, .15, .035, .09, .035, '#ffcf2e', 0, PI / 2 + .4).add(G.sph(8, 6), .04, .26, -.14, .04, .17, .03, '#2f6fe0', 0, -.5); for (const s of [-1, 1]) b.add(G.sph(9, 6), .04 + s * .1, .36, -.02, .03, .13, .08, '#ffcf2e', 0, 0, s * .15).sph(.04 + s * .05, .53, .11, .02, .02, .014, '#16161e', 6, 5); },
  },
  giysi: [['g_kaptan31', 'ceket', 'captain\'s coat', 'kaptan paltosu', 520, { c: '#8a1f2e', yaka: '#ffcf5a' }], ['g_cizgi31', 'ust', 'sailor shirt', 'denizci tişörtü', 200, { c: '#3a6ac8' }], ['g_cizme31', 'ayak', 'pirate boots', 'korsan çizmesi', 210, { c: '#4a2f1f' }]],
  esyaYap: {
    dumen31: b => { b.cyl(0, 0, 0, .34, .08, '#6a4428', 20).cyl(0, .08, 0, .1, .8, '#8a5a34', 12).box(0, .8, 0, .2, .2, .24, '#6a4428').add(G.tor(.08), 0, .95, .16, .42, .42, .42, '#a8703a'); for (let i = 0; i < 8; i++) { const a = i * .785; b.box(Math.sin(a) * .3, .95 + Math.cos(a) * .3 - .3, .16, .045, .6, .045, '#8a5a34', 0, 0, -a); } b.sph(0, .95, .18, .1, .1, .06, '#ffcf5a', 12, 9); },
    topev31: b => { b.box(0, .12, 0, .6, .24, 1.1, '#8a5a34').add(G.cyl(20, 1.15), 0, .56, .12, .22, 1.3, .22, '#2a2f3a', 0, PI / 2 - .2).add(G.tor(.2), 0, .69, .74, .25, .25, .25, '#3a4050', 0, -.2).sph(0, .42, -.54, .24, .24, .24, '#2a2f3a', 14, 10).sph(0, .4, -.8, .08, .08, .08, '#ffcf5a', 9, 7); for (const s of [-1, 1]) for (const k of [-1, 1]) b.add(G.cyl(18, 1), s * .36, .2, k * .36, .2, .1, .2, '#6a4428', 0, 0, PI / 2); for (let i = 0; i < 3; i++) b.sph(.66 + (i % 2) * .22, .11, -.3 + i * .2, .11, .11, .11, '#22262e', 10, 8); },
  },
  esya: [['dumen31', '*dumen31', 'ship\'s wheel', 'gemi dümeni', 360, 6, 12.4, PI, 1, 0, .4, .4], ['topev31', '*topev31', 'little cannon', 'küçük top', 540, 10.2, 3, 0, 1, 0, .5, .7]],
  kadro: {
    kapvera: { m: 'suit-woman', s: 1.05, skin: '#c98f62', hair: '#b82a3a', brow: '#8a1f2a', c: { Black: '#8a1f2e', White: '#fff4dc', Hair_Blond: '#b82a3a', Hair_Brown: '#8a1f2a', 'Feet/Black': '#3a2418' }, w: ['korsan31'], ad: 'Captain Vera' },
    pip: { m: 'casual-man', s: .84, skin: '#f0c39d', hair: '#e8a83a', brow: '#b87a20', c: { Red_Dark: '#3a6ac8', LightBlue: '#5a4a3a', LightBrown: '#ffffff', White: '#ffffff' }, w: ['papagan31'], ad: 'Pip' },
    rusk: { m: 'business-man', s: 1.12, skin: '#e8c8b0', hair: '#c8ccd4', brow: '#8a8e98', c: { Suit: '#1f2a4a', Black: '#141c34', Tie: '#ffcf5a', White: '#ffffff' }, w: ['biyik'], ad: 'Admiral Rusk' },
  },
  ani: [],
  sahne(y, K1) { if (K1.topa31) y('pip', 'top31k', 2.4, 0); if (K1.pay31) y('kapvera', 'hazine31', -2.4, 1); },
};
