// 8. bölümden sonraki bölümlerin ortak düzeni: her bölüm yerini, kişilerini, eşyalarını ve oyunlarını kendi dosyasından ekler
import b8 from './b8v.js';
import b9 from './b9v.js';

export const YL = [b8, b9];
export const topla = k => YL.flatMap(b => b[k] || []);
export const birles = k => Object.assign({}, ...YL.map(b => b[k] || {}));
export const BOLGE = birles('bolge'), BSIRA = Object.keys(BOLGE);
// çizim ve güçler büyük dosyalardan gelir
export const YAPI = {}, ARACY = {}, KAPIY = {}, GUC = [];
