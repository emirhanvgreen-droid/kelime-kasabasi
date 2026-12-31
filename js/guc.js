// Güç çantası: 8. bölümden sonra kazanılan bütün güçler tek düğmede toplanır. Dokununca liste açılır, seçilen güç çalışır
import { S, say } from './ses.js';
import * as A from './ui.js';
import { GUC } from './yeniler.js';

const { $ } = A, BOS = { hiz: 1, zip: 1, cek: 1 };
export class GucCanta {
  constructor(O) {
    this.O = O; this.k = null; this.oyun = null; const d = this.d = document.createElement('div'); d.id = 'guc'; d.className = 'gizli'; d.innerHTML = `<button class="b" aria-label="Güçler"></button><div class="l"></div>`; $('#hud').append(d); this.b = d.querySelector('.b'); this.l = d.querySelector('.l'); A.basili(this.b, { f: () => this.bas() });
    this.L = GUC.map(C => new C(O)); this.simge();
  }
  g(id) { return this.L.find(q => q.id === id); }
  get f() { return this.k?.f || BOS; }
  get donuk() { return this.k?.don > 0; }
  acik() { const O = this.O; return this.L.filter(q => q.acikMi(O.K)); }
  serbest() { const O = this.O; return !O.gorevde && !O.kilit && !O.girista && O.p.mode === 'yaya' && !O.silah.elde && !O.ev.ic && !O.roket.acik && !O.magara.ic && !O.maske.bi; }
  simge() { const t = this.k || (this.oyun && this.g(this.oyun)) || this.acik()[0]; if (t) this.b.innerHTML = A.ik(t.ik); this.d.classList.toggle('dolu', !!this.k); }
  bas() { S.tap(); if (this.oyun) return this.sec(this.k ? null : this.oyun); const L = this.acik(); if (L.length === 1) return this.sec(this.k ? null : L[0].id); this.menu(!this.ac); }
  menu(v) { this.ac = v; if (v) { this.l.innerHTML = ''; for (const q of this.acik()) { const b = document.createElement('button'); b.innerHTML = A.ik(q.ik); b.setAttribute('aria-label', q.tr); b.className = q === this.k ? 'on' : ''; A.basili(b, { f: () => { this.menu(false); this.sec(q === this.k ? null : q.id); } }); this.l.append(b); } } this.d.classList.toggle('ac', !!v); }
  sec(id, sus) { const y = id ? this.g(id) : null; if (y === this.k) return; const O = this.O; this.k?.kapat?.(sus); this.k = y; if (y) { if (O.maske.k) O.maske.tak(null, 1); y.ac?.(sus); if (!sus && !this.oyun) { A.ucan(y.en, '', y.tr); say(y.en); } } this.simge(); }
  // görevde tek bir güç kullanılır
  gorev(id, on) { this.sec(null, 1); this.oyun = id; this.menu(false); if (on) this.sec(id, 1); this.simge(); this.O.at(() => { this.sec(null, 1); this.oyun = null; this.simge(); }); return this.g(id); }
  dugmeler() { return this.k?.dugme?.() || []; }
  update(dt) { const O = this.O, s = this.serbest(); if (this.k && !this.oyun && !s && !O.durdu) this.sec(null, 1); const L = s && this.acik(); this.d.classList.toggle('gizli', !(this.oyun ? !this.kapali : s && L.length)); if (this.ac && !s) this.menu(false); if (s && this.n !== L.length) { this.n = L.length; this.simge(); } for (const q of this.L) q.update?.(dt, q === this.k); }
}
