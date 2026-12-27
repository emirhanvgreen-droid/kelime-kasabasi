// Değişen hava: yağmur, kar, rüzgar, bulut. Kar yağınca çatılar, yerler ve ağaçlar beyazlaşır, yağmurdan sonra gökkuşağı çıkar
import * as T from './three.module.min.js';
import { clamp, lerp, TAU } from './temel.js';
import { M, U } from './paket.js';
import { S, yagmur } from './ses.js';
import * as A from './ui.js';

const uH = { value: new T.Vector2(0, 0) }; const KN = new WeakMap(); let no = 0; const kimlik = f => { if (!KN.has(f)) KN.set(f, ++no); return KN.get(f); };
// malzemeye kar ve ıslaklık katmanı ekler
export function karla(m) {
  if (m.userData.karli) return m; m.userData.karli = 1; const f = m.onBeforeCompile, ek = Object.hasOwn(m, 'customProgramCacheKey') ? m.customProgramCacheKey() : '', ad = 'kr' + kimlik(f) + ek; m.onBeforeCompile = (s, r) => { f?.call(m, s, r); if (s.vertexShader.includes('vKn;')) return; s.uniforms.uH = uH; s.vertexShader = 'varying vec3 vKn;varying vec3 vKw;\n' + s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
  #ifdef USE_INSTANCING
  vKw=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;vKn=vec3(0.,1.,0.);
  #else
  vKw=(modelMatrix*vec4(transformed,1.)).xyz;vKn=normalize(mat3(modelMatrix)*objectNormal);
  #endif`); s.fragmentShader = 'varying vec3 vKn;varying vec3 vKw;uniform vec2 uH;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  if(uH.x+uH.y>.004&&vKw.y>-20.){float kn=vKn.y*(gl_FrontFacing?1.:-1.);float kd=.5+.5*sin(vKw.x*.9+sin(vKw.z*.7)*1.6)*sin(vKw.z*.8+sin(vKw.x*.5));diffuseColor.rgb*=1.-.26*uH.y*smoothstep(.6,.95,kn);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.91,1.),smoothstep(.28,.7,kn)*smoothstep(1.-uH.x*1.15,1.35-uH.x*1.15,kd*.75+.28));}`); }; m.customProgramCacheKey = () => ad; m.needsUpdate = true; return m;
}
export function karlaHepsi() { for (const k in M) karla(M[k]); }
const TUR = [['clear', 46], ['cloud', 12], ['rain', 17], ['snow', 15], ['wind', 10]], AD = { rain: ['It is raining!', 'Yağmur yağıyor'], snow: ['It is snowing!', 'Kar yağıyor'], wind: ['It is windy!', 'Rüzgarlı bir hava'], cloud: ['It is cloudy.', 'Hava bulutlu'], clear: ['The sun is out!', 'Güneş açtı'] };
export class Hava {
  constructor(O) {
    this.O = O; this.k = 'clear'; this.t = 95; this.kar = 0; this.su = 0; this.gk = 0; this.bek = 0; const n = 44, g = new T.PlaneGeometry(.24, .15), m = this.yp = new T.InstancedMesh(g, new T.MeshLambertMaterial({ side: T.DoubleSide }), n), c = new T.Color(); this.L = Array.from({ length: n }, (_, i) => { m.setColorAt(i, c.set(['#e8872e', '#d9b13a', '#7fae3c', '#ff9cc8', '#c9572a'][i % 5])); return { x: (Math.random() - .5) * 40, y: Math.random() * 9, z: (Math.random() - .5) * 40, a: Math.random() * 6, h: .7 + Math.random() * .7 }; }); m.frustumCulled = false; m.visible = false; O.sc.add(m); this._m = new T.Matrix4(); this._q = new T.Quaternion(); this._e = new T.Euler(); this._p = new T.Vector3(); this._s = new T.Vector3(1, 1, 1);
    const q = O.ada.gok, gm = q.material.clone(); gm.uniforms = { a: { value: 0 }, u: { value: 1 } }; this.gok = new T.Mesh(q.geometry, gm); this.gok.position.set(-10, -8, -118); this.gok.scale.setScalar(1.35); this.gok.visible = false; O.sc.add(this.gok);
  }
  // k: clear, cloud, rain, snow, wind. Görevler de bunu çağırır
  yap(k, sessiz) { const O = this.O, e = this.k; if (e === 'rain' && k !== 'rain' && O.sky.night < .4) this.gk = 45; this.k = k; O.sky.weather(k === 'rain' || k === 'snow' ? k : 'clear'); if (k === 'cloud') O.sky.wantGloom = .55; if (k === 'wind') O.sky.wantGloom = .15; if (!sessiz && k !== e) A.ucan(AD[k][0], '', AD[k][1]); }
  kapali() { const O = this.O; if (this.zor) return false; return O.p.y < -20 || O.gizem?.ic || O.ev.ic; }
  update(dt) {
    const O = this.O, ic = this.kapali(), k = this.k; if (!O.gorevde && !O.girista && !O.durdu) { if (this.gorevdeydi) { this.gorevdeydi = 0; this.yap(this.k, 1); } if (!ic && (this.t -= dt) < 0) { this.t = 70 + Math.random() * 90; let r = Math.random() * 100, y = 'clear'; for (const [a, w] of TUR) { if ((r -= w) < 0) { y = a; break; } } if (k !== 'clear') y = 'clear'; if (y !== k) this.yap(y); else this.t *= .5; } } else if (O.gorevde && !this.gorevdeydi) { this.gorevdeydi = 1; if (k !== 'clear') this.yap('clear', 1); }
    const hk = k === 'snow' ? 1 : 0, hs = k === 'rain' ? 1 : 0; this.kar = clamp(this.kar + (hk - this.kar > 0 ? dt / 9 : -dt / 14), 0, 1); this.su = clamp(this.su + (hs ? dt / 4 : -dt / 12), 0, 1); uH.value.set(ic ? 0 : this.kar, ic ? 0 : this.su); U.wind.value = lerp(U.wind.value, k === 'wind' ? 3.4 : k === 'rain' ? 1.7 : 1, 1 - Math.exp(-dt * .8));
    if (ic && !O.gorevde) { O.sky.rain.visible = O.sky.snow.visible = false; } else if (!O.gorevde) { O.sky.rain.visible = k === 'rain'; O.sky.snow.visible = k === 'snow'; } if (k === 'rain') yagmur(ic ? .25 : 1); if (k === 'rain' && !ic && (this.bek -= dt) < 0) { this.bek = 12 + Math.random() * 18; S.gok(); } if (k === 'wind' && !ic && (this.bek -= dt) < 0) { this.bek = 3 + Math.random() * 3; S.esinti(); }
    const v = k === 'wind' && !ic, m = this.yp; m.visible = v; if (v) { const p = O.p; this.L.forEach((q, i) => { q.x += dt * 7.5 * q.h; q.z += dt * 2.2 * q.h; q.y += Math.sin(O.time * 2 + i) * dt * 1.2 - dt * .25; q.a += dt * 5; if (q.x > 20) q.x -= 40; if (q.z > 20) q.z -= 40; if (q.y < 0) q.y += 9; if (q.y > 9) q.y -= 9; this._e.set(q.a, q.a * .7, i); this._q.setFromEuler(this._e); m.setMatrixAt(i, this._m.compose(this._p.set(p.x + q.x, p.y + q.y, p.z + q.z), this._q, this._s)); }); m.instanceMatrix.needsUpdate = true; }
    if (this.gk > 0) { this.gk -= dt; this.gok.visible = !ic; this.gok.material.uniforms.a.value = .6 * clamp(Math.min(this.gk / 8, (45 - this.gk) / 5), 0, 1); } else this.gok.visible = false;
  }
}
