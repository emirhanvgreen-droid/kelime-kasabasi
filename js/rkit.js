// 25. bölümden sonraki kelime resimlerinin ortak çizimleri
import { p, e, yaz } from './resim4.js';
import { cizgi, blk, ok } from './resim8.js';

export { p, e, yaz, cizgi, blk, ok };
export const K1 = '#16233d', KR = '#e8362b', YS = '#2faa55', SR = '#ffcf2e', MV = '#2f8fe6', AH = '#8a5a34', GR = '#4a5468', AC = '#b8b4c4';
// beyaz kağıt
export const sat = (x, y, w, h, c = '#ffffff') => g => { g.fillStyle = 'rgba(20,30,60,.16)'; g.fillRect(x + 5, y + 6, w, h); g.fillStyle = c; g.fillRect(x, y, w, h); g.strokeStyle = '#8a94a8'; g.lineWidth = 3; g.strokeRect(x, y, w, h); };
// yazı satırları
export const srl = (x, y, w, n, a = 16, c = AC, kl = 7) => g => { if (typeof a === 'string') { g.fillStyle = a; return g.fillRect(x, y, w, n); } g.fillStyle = c; for (let i = 0; i < n; i++) g.fillRect(x, y + i * a, i === n - 1 && n > 1 ? w * .6 : w, kl); };
export const yasak = (x, y, r = 24, k = 8) => g => { g.strokeStyle = KR; g.lineWidth = k; g.beginPath(); g.arc(x, y, r, 0, 7); g.moveTo(x - r * .7, y - r * .7); g.lineTo(x + r * .7, y + r * .7); g.stroke(); };
export const kir = (x, y, r = 20, k = 9, c = KR) => g => { g.strokeStyle = c; g.lineWidth = k; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x + r, y + r); g.moveTo(x + r, y - r); g.lineTo(x - r, y + r); g.stroke(); };
export const tik = (x, y, r = 14, c = YS) => g => { g.strokeStyle = c; g.lineWidth = r * .55; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - r, y); g.lineTo(x - r * .3, y + r * .7); g.lineTo(x + r, y - r * .8); g.stroke(); };
// konuşma balonu, ortası x, y
export const balon = (x, y, t, s = 22, c = '#ffffff', yon = 0) => g => { g.font = `700 ${s}px sans-serif`; const w = Math.max(44, String(t).length * s * .56 + 20), h = s + 18; blk(x - w / 2, y - h / 2, w, h, c, 11)(g); g.fillStyle = c; g.beginPath(); g.moveTo(x - 9 + yon, y + h / 2 - 3); g.lineTo(x + yon, y + h / 2 + 13); g.lineTo(x + 11 + yon, y + h / 2 - 3); g.fill(); yaz(t, x, y + 1, s, K1)(g); };
export const kes = (...L) => g => { g.save(); g.beginPath(); g.rect(22, 40, 216, 190); g.clip(); L.forEach(f => f(g)); g.restore(); }, yer = (c, y = 176, x = 22, w = 216) => blk(x, y, w, 232 - y, c, 6), dalga = (y, c, a = 10, dl = 34) => g => { g.fillStyle = c; g.beginPath(); g.moveTo(22, 236); for (let x = 22; x <= 238; x += 4) g.lineTo(x, y + Math.sin(x / dl * 3) * a); g.lineTo(238, 236); g.fill(); }, cok = (c, L) => g => { g.fillStyle = c; g.beginPath(); L.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.fill(); }, elp = (x, y, a, b, c, r = 0) => g => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); g.fill(); };
export const cember = (x, y, r, c, k = 7) => g => { g.strokeStyle = c; g.lineWidth = k; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); };
export const yol = (c, w, L) => g => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); L.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.stroke(); };
export const yuzl = (x, y, r, t = '#f0c39d', s = '#3a2416', m = 1) => g => { g.fillStyle = t; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = s; g.beginPath(); g.arc(x, y - r * .12, r * 1.05, Math.PI, Math.PI * 2); g.fill(); g.fillStyle = K1; g.beginPath(); g.arc(x - r * .35, y + r * .12, r * .11, 0, 7); g.arc(x + r * .35, y + r * .12, r * .11, 0, 7); g.fill(); if (m) { g.strokeStyle = K1; g.lineWidth = Math.max(2, r * .1); g.beginPath(); m > 0 ? g.arc(x, y + r * .34, r * .3, .3, Math.PI - .3) : g.arc(x, y + r * .72, r * .3, Math.PI + .3, -.3); g.stroke(); } };
