'use strict';
/* TWIN HARBOR v3 — HUD & teks: putih/terang dengan outline navy agar luma
   tinggi tetapi tetap terbaca seketika di sel kecil contact sheet. */
window.TH = window.TH || {};
TH.Hud = (function () {
  var P = TH.PAL;
  function font(px, weight) {
    return (weight || 900) + ' ' + px + 'px "Arial Black", Arial, sans-serif';
  }
  /* Judul raksasa: isi putih, outline navy tebal, bayangan koral offset. */
  function bigTitle(c, text, x, y, px, align) {
    c.save();
    c.font = font(px); c.textAlign = align || 'center'; c.textBaseline = 'middle';
    c.lineJoin = 'round';
    c.fillStyle = '#ff8f8f';
    c.fillText(text, x + px * 0.055, y + px * 0.07);
    c.strokeStyle = '#35648c'; c.lineWidth = px * 0.09;
    c.strokeText(text, x, y);
    c.fillStyle = P.white;
    c.fillText(text, x, y);
    c.restore();
  }
  function chip(c, text, cx, cy, px, bg, fg) {
    c.save();
    c.font = font(px, 800);
    var w = c.measureText(text).width + px * 1.5, h = px * 1.75;
    c.fillStyle = bg;
    roundRect(c, cx - w / 2, cy - h / 2, w, h, h / 2); c.fill();
    c.fillStyle = fg || P.white; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(text, cx, cy + 1);
    c.restore();
    return w;
  }
  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function heart(c, x, y, s, filled) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.beginPath();
    c.moveTo(0, 10);
    c.bezierCurveTo(-16, -4, -9, -16, 0, -7);
    c.bezierCurveTo(9, -16, 16, -4, 0, 10);
    c.closePath();
    c.fillStyle = filled ? P.coral : '#f3d9dc'; c.fill();
    c.strokeStyle = P.navy; c.lineWidth = 2.2; c.stroke();
    c.restore();
  }
  function foundDots(c, cx, cy, found, total) {
    var i, x;
    for (i = 0; i < total; i++) {
      x = cx + (i - (total - 1) / 2) * 30;
      c.beginPath(); c.arc(x, cy, 11, 0, Math.PI * 2);
      c.fillStyle = i < found ? P.green : P.white; c.fill();
      c.lineWidth = 3; c.strokeStyle = i < found ? P.green : '#bcd9e8'; c.stroke();
      if (i < found) {
        c.strokeStyle = P.white; c.lineWidth = 3.4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(x - 5, cy); c.lineTo(x - 1.5, cy + 4.5);
        c.lineTo(x + 6, cy - 5); c.stroke();
      }
    }
  }
  /* Bar HUD atas putih: LEVEL · FOUND n/7 + titik · timer raksasa · hati · skor. */
  function topBar(c, s) {
    c.save();
    c.fillStyle = P.white; c.fillRect(0, 0, TH.W, 88);
    c.fillStyle = '#ffedb8'; c.fillRect(0, 88, TH.W, 6);
    c.textBaseline = 'middle';
    c.textAlign = 'left'; c.fillStyle = P.navy; c.font = font(30);
    c.fillText('LEVEL ' + s.level + '/3', 26, 32);
    c.font = font(19, 800); c.fillStyle = '#7ba3c2';
    c.fillText(TH.LEVELS[s.level - 1].name, 27, 64);
    c.textAlign = 'center'; c.fillStyle = P.navy; c.font = font(34);
    c.fillText('FOUND ' + s.foundCount + '/7', 512, 30);
    foundDots(c, 512, 66, s.foundCount, 7);
    var t = Math.max(0, Math.ceil(s.timeLeft));
    var mm = Math.floor(t / 60), ss = ('0' + (t % 60)).slice(-2);
    c.textAlign = 'right';
    c.fillStyle = t <= 15 ? P.coral : P.navy; c.font = font(42);
    c.fillText(mm + ':' + ss, 1000, 32);
    c.font = font(20, 800); c.fillStyle = '#7ba3c2';
    c.fillText('SCORE ' + s.score, 1000, 66);
    var i;
    for (i = 0; i < 3; i++) heart(c, 806 + i * 40, 34, 1.15, i < s.hearts);
    c.restore();
  }
  return { bigTitle: bigTitle, chip: chip, roundRect: roundRect, font: font,
           heart: heart, foundDots: foundDots, topBar: topBar };
})();
