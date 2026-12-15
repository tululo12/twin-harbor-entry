'use strict';
/* TWIN HARBOR v3 — boot: canvas, preset screenshot, loop rAF. */
window.TH = window.TH || {};
(function () {
  var canvas = document.getElementById('game');
  var ctx = canvas.getContext('2d');
  var state = TH.Logic.newState();
  TH.state = state; /* untuk playtest & inspeksi */
  var params = new URLSearchParams(window.location.search);
  var shot = params.get('shot');
  if (shot) TH.Shots.apply(state, shot);
  TH.Input.attach(canvas, state);
  var last = performance.now();
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    TH.Logic.tick(state, dt);
    TH.Render.draw(ctx, state, now);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  /* gambar satu frame sinkron agar screenshot headless selalu berisi */
  TH.Render.draw(ctx, state, performance.now());
})();
