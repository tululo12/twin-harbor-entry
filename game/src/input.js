'use strict';
/* TWIN HARBOR v3 — input: klik dua panel, keyboard H/R/Enter. */
window.TH = window.TH || {};
TH.Input = (function () {
  function toCanvas(canvas, ev) {
    var r = canvas.getBoundingClientRect();
    return {
      x: (ev.clientX - r.left) * TH.W / r.width,
      y: (ev.clientY - r.top) * TH.H / r.height
    };
  }
  /* Petakan titik canvas ke koordinat lokal panel; null bila di luar panel. */
  function panelLocal(s, x, y) {
    var L = TH.LAYOUT.play;
    if (y < L.y || y > L.y + L.h) return null;
    var px = null;
    if (x >= L.lx && x <= L.lx + L.w) px = x - L.lx;
    else if (x >= L.rx && x <= L.rx + L.w) px = x - L.rx;
    if (px === null) return null;
    return { x: px * TH.PANEL_W / L.w, y: (y - L.y) * TH.PANEL_H / L.h };
  }
  function attach(canvas, s) {
    canvas.addEventListener('click', function (ev) {
      var p = toCanvas(canvas, ev);
      if (s.screen === 'cover' || s.screen === 'victory' || s.screen === 'defeat') {
        TH.Logic.pressEnter(s); return;
      }
      var local = panelLocal(s, p.x, p.y);
      if (local) TH.Logic.clickPanel(s, local.x, local.y, performance.now());
    });
    window.addEventListener('keydown', function (ev) {
      var k = ev.key.toLowerCase();
      if (k === 'enter' || k === ' ') { TH.Logic.pressEnter(s); ev.preventDefault(); }
      else if (k === 'h') TH.Logic.hint(s, performance.now());
      else if (k === 'r' && s.screen === 'play') TH.Logic.retry(s);
    });
  }
  return { attach: attach, panelLocal: panelLocal, toCanvas: toCanvas };
})();
