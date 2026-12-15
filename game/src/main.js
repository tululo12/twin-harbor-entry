// TWIN HARBOR — boot + frame loop.
(function (global) {
  "use strict";
  var canvas = document.getElementById("game");
  var ctx = canvas.getContext("2d");
  var state = global.TH_LOGIC.createGame();

  var preset = new URLSearchParams(global.location.search).get("shot");
  if (preset) global.TH_SHOTS.apply(state, preset);

  global.TH_INPUT.attach(canvas, state);
  global.__twinHarbor = state; // handy for debugging in the console

  var last = performance.now();
  function frame(nowMs) {
    var dt = Math.min(0.05, (nowMs - last) / 1000);
    last = nowMs;
    if (!preset) global.TH_LOGIC.tick(state, dt);
    else state.now += dt; // presets stay frozen in time, still animate gently
    global.TH_HUD.draw(ctx, state, nowMs / 1000);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})(window);
