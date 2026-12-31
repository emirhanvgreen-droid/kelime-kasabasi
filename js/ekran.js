// Ekran ölçüsü ve yönü. Telefon dik dururken oyun yana yatırılabilir.
export const EK = { w: innerWidth, h: innerHeight, W: innerWidth, H: innerHeight, don: false, kis: 0 };
const uygulama = () => { try { return matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches || navigator.standalone === true; } catch (e) { return false; } };
let pr = null;
// ana ekrandan açılan iPhone uygulaması: ekranın gerçek boyu
const tamBoy = () => Math.max(pr ? pr.getBoundingClientRect().height : 0, navigator.standalone === true && innerHeight > innerWidth && Math.abs(screen.width - innerWidth) < 3 ? screen.height : 0);
// Gerçek ekran boyu: klavye, adres çubuğu ve yakınlaştırma yanıltmasın diye birkaç yerden ölçülür
export function olcu() {
  if (!pr) { pr = document.createElement('div'); pr.id = 'olcek'; pr.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100vh;height:100lvh;visibility:hidden;pointer-events:none'; document.documentElement.append(pr); }
  const r = document.documentElement.getBoundingClientRect(), z = window.visualViewport?.scale || 1, duz = Math.abs(z - 1) < .02; let W = r.width || innerWidth, H = r.height || innerHeight; if (duz) { W = Math.max(W, innerWidth); H = Math.max(H, innerHeight); } if (uygulama()) H = Math.max(H, tamBoy()); return [Math.round(W), Math.round(H)];
}
// iPhone bazen ana ekrandan açılan uygulamanın sayfasını ekrandan kısa verir ve altta (yatayda en sağda) bir şerit boş kalır.
// kisa(): eksik kalan boy. durt(): telefona sayfayı yeniden ölçtürür, şerit çoğu zaman böyle dolar
function kisa() { if (!uygulama() || !pr || /INPUT|TEXTAREA/.test(document.activeElement?.tagName || '')) return 0; const f = Math.round(tamBoy() - innerHeight); return f > 12 && f < 160 ? f : 0; }
let dur = 0, durN = 0;
export const durtSifir = () => { durN = 0; dur = 0; };
export function durt() {
  const t = performance.now(); if (durN >= 5 || t - dur < 1200 || !kisa()) return; dur = t; durN++; const b = document.body, m = document.querySelector('meta[name=viewport]');
  b.style.display = 'none'; void b.offsetHeight; b.style.display = ''; void b.offsetHeight;
  if (durN > 1 && m) { const e = m.content; m.content = e.replace('viewport-fit=cover', 'viewport-fit=auto'); setTimeout(() => { m.content = e; }, 60); }
}
export function ekranKur(yatay) {
  const [W, H] = olcu(), r = document.documentElement; EK.W = W; EK.H = H; EK.kis = kisa(); EK.don = !!yatay && H > W; EK.w = EK.don ? H : W; EK.h = EK.don ? W : H;
  r.classList.toggle('don', EK.don); r.classList.toggle('yt', EK.w > EK.h && EK.h <= 520); r.style.setProperty('--dw', EK.w + 'px'); r.style.setProperty('--dh', EK.h + 'px'); r.style.setProperty('--ew', W + 'px'); r.style.setProperty('--ek', EK.kis + 'px'); r.classList.toggle('kis', EK.kis > 0);
}
export const degisti = () => { const [W, H] = olcu(); return W !== EK.W || H !== EK.H || kisa() !== EK.kis; };
// Android'de adres çubuğunu gizler; iPhone'da ana ekran ikonundan açınca zaten tam ekrandır
export function tamEkran() { try { const e = document.documentElement; if (!uygulama() && !document.fullscreenElement && e.requestFullscreen && matchMedia('(pointer:coarse)').matches) e.requestFullscreen({ navigationUI: 'hide' }).catch(() => {}); } catch (e) {} }
// parmağın yerini oyunun kendi yönüne çevirir
export const nokta = (x, y) => EK.don ? [y, EK.W - x] : [x, y];
