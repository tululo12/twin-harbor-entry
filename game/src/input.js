// TWIN HARBOR — input: pointer clicks on either twin, H hint, R restart, Enter.
(function (global) {
  "use strict";
  var L = global.TH_DATA.LAYOUT, LOGIC = global.TH_LOGIC;

  function panelHit(x, y) {
    var top = L.panelY + 8, h = L.panelH - 16;
    if (y < top || y > top + h) return null;
    if (x >= L.leftX && x <= L.leftX + L.panelW)
      return { side: "left", nx: (x - L.leftX) / L.panelW, ny: (y - top) / h };
    if (x >= L.rightX && x <= L.rightX + L.panelW)
      return { side: "right", nx: (x - L.rightX) / L.panelW, ny: (y - top) / h };
    return null;
  }

  function advance(state) {
    if (state.screen === "cover") LOGIC.startGame(state);
    else if (state.screen === "victory") LOGIC.nextLevel(state);
    else if (state.screen === "defeat") LOGIC.startLevel(state, state.level);
  }

  function attach(canvas, state) {
    canvas.addEventListener("pointerdown", function (ev) {
      var rect = canvas.getBoundingClientRect();
      var x = (ev.clientX - rect.left) * (L.width / rect.width);
      var y = (ev.clientY - rect.top) * (L.height / rect.height);
      if (state.screen !== "play") { advance(state); return; }
      var hit = panelHit(x, y);
      if (hit) LOGIC.clickAt(state, hit.side, hit.nx, hit.ny);
    });

    global.addEventListener("keydown", function (ev) {
      var k = ev.key.toLowerCase();
      if (k === "enter" || k === " ") advance(state);
      else if (k === "h") LOGIC.useHint(state);
      else if (k === "r") {
        if (state.screen === "play" || state.screen === "defeat")
          LOGIC.startLevel(state, state.level);
        else LOGIC.startGame(state);
      }
    });
  }

  global.TH_INPUT = { attach: attach, panelHit: panelHit, advance: advance };
})(typeof window !== "undefined" ? window : globalThis);
