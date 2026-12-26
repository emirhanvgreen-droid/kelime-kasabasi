// Ekran ölçüsü ve yönü. Telefon dik dururken oyun yana yatırılabilir.
export const EK = { w: innerWidth, h: innerHeight, don: false };
export function ekranKur(yatay) {
  const W = innerWidth, H = innerHeight, r = document.documentElement; EK.don = !!yatay && H > W; EK.w = EK.don ? H : W; EK.h = EK.don ? W : H;
  r.classList.toggle('don', EK.don); r.classList.toggle('yt', EK.w > EK.h && EK.h <= 520); r.style.setProperty('--dw', EK.w + 'px'); r.style.setProperty('--dh', EK.h + 'px');
}
// parmağın yerini oyunun kendi yönüne çevirir
export const nokta = (x, y) => EK.don ? [y, innerWidth - x] : [x, y];
