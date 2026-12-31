// 8. bölümden sonraki bölümlerin ortak düzeni: her bölüm yerini, kişilerini, eşyalarını ve oyunlarını kendi dosyasından ekler
import b8 from './b8v.js';
import b9 from './b9v.js';
import b10 from './b10v.js';
import b11 from './b11v.js';
import b12 from './b12v.js';
import b13 from './b13v.js';
import b14 from './b14v.js';
import b15 from './b15v.js';
import b16 from './b16v.js';
import b17 from './b17v.js';
import b18 from './b18v.js';
import b19 from './b19v.js';
import b20 from './b20v.js';
import b21 from './b21v.js'; import B22 from './b22v.js';
import b22 from './b22v.js';
import b23 from './b23v.js';
import b24 from './b24v.js';
import b25 from './b25v.js';
import b26 from './b26v.js';
import b27 from './b27v.js';
import b28 from './b28v.js';
import b29 from './b29v.js';
import b30 from './b30v.js';
import b31 from './b31v.js';
import b32 from './b32v.js';
import b33 from './b33v.js';
import b34 from './b34v.js';
import b35 from './b35v.js';
import b36 from './b36v.js';
import b37 from './b37v.js';
import b38 from './b38v.js';

export const YL = [b8, b9, b10, b11, b12, b13, b14, b15, b16, b17, b18, b19, b20, b21, b22, b23, b24, b25, b26, b27, b28, b29, b30, b31, b32, b33, b34, b35, b36, b37, b38];
export const topla = k => YL.flatMap(b => b[k] || []);
export const birles = k => Object.assign({}, ...YL.map(b => b[k] || {}));
export const BOLGE = birles('bolge'), BSIRA = Object.keys(BOLGE);
// çizim ve güçler büyük dosyalardan gelir
export const YAPI = {}, ARACY = {}, KAPIY = {}, GUC = [];
