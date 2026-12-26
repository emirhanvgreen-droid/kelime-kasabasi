// Ekran ölçüsü ve yönü. Telefon dik dururken oyun yana yatırılabilir.
export const EK = { w: innerWidth, h: innerHeight, W: innerWidth, H: innerHeight, don: false };
const uygulama = () => { try { return matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches || navigator.standalone === true; } catch (e) { return false; } };
let pr = null;
// Gerçek ekran boyu: klavye, adres çubuğu ve yakınlaştırma yanıltmasın diye birkaç yerden ölçülür
export function olcu() {
  if (!pr) { pr = document.createElement('div'); pr.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100vh;height:100lvh;visibility:hidden;pointer-events:none'; document.documentElement.append(pr); }
  const r = document.documentElement.getBoundingClientRect(), z = window.visualViewport?.scale || 1, duz = Math.abs(z - 1) < .02; let W = r.width || innerWidth, H = r.height || innerHeight; if (duz) { W = Math.max(W, innerWidth); H = Math.max(H, innerHeight); } if (uygulama()) H = Math.max(H, pr.getBoundingClientRect().height); return [Math.round(W), Math.round(H)];
}
export function ekranKur(yatay) {
  const [W, H] = olcu(), r = document.documentElement; EK.W = W; EK.H = H; EK.don = !!yatay && H > W; EK.w = EK.don ? H : W; EK.h = EK.don ? W : H;
  r.classList.toggle('don', EK.don); r.classList.toggle('yt', EK.w > EK.h && EK.h <= 520); r.style.setProperty('--dw', EK.w + 'px'); r.style.setProperty('--dh', EK.h + 'px'); r.style.setProperty('--ew', W + 'px');
}
export const degisti = () => { const [W, H] = olcu(); return W !== EK.W || H !== EK.H; };
// Android'de adres çubuğunu gizler; iPhone'da ana ekran ikonundan açınca zaten tam ekrandır
export function tamEkran() { try { const e = document.documentElement; if (!uygulama() && !document.fullscreenElement && e.requestFullscreen && matchMedia('(pointer:coarse)').matches) e.requestFullscreen({ navigationUI: 'hide' }).catch(() => {}); } catch (e) {} }
// parmağın yerini oyunun kendi yönüne çevirir
export const nokta = (x, y) => EK.don ? [y, EK.W - x] : [x, y];
