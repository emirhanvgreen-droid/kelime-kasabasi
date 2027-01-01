// Sohbet: kasabadaki biri karşına oturur, konuşmayı o başlatır, sen sesli cevap verirsin
import * as T from './three.module.min.js';
import { Batch, G, matSolid, clamp, lerp, rng } from './temel.js';
import { kisiYap } from './insan.js';
import { KADRO } from './kadro.js';
import { face } from './resim.js';
import { EK } from './ekran.js';
import { S, soyle, hush, wake, muzikDuzey } from './ses.js';
import * as A from './ui.js';
import { yol, duzelt, niyet, benzer, duz } from './konusma.js';
import { gunNo } from './ekstra.js';
const { $, U, el, kat, ik, cumle, kapali, pitch } = A, esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const NOTR = [['I see.', 'Anlıyorum.'], ['Okay, I understand.', 'Tamam, anlıyorum.'], ['That is interesting.', 'Bu ilginç.'], ['Thank you for telling me.', 'Anlattığın için teşekkürler.'], ['I like your answer.', 'Cevabını sevdim.']];
const SELAM = [['Hi {ad}! Sit down, please.', 'Merhaba {ad}! Otur, lütfen.'], ['Hello {ad}! Nice to see you.', 'Merhaba {ad}! Seni görmek güzel.'], ['Hey {ad}! Do you have a few minutes? Good!', 'Selam {ad}! Birkaç dakikan var mı? Güzel!']];
const VEDA = [['It was lovely to talk to you. See you soon!', 'Seninle konuşmak çok güzeldi. Görüşürüz!'], ['Your English is getting better. See you later!', 'İngilizcen ilerliyor. Sonra görüşürüz!'], ['I really enjoyed our talk. Goodbye!', 'Sohbetimizden çok keyif aldım. Hoşça kal!']];
const kar = L => { L = [...L]; for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[L[i], L[j]] = [L[j], L[i]]; } return L; }, sec = L => L[Math.floor(Math.random() * L.length)], bek = ms => new Promise(r => setTimeout(r, ms));
// telefonun kendi konuşma tanıması: yalnız tarayıcıda doğrudan açılan oyunda çalışır
const TANI = (() => { try { return window.top === window ? window.SpeechRecognition || window.webkitSpeechRecognition : null; } catch (e) { return null; } })();

// ---------------------------------------------------------------- arka plan: bölüme göre değişen beş manzara
function manzara(tur, W, H) {
  const c = document.createElement('canvas'), o = Math.min(1, 1100 / Math.max(W, H)); c.width = Math.round(W * o); c.height = Math.round(H * o); const g = c.getContext('2d'), w = c.width, h = c.height, r = rng(tur * 7 + 3), u = Math.max(w, h) / 1000, R = [['#4aa6ec', '#cdeefb'], ['#5a4a9c', '#ffb070'], ['#0d1638', '#3a3f86'], ['#7cc4f2', '#fbe3cf'], ['#e9c79a', '#f6e2bf']][tur], uf = h * (w > h ? .6 : .36), q = g.createLinearGradient(0, 0, 0, uf * 1.25); q.addColorStop(0, R[0]); q.addColorStop(1, R[1]); g.fillStyle = q; g.fillRect(0, 0, w, h);
  const daire = (x, y, a, f) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, a, 0, 7); g.fill(); }, tepe = (y, a, n, f, s = 0) => { g.fillStyle = f; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 6) g.lineTo(x, y - Math.sin(x / w * n + s) * a - Math.sin(x / w * n * 2.3 + s * 2) * a * .35); g.lineTo(w, h); g.fill(); }, bulut = (x, y, a) => { for (let i = 0; i < 5; i++) daire(x + (i - 2) * a * .7, y - (i % 2) * a * .3, a * (i === 2 ? .8 : .55), 'rgba(255,255,255,.85)'); };
  if (tur === 0) { for (let i = 0; i < 5; i++) bulut(w * (.08 + i * .22), uf * (.2 + r() * .35), 34 * u); tepe(uf, 44 * u, 7, '#9ad08a'); tepe(uf + 46 * u, 36 * u, 9, '#74b866', 2); for (let i = 0; i < 16; i++) { const x = w * i / 15 + (r() - .5) * 30 * u, y = uf + (36 + r() * 40) * u, a = (20 + r() * 16) * u; g.fillStyle = '#7a5434'; g.fillRect(x - 3 * u, y, 6 * u, 34 * u); daire(x, y - a * .3, a, '#4f9a4a'); daire(x - a * .3, y - a * .6, a * .6, '#63b05a'); } tepe(uf + 110 * u, 14 * u, 5, '#5aa552', 1); }
  if (tur === 1) { daire(w * .68, uf * .86, 70 * u, '#fff0c0'); g.fillStyle = '#3f6ea8'; g.fillRect(0, uf, w, h); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,${200 + r() * 40 | 0},150,${.18 + r() * .3})`; const y = uf + r() * 150 * u, b = (30 + r() * 90) * u; g.fillRect(w * (.68 + (r() - .5) * .5) - b / 2, y, b, 3 * u); } for (const [x, s] of [[.2, 1], [.42, .6]]) { g.fillStyle = '#fff6e6'; g.beginPath(); g.moveTo(w * x, uf - 70 * u * s); g.lineTo(w * x + 46 * u * s, uf + 2 * u); g.lineTo(w * x, uf + 2 * u); g.fill(); g.fillStyle = '#a8503a'; g.fillRect(w * x - 26 * u * s, uf + 4 * u, 78 * u * s, 12 * u * s); } tepe(uf + 150 * u, 12 * u, 5, '#e8c68c'); }
  if (tur === 2) { for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${.3 + r() * .7})`; g.fillRect(r() * w, r() * uf * .8, 2 * u + 1, 2 * u + 1); } daire(w * .2, uf * .26, 40 * u, '#fdf6d8'); daire(w * .2 + 15 * u, uf * .26 - 8 * u, 34 * u, '#1a2450'); for (let k = 0; k < 2; k++) for (let x = -20 * u; x < w;) { const b = (50 + r() * 50) * u, y = (90 + r() * 150) * u * (k ? .8 : 1.2), t = uf + (k ? 60 : 20) * u - y; g.fillStyle = k ? '#1b2350' : '#2a3270'; g.fillRect(x, t, b, h); for (let yy = t + 12 * u; yy < uf + 60 * u; yy += 19 * u) for (let xx = x + 8 * u; xx < x + b - 12 * u; xx += 16 * u) if (r() > .45) { g.fillStyle = ['#ffd97a', '#ffc35a', '#9fd8ff'][r() * 3 | 0]; g.fillRect(xx, yy, 8 * u, 10 * u); } x += b + 5 * u; } }
  if (tur === 3) { for (let i = 0; i < 4; i++) bulut(w * (.1 + i * .28), uf * (.2 + r() * .2), 30 * u); for (const [x, b, a, f] of [[.2, .34, 210, '#8fa6c8'], [.72, .4, 250, '#7f98be'], [.46, .36, 180, '#a4b8d6']]) { g.fillStyle = f; g.beginPath(); g.moveTo(w * x - w * b / 1.4, uf + 30 * u); g.lineTo(w * x, uf - a * u); g.lineTo(w * x + w * b / 1.4, uf + 30 * u); g.fill(); const k = .34; g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(w * x, uf - a * u); g.lineTo(w * x + w * b / 1.4 * k, uf - a * u + (a + 30) * k * u); g.lineTo(w * x + w * b * .08, uf - a * u + (a + 30) * k * .72 * u); g.lineTo(w * x, uf - a * u + (a + 30) * k * 1.1 * u); g.lineTo(w * x - w * b * .09, uf - a * u + (a + 30) * k * .74 * u); g.lineTo(w * x - w * b / 1.4 * k, uf - a * u + (a + 30) * k * u); g.fill(); } tepe(uf + 20 * u, 14 * u, 6, '#f4f8ff'); for (let i = 0; i < 14; i++) { const x = w * i / 13 + (r() - .5) * 30 * u, y = uf + (26 + r() * 50) * u, a = (22 + r() * 18) * u; for (let k = 0; k < 3; k++) { g.fillStyle = ['#2f6a52', '#3a7a5e', '#478a6c'][k]; g.beginPath(); g.moveTo(x - a * (1 - k * .25), y - k * a * .7); g.lineTo(x, y - a * 1.2 - k * a * .7); g.lineTo(x + a * (1 - k * .25), y - k * a * .7); g.fill(); } } tepe(uf + 110 * u, 10 * u, 4, '#ffffff', 1); }
  if (tur === 4) { g.fillStyle = 'rgba(160,100,50,.16)'; for (let y = 0; y < h; y += 26 * u) { g.fillRect(0, y, w, 2 * u); for (let x = (y / (26 * u) % 2 | 0) * 30 * u; x < w; x += 60 * u) g.fillRect(x, y, 2 * u, 26 * u); } for (const x of w > h ? [.16, .84] : [.16, .84]) { const a = 190 * u * (w > h ? 1 : .62), b = a * 1.3, X = w * x - a / 2, Y = uf * .2; g.fillStyle = '#7a4a2a'; g.fillRect(X - 9 * u, Y - 9 * u, a + 18 * u, b + 18 * u); const z = g.createLinearGradient(0, Y, 0, Y + b); z.addColorStop(0, '#6ab8ee'); z.addColorStop(1, '#ddf2e0'); g.fillStyle = z; g.fillRect(X, Y, a, b); g.save(); g.beginPath(); g.rect(X, Y, a, b); g.clip(); daire(X + a * .3, Y + b, a * .36, '#6ab05e'); daire(X + a * .8, Y + b * 1.02, a * .44, '#589e50'); g.restore(); g.fillStyle = '#7a4a2a'; g.fillRect(X + a / 2 - 4 * u, Y, 8 * u, b); g.fillRect(X, Y + b * .45, a, 8 * u); } g.fillStyle = '#6a4024'; g.fillRect(0, uf + 60 * u, w, 10 * u); g.fillStyle = '#a8703e'; g.fillRect(0, uf + 70 * u, w, h); for (let x = 0; x < w; x += 70 * u) { g.fillStyle = 'rgba(70,36,14,.35)'; g.fillRect(x, uf + 70 * u, 3 * u, h); } }
  // ışık dizisi
  g.strokeStyle = tur === 2 ? 'rgba(255,255,255,.3)' : 'rgba(60,40,30,.45)'; g.lineWidth = 2.5 * u; const y0 = h * .03; g.beginPath(); for (let i = 0; i <= 40; i++) { const x = w * i / 40, y = y0 + Math.abs(Math.sin(i / 40 * Math.PI * 3)) * 34 * u; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); for (let i = 1; i < 24; i++) { const x = w * i / 24, y = y0 + Math.abs(Math.sin(i / 24 * Math.PI * 3)) * 34 * u + 8 * u; daire(x, y, 15 * u, 'rgba(255,214,120,.28)'); daire(x, y, 6.5 * u, '#fff0b8'); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = T.LinearFilter; return t;
}

let dmn = null; const duman = () => { if (dmn) return dmn; const c = document.createElement('canvas'); c.width = 32; c.height = 64; const g = c.getContext('2d'); for (const [x, y, r] of [[14, 46, 11], [18, 32, 10], [14, 18, 8]]) { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 32, 64); } return dmn = new T.CanvasTexture(c); };

export class Sohbet {
  constructor(O) { this.O = O; this.acik = false; this.t = 0; this.Q = null; }
  get kayit() { const K = this.O.K.sohbet ||= {}; K.g ||= {}; K.tk ||= {}; K.b ||= {}; return K; }
  async yukle() { if (!this.Q) this.Q = await fetch('veri/sohbet.json').then(r => r.json()); return this.Q; }
  // bitirilen bölümler (ilk bölüm her zaman açık)
  bitenler() { const O = this.O, a = O.K.acik || 1, bu = O.bolum === a && O.D.gorev.every(g => O.K.gorev[g.id]), n = Math.max(1, bu ? a : a - 1); return Array.from({ length: n }, (_, i) => i + 1); }
  soru(k) { const [n, i] = k.split('.'), b = this.Q[n], s = b?.s[i]; return s && { k, n: +n, kim: b.kim, ...s }; }

  // ---------------------------------------------------------------- hangi sorular gelecek
  bolumSoru(n) { return this.Q[n].s.map((_, i) => this.soru(n + '.' + i)); }
  // en uzun süredir sorulmayan önce; zorlandığın soru daha erken döner; son bölümden iki soru
  karisikSoru(say = 8) {
    const B = this.bitenler(), G1 = this.kayit.g, son = B[B.length - 1], g = gunNo(), L = B.flatMap(n => this.Q[n].s.map((_, i) => n + '.' + i)), p = k => { const q = G1[k]; return (q ? (g - q[0]) * (q[2] ? 2.5 : 1) - q[1] * .5 : 400) + Math.random() * (q ? 1 : 40); }, sira = L.map(k => [p(k), k]).sort((a, b) => b[0] - a[0]).map(q => q[1]), al = []; const ekle = (k, s = 2) => { if (al.length < say && !al.includes(k) && al.filter(x => x.split('.')[0] === k.split('.')[0]).length < s) al.push(k); };
    if (B.length > 1) sira.filter(k => +k.split('.')[0] === son).slice(0, 2).forEach(k => ekle(k)); const z = sira.filter(k => G1[k]?.[2] && g > G1[k][0]).slice(0, 3); z.forEach(k => ekle(k)); sira.forEach(k => ekle(k)); if (al.length < say) sira.forEach(k => ekle(k, 9));
    // aynı kişinin soruları yan yana dursun
    return kar([...new Set(al.map(k => this.Q[k.split('.')[0]].kim))]).flatMap(kim => al.filter(k => this.Q[k.split('.')[0]].kim === kim)).map(k => this.soru(k));
  }
  tekrarSoru() { const t = this.kayit.tk, L = Object.keys(t).filter(k => this.soru(k)), n = L.length > 40 ? 10 : 6; return L.map(k => [t[k].g || 0, Math.random(), k]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, n).map(q => this.soru(q[2])); }

  // ---------------------------------------------------------------- sayfa
  async sayfa() {
    const e = A.sayfa('Sohbet'), ic = $('.ic', e), O = this.O; ic.innerHTML = '<p class="kucuk" style="font-size:17px">Yükleniyor...</p>'; try { await this.yukle(); } catch (x) { ic.innerHTML = '<p style="font-size:17px">Sorular açılamadı. İnternete bağlanıp yeniden dene.</p>'; return; }
    const B = this.bitenler(), son = B[B.length - 1], K = this.kayit, tk = Object.keys(K.tk).length, kim = n => KADRO[this.Q[n].kim]?.ad || '';
    ic.innerHTML = `<div class="sh3"><button data-t="bolum"><img src="${face(this.Q[son].kim)}" alt=""><b>${son}. bölümü konuş</b><span>${esc(kim(son))}: ${esc(this.Q[son].konu.replace(/\?$/, ''))}, 5-6 dakika</span></button><button data-t="karisik"><i>${ik('cevir')}</i><b>Karışık sohbet</b><span>Bitirdiğin ${B.length > 1 ? `${B.length} bölümden` : 'bölümden'} 8 soru</span></button><button data-t="tekrar"><i>${ik('tekrar')}</i><b>Tekrar konuş</b><span>${tk ? `Eklediğin ${tk} cümle var` : 'Henüz cümle eklemedin'}</span></button></div><h3 style="font-size:18px;margin:16px 2px 8px;font-weight:600">Başka bir bölümü konuş</h3>` + [...B].reverse().map(n => `<button class="sat" data-n="${n}"><img src="${face(this.Q[n].kim)}" alt="" loading="lazy"><div class="o"><b>${n}. ${esc(this.Q[n].konu)}</b><span>${esc(kim(n))}${K.b[n] ? `, ${K.b[n]} kez konuştun` : ''}</span></div></button>`).join('');
    ic.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { S.tap(); wake(); e.kapa(); this.basla('bolum', +b.dataset.n); });
    ic.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { S.tap(); wake(); const t = b.dataset.t; if (t === 'tekrar' && !tk) { A.ucan('Listen boş', '', 'Sohbetin sonunda + Tekrar dediğin cümleler burada toplanır'); return; } e.kapa(); this.basla(t, son); });
  }
  async teklif(n) { try { await this.yukle(); } catch (e) { return; } const q = this.Q[n]; if (!q) return; const p = el(`<div class="perde"><div class="kart tek" style="text-align:center"><img src="${face(q.kim)}" alt="" style="width:110px;height:110px;border-radius:30px;background:#bfe2f5;object-fit:cover"><h2 style="font-size:24px;font-weight:600;line-height:1.2;margin-top:10px">${esc(KADRO[q.kim]?.ad || '')} seninle konuşmak istiyor</h2><p style="font-size:16.5px;color:var(--ink2);margin-top:6px;line-height:1.4">Konu: ${esc(q.konu.replace(/\?$/, ''))}. 5-6 dakika sürer, menüdeki Sohbet'ten sonra da açabilirsin.</p><div class="alt"><button class="btn gri" data-y>Sonra</button><button class="btn gen yes" data-e>Konuşalım</button></div></div></div>`); this.O.dur(true); kat().append(p); const c = await new Promise(r => { $('[data-e]', p).onclick = () => r(1); $('[data-y]', p).onclick = () => r(0); }); S.tap(); p.remove(); this.O.dur(false); if (c) { wake(); await this.basla('bolum', n); } }

  // ---------------------------------------------------------------- sahne
  sahne(tur) {
    const s = this.sc = new T.Scene(), I = [['#eaf6ff', '#a8c890', 2.1, '#fff4dc', 2.5], ['#fff0ea', '#a89ac0', 2, '#ffe2c4', 2.4], ['#aab8ff', '#5a5a90', 1.7, '#ffe6b8', 2.3], ['#eef6ff', '#c8d4e6', 2.1, '#fff2e0', 2.4], ['#fff0dc', '#b08a5e', 2, '#ffeccc', 2.3]][tur]; s.add(new T.HemisphereLight(I[0], I[1], I[2])); const d = new T.DirectionalLight(I[3], I[4]); d.position.set(2.5, 4, 5); s.add(d); const d2 = new T.DirectionalLight(tur === 2 ? '#7a9aff' : '#ffffff', .7); d2.position.set(-4, 3, -3); s.add(d2);
    this.cam = new T.PerspectiveCamera(30, 1, .05, 60); this.tur = tur; this.masa = new T.Group(); s.add(this.masa); const b = new Batch(); b.cyl(0, -.06, 0, .8, .06, '#b87a44', 40).cyl(0, -.1, 0, .74, .05, '#8a5630', 40).cyl(0, -1.2, 0, .09, 1.14, '#5a3a24', 14);
    b.cyl(-.32, 0, .3, .1, .012, '#ffffff', 22).cyl(-.32, .01, .3, .062, .095, '#ff6b4a', 20, 1.16).cyl(-.32, .098, .3, .064, .008, '#5a2e18', 20).add(G.tor(.2), -.24, .06, .3, .034, .034, .034, '#ff6b4a'); b.cyl(.36, 0, .2, .1, .012, '#ffffff', 22).cyl(.36, .01, .2, .062, .095, '#138f86', 20, 1.16).cyl(.36, .098, .2, .064, .008, '#c8702a', 20).add(G.tor(.2), .28, .06, .2, .034, .034, .034, '#138f86');
    b.cyl(.52, 0, -.28, .055, .13, '#dff0f6', 16, .8); for (let i = 0; i < 5; i++) { const a = i * 1.26, x = .52 + Math.cos(a) * .07, z = -.28 + Math.sin(a) * .07; b.cyl(.52 + Math.cos(a) * .03, .1, -.28 + Math.sin(a) * .03, .007, .17, '#4f9a4a', 6); for (let k = 0; k < 5; k++) b.sph(x + Math.cos(k * 1.26) * .026, .29, z + Math.sin(k * 1.26) * .026, .021, .014, .021, ['#ff8fb5', '#ffd34d', '#ffffff', '#b48aff', '#ff7a5a'][i], 8, 6); b.sph(x, .297, z, .016, .014, .016, '#ffb020', 8, 6); }
    this.masa.add(new T.Mesh(b.geo(), matSolid)); this.buhar = [0, 1].map(i => { const m = new T.Mesh(new T.PlaneGeometry(.1, .2), new T.MeshBasicMaterial({ map: duman(), transparent: true, opacity: .2, depthWrite: false })); m.position.set(i ? .36 : -.32, .2, i ? .2 : .3); this.masa.add(m); return m; }); this.boyut();
  }
  kisi(kim) { if (this.kim === kim) return; if (this.ki) this.sc.remove(this.ki.g); this.kim = kim; const k = this.ki = kisiYap(KADRO[kim]); k.g.position.set(0, 0, 0); k.g.rotation.y = 0; k.play('Idle', 0); for (let i = 0; i < 4; i++) k.update(.05); k.yuz?.('gul'); this.sc.add(k.g); this.gel = 0; const h = this.ky = clamp((k.h || 1.8) * (k.look?.head > 1 ? 1.06 : 1), .5, 2.6); this.masa.scale.setScalar(clamp(h / 1.85, .45, 1.3)); this.masa.position.set(0, h * .5, h * .42); }
  // kişi, panelin örtmediği yerin ortasında durur
  boyut() { if (!this.acik && !this.sc || !this.cam) return; const w = EK.w, h = EK.h, yt = w > h; this.cam.aspect = w / h; this.cam.fov = yt ? 30 : this.kl ? 54 : 40; this.cam.setViewOffset(w, h, yt ? w * .24 : 0, yt ? 0 : h * (this.kl ? .345 : .27), w, h); this.cam.updateProjectionMatrix(); const k = w + 'x' + h; if (k !== this.bgk) { this.bgk = k; this.bg?.dispose(); this.bg = manzara(this.tur, w, h); this.sc.background = this.bg; } }
  kare(dt) {
    const k = this.ki; if (!this.acik || !k) return; this.t += dt; this.gel = Math.min(1, (this.gel || 0) + dt * 2.4); const e = 1 - Math.pow(1 - this.gel, 3), h = this.ky, yt = EK.w > EK.h; k.talk = lerp(k.talk || 0, this.ses ? 1 : 0, 1 - Math.exp(-dt * 8)); if (k.talk < .01) k.talk = 0; k.pose = this.dusun ? 'think' : null; k.g.position.set(0, (e - 1) * h * .5, 0); k.g.rotation.y = Math.sin(this.t * .5) * .05; k.update(dt); this.buhar.forEach((m, i) => { m.position.y = .17 + (this.t * .05 + i * .1) % .12; m.material.opacity = .5 * (1 - (m.position.y - .17) / .12); });
    const D = h * (yt ? 1.9 : 2.12); this.cam.position.set(Math.sin(this.t * .23) * .05 * h, h * .9 + Math.sin(this.t * .31) * .02, D); this.cam.lookAt(0, h * .77, 0); if ((this.md = (this.md || 0) - dt) < 0) { this.md = .4; muzikDuzey(this.dinle ? .08 : .4); } this.O.R.render(this.sc, this.cam);
  }

  // ---------------------------------------------------------------- sohbetin akışı
  async basla(mod, n) {
    if (this.acik) return; const O = this.O; await this.yukle(); let L = mod === 'bolum' ? this.bolumSoru(n) : mod === 'karisik' ? this.karisikSoru() : this.tekrarSoru(); if (!L.length) return; this.mod = mod; this.n = n; this.bit = 0; this.R = []; this.ses = 0; this.dusun = 0; this.kl = 0; this.kim = null; this.bgk = null;
    O.dur(true); O.adYaz = true; O.boyut(); O.etiketler(); this.acik = true; this.sahne((n + (mod === 'karisik' ? 2 : mod === 'tekrar' ? 4 : 0)) % 5); O.R.shadowMap.autoUpdate = false;
    const p = this.p = el(`<div id="sohb"><header><button class="yuv x" aria-label="Bitir">${ik('kapat')}</button><div class="ilr"><i></i></div><button class="yuv ys" aria-label="Yavaş söyle"><b>1x</b></button></header><div class="pan"><div class="akis"></div><div class="yrd gizli"></div><div class="cvp"></div></div></div>`); kat().append(p); this.akis = $('.akis', p); this.hizi = O.K.sohbetHiz || .86; const ys = $('.ys b', p), yz = () => { ys.textContent = this.hizi < .8 ? '0.7x' : this.hizi > .95 ? '1.2x' : '1x'; }; yz(); $('.ys', p).onclick = () => { S.tap(); this.hizi = this.hizi < .8 ? .86 : this.hizi > .95 ? .66 : 1.02; O.K.sohbetHiz = this.hizi; yz(); }; $('.x', p).onclick = () => { S.tap(); this.cikis?.(); };
    const cik = new Promise((_, no) => { this.cikis = () => no(Error('cik')); }); cik.catch(() => {}); this.cik = cik; let tam = false;
    try { await this.akisi(L); tam = true; } catch (e) { if (e?.message !== 'cik') { console.error(e); window.__hata = String(e.stack || e); } }
    hush(); this.tani?.abort?.(); this.ses = 0; if (this.R.length) { if (mod === 'bolum' && tam) this.kayit.b[n] = (this.kayit.b[n] || 0) + 1; O.kaydet(); $('.cvp', p).innerHTML = ''; await this.son(tam); }
    p.remove(); this.acik = false; this.sc.remove(this.ki?.g); this.bg?.dispose(); this.bg = null; this.sc = this.ki = null; O.R.shadowMap.autoUpdate = true; O.adYaz = false; O.boyut(); O.dur(false); O.kaydet(); muzikDuzey(1); const d = this.devam; this.devam = 0; if (d) return this.basla(mod, n);
  }
  bekle(f) { return Promise.race([this.cik, f]); }
  ilerle(i, n) { $('.ilr i', this.p).style.width = 100 * i / n + '%'; }
  async akisi(L) {
    let on = null; const top = L.length; for (let i = 0; i < top; i++) {
      const q = L[i]; this.ilerle(i, top); if (this.kim !== q.kim) { if (on) { await this.de([on]); on = null; await this.bekle(bek(350)); } this.kisi(q.kim); await this.bekle(bek(420)); } if (!i) on = this.mod === 'tekrar' ? ['Let\'s talk about these again.', 'Bunları bir daha konuşalım.'] : sec(SELAM);
      const r = { k: q.k, q, zor: 0, c: '', t: '' }; await this.de([on, [q.q, q.t]], q.w); on = await this.cevap(q, r); this.R.push(r); const g = this.kayit.g[q.k]; this.kayit.g[q.k] = [gunNo(), (g?.[1] || 0) + 1, r.zor ? 1 : 0]; if (this.kayit.tk[q.k]) this.kayit.tk[q.k].g = Date.now(); this.O.kaydet();
    }
    this.ilerle(1, 1); await this.de([on, sec(VEDA)]); await this.bekle(bek(500));
  }
  // karşıdaki konuşur: birden çok cümle tek balonda
  async de(C, w = []) {
    C = C.filter(Boolean); const en = C.map(c => c[0]).join(' '), tr = C.map(c => c[1]).join(' '), b = el(`<div class="bal o"><div class="en">${cumle(en)}</div><div class="tr">${kapali(A.dol(tr))}</div><button class="ses" aria-label="Tekrar dinle">${ik('ses')}</button></div>`); this.akis.querySelectorAll('.bal.yeni').forEach(x => x.classList.remove('yeni')); b.classList.add('yeni'); this.akis.append(b); this.kay(); $('.ses', b).onclick = () => this.soyle(en); this.sonEn = en; await this.bekle(this.soyle(en));
  }
  async soyle(t, h) { const z = this.sz = (this.sz || 0) + 1; this.ses = 1; await soyle(A.dol(t), { pitch: pitch(this.kim), rate: h || this.hizi }); if (this.sz === z) this.ses = 0; }
  kay() { requestAnimationFrame(() => { this.akis.scrollTop = this.akis.scrollHeight; }); }
  ben(t, d, orn) { const b = el(`<div class="bal b"><div class="en">${esc(t)}</div>${d?.N.length ? `<div class="dz"><b>${esc(d.t)}</b>${d.N.map(x => `<span>${esc(x)}</span>`).join('')}</div>` : orn ? `<div class="dz iyi"><span>Böyle de diyebilirsin:</span><b>${cumle(orn[0])}</b></div>` : ''}</div>`); this.akis.append(b); this.kay(); }

  // soruya cevap: söyle, yardım al ya da sesli söyleyip örnekle karşılaştır. Dönen: karşıdakinin tepkisi
  async cevap(q, r) {
    let kisaS = 0, yanS = 0; for (;;) {
      const a = await this.bekle(this.al(q.c.map(c => c.o), r)); let i = -1, soz = a.soz; if (a.i !== undefined) { i = a.i; if (i >= 0) { soz = q.c[i].o[0]; this.ben(soz); } else { this.ben('(sesli söyledin)'); soz = ''; } }
      else {
        const nt = niyet(soz, U.SZ); i = yol(q.c, soz); if (nt === 'tekrar') { this.ben(soz); await this.de([['Of course. Listen again.', 'Tabii. Bir daha dinle.']]); await this.bekle(this.soyle(q.q, .62)); continue; }
        if (nt === 'anlamadim') { this.ben(soz); this.yardim(q.c.map(c => c.o), r, q.t); await this.de([['No problem. Look at the examples.', 'Sorun değil. Örneklere bak.']]); continue; }
        if (nt === 'bilmem' && i < 0) { this.ben(soz); this.yardim(q.c.map(c => c.o), r); await this.de([['That is okay. Choose one and say it.', 'Sorun değil. Birini seç ve söyle.']]); continue; }
        if (nt === 'yabanci' && yanS++ < 1) { this.ben(soz); r.zor = 1; await this.de([['Sorry, I didn\'t understand that. Can you say it in English?', 'Üzgünüm, anlamadım. İngilizce söyler misin?']]); continue; }
        const d = duzelt(soz), c = q.c[i]; if (d.N.length) r.zor = 1; if (nt === 'kisa' && !(c && benzer(duz(soz), c.o[0]) > .9) && !kisaS++) { this.ben(soz, d, c?.o); r.c = d.t; await this.de([['Tell me more! Use a full sentence.', 'Biraz daha anlat! Tam cümle kur.']]); continue; }
        this.ben(soz, d, !d.N.length && c && benzer(duz(soz), c.o[0]) < .7 ? c.o : null); soz = d.t;
      }
      const c = q.c[i]; r.c = soz || q.c[0].o[0]; r.t = c && benzer(duz(r.c), c.o[0]) > .6 ? c.o[1] : ''; S.ok(); if (!c) return sec(NOTR);
      if (!c.o2) return c.r; await this.de([c.r]); for (let k = 0; ; k++) { const b = await this.bekle(this.al([c.o2], r)); if (b.i !== undefined) { this.ben(b.i >= 0 ? c.o2[0] : '(sesli söyledin)'); break; } const nt = niyet(b.soz, U.SZ); if (nt === 'tekrar') { this.ben(b.soz); await this.bekle(this.soyle(c.r[0], .62)); continue; } if ((nt === 'yabanci' || nt === 'anlamadim' || nt === 'bilmem') && k < 2) { this.ben(b.soz); this.yardim([c.o2], r, c.r[1]); await this.de([['No problem. Look at the example.', 'Sorun değil. Örneğe bak.']]); continue; } const d = duzelt(b.soz); if (d.N.length) r.zor = 1; this.ben(b.soz, d, !d.N.length && benzer(duz(b.soz), c.o2[0]) < .7 ? c.o2 : null); break; }
      S.ok(); return sec(NOTR);
    }
  }
  yardim(L, r, tr) { const y = $('.yrd', this.p); r.zor = 1; y.innerHTML = `${tr ? `<div class="yt">${esc(A.dol(tr))}</div>` : ''}<div class="ya">Şöyle diyebilirsin:</div>` + L.map((o, i) => `<div class="yo"><button class="ses" data-i="${i}" aria-label="Dinle">${ik('ses')}</button><div><div class="en">${cumle(o[0])}</div><div class="tr">${kapali(o[1])}</div></div></div>`).join(''); y.classList.remove('gizli'); y.scrollTop = 0; y.querySelectorAll('[data-i]').forEach(b => b.onclick = () => this.soyle(L[b.dataset.i][0], .72)); this.kay(); }
  // cevap kutusu
  al(L, r) {
    return new Promise(ok => {
      const c = $('.cvp', this.p), y = $('.yrd', this.p), O = this.O; c.innerHTML = `<form class="yz"><input type="text" lang="en" enterkeyhint="send" autocomplete="off" autocapitalize="sentences" spellcheck="false" maxlength="220" placeholder="${TANI && !this.mikYok ? 'Mikrofona bas ve konuş' : 'Dokun, klavyedeki mikrofonla söyle'}" aria-label="Cevabın">${TANI && !this.mikYok ? `<button type="button" class="mk" aria-label="Konuş">${MIK}</button>` : ''}<button type="submit" class="gn" aria-label="Gönder">${ik('git')}</button></form><div class="alt2"><button data-y>${ik('ipucu')}Yardım</button><button data-sl>${ik('ses')}Sesli söyledim</button></div>`;
      const f = $('form', c), t = $('input', c), ac = v => { if (this.kl === v) return; this.kl = v; this.p.classList.toggle('kl', !!v); this.boyut(); this.kay(); }, bit = v => { this.tani?.abort?.(); this.tani = null; this.dinle = 0; clearTimeout(kz); t.blur(); ac(0); c.innerHTML = ''; y.classList.add('gizli'); y.innerHTML = ''; try { scrollTo(0, 0); } catch (e) {} ok(v); }; let kz = 0;
      t.onfocus = () => { clearTimeout(kz); hush(); this.ses = 0; this.dinle = 1; ac(1); for (const ms of [30, 200, 500]) setTimeout(() => { try { scrollTo(0, 0); } catch (e) {} }, ms); }; t.onblur = () => { this.dinle = 0; clearTimeout(kz); kz = setTimeout(() => ac(0), 160); };
      f.onsubmit = e => { e.preventDefault(); const s = t.value.trim(); if (!s) { S.no(); t.focus(); return; } hush(); bit({ soz: s }); }; $('.gn', c).onpointerdown = e => e.preventDefault();
      $('[data-y]', c).onclick = () => { S.tap(); y.classList.contains('gizli') ? this.yardim(L, r) : y.classList.add('gizli'); };
      $('[data-sl]', c).onclick = () => { S.tap(); hush(); this.ses = 0; t.blur(); y.innerHTML = `<div class="ya">Hangisine benziyordu?</div>` + L.map((o, i) => `<button class="yo s" data-i="${i}"><div class="en">${esc(o[0])}</div><div class="tr2">${esc(o[1])}</div></button>`).join('') + '<button class="yo s" data-i="-1"><div class="en">Başka bir şey söyledim</div></button>'; y.classList.remove('gizli'); y.scrollTop = 0; y.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { S.tap(); bit({ i: +b.dataset.i }); }); };
      this.kay(); const m = $('.mk', c); if (m) m.onclick = () => this.mik(m, t, bit, c);
    });
  }
  // tarayıcının konuşma tanıması
  mik(m, t, bit, c) {
    if (this.tani) { this.tani.stop(); return; } hush(); this.ses = 0; S.tap(); let son = ''; try { const r = this.tani = new TANI(); r.lang = 'en-US'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1; this.dinle = 1; m.classList.add('on'); t.placeholder = 'Dinliyorum...'; r.onresult = e => { son = [...e.results].map(x => x[0].transcript).join(' '); t.value = son; };
      const kap = () => { this.tani = null; this.dinle = 0; m.classList.remove('on'); t.placeholder = 'Mikrofona bas ve konuş'; }; r.onerror = e => { if (/not-allowed|service|audio-capture|language/.test(e.error)) { this.mikYok = 1; m.remove(); t.placeholder = 'Dokun, klavyedeki mikrofonla söyle'; A.ucan('Mikrofon açılmadı', 'no', 'Kutuya dokun, klavyedeki mikrofona bas'); } }; r.onend = () => { const a = this.tani === r; if (a) kap(); if (a && son.trim() && c.contains(t)) bit({ soz: son.trim() }); }; r.start(); } catch (e) { this.mikYok = 1; this.tani = null; this.dinle = 0; m.remove(); t.focus(); }
  }

  // ---------------------------------------------------------------- bitince: tekrara ne gitsin, kararı oyuncu verir
  son(tam) {
    return new Promise(ok => {
      const tk = this.kayit.tk, T1 = this.mod === 'tekrar', R = this.R, P = R.length * 2 + (tam ? 6 : 0); this.O.K.para += P; this.O.kaydet(); S.win();
      const p = el(`<div class="perde shs"><div class="kart tek ts"><h2 style="font-size:24px;font-weight:600;line-height:1.15">${T1 ? 'Hangilerini öğrendin?' : 'Hangileri tekrara gitsin?'}</h2><p class="kucuk" style="font-size:15px;margin:4px 0 10px">${R.length} soru konuştun. +${P} para${T1 ? '' : '. İstemezsen hiçbirini ekleme.'}</p><div class="tl"></div><div class="alt">${T1 && Object.keys(tk).length > R.length ? '<button class="btn gri" data-d2>6 tane daha</button>' : ''}<button class="btn gen yes" data-d>Bitir</button></div></div></div>`), T0 = $('.tl', p);
      R.forEach(r => { const d = el(`<div class="tr0"><button class="ses" aria-label="Dinle">${ik('ses')}</button><div><span>${esc(r.q.q)}</span><b>${esc(r.c)}</b>${r.zor ? '<span><em>zorlandın</em></span>' : ''}</div><button class="tkr"></button></div>`), b = $('.tkr', d), yz = () => { const v = !!tk[r.k]; b.textContent = T1 ? v ? 'Yine tekrar' : 'Öğrenildi' : v ? 'Eklendi' : '+ Tekrar'; b.classList.toggle('yes', T1 ? !v : v); }; const e0 = tk[r.k]; yz(); $('.ses', d).onclick = () => soyle(r.c, { rate: this.hizi }); b.onclick = () => { S.tap(); if (tk[r.k]) delete tk[r.k]; else tk[r.k] = e0 || { c: r.c, g: Date.now() }; this.O.kaydet(); yz(); }; T0.append(d); });
      kat().append(p); const kapa = d => { S.tap(); hush(); this.devam = d && Object.keys(tk).length ? 1 : 0; p.remove(); ok(); }; $('[data-d]', p).onclick = () => kapa(0); const d2 = $('[data-d2]', p); if (d2) d2.onclick = () => kapa(1);
    });
  }
}
const MIK = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3M9 21h6"/></svg>';
