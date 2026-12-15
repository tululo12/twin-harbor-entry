// TWIN HARBOR — screens & HUD. Cream paper, giant type, zero dark overlays.
(function (global) {
  "use strict";
  var DATA = global.TH_DATA, P = DATA.PALETTE, L = DATA.LAYOUT;
  var R = global.TH_RENDER, LOGIC = global.TH_LOGIC;

  function text(ctx, s, x, y, size, color, align, weight) {
    ctx.font = (weight || 900) + " " + size + "px 'Arial Black', Arial, sans-serif";
    ctx.textAlign = align || "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = color; ctx.fillText(s, x, y);
  }
  function chip(ctx, cx, cy, label, fill, ink, size) {
    ctx.font = "900 " + (size || 30) + "px 'Arial Black', Arial, sans-serif";
    var w = ctx.measureText(label).width + 44;
    R.rr(ctx, cx - w / 2, cy - 30, w, 60, 30);
    ctx.fillStyle = fill; ctx.fill();
    ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.stroke();
    text(ctx, label, cx, cy + 2, size || 30, ink || P.ink);
    return w;
  }
  function heart(ctx, cx, cy, s, filled) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + s * 0.85);
    ctx.bezierCurveTo(cx - s * 1.25, cy - s * 0.1, cx - s * 0.62, cy - s * 1.05, cx, cy - s * 0.38);
    ctx.bezierCurveTo(cx + s * 0.62, cy - s * 1.05, cx + s * 1.25, cy - s * 0.1, cx, cy + s * 0.85);
    ctx.closePath();
    ctx.fillStyle = filled ? "#ff93a5" : "#f3e2e2"; ctx.fill();
    ctx.strokeStyle = filled ? "#d93a52" : "#d8c8c8"; ctx.lineWidth = 3; ctx.stroke();
  }
  function paper(ctx) {
    ctx.fillStyle = P.paper; ctx.fillRect(0, 0, L.width, L.height);
    ctx.fillStyle = P.cream; ctx.fillRect(0, 0, L.width, 118);
  }

  function twins(ctx, state, t, panelY, panelH) {
    var changed = {};
    LOGIC.activeDiffs(state).forEach(function (id) { changed[id] = true; });
    var shake = state.now < state.shakeUntil ? Math.sin(state.now * 70) * 7 : 0;
    R.drawPanel(ctx, L.leftX + shake, panelY, L.panelW, panelH, {}, t);
    R.drawPanel(ctx, L.rightX + shake, panelY, L.panelW, panelH, changed, t);
    // Found rings on BOTH twins; hint pulses; wrong click flashes a cross.
    LOGIC.activeDiffs(state).forEach(function (id) {
      var d = DATA.DIFFS[id];
      [L.leftX, L.rightX].forEach(function (px) {
        var cx = px + shake + d.x * L.panelW, cy = panelY + d.y * panelH;
        if (state.found[id]) R.ring(ctx, cx, cy, Math.max(34, d.r * L.panelW * 0.72), "#3ed06e", 10);
        else if (state.hintId === id) {
          var pulse = 40 + Math.sin(state.now * 9) * 9;
          R.ring(ctx, cx, cy, pulse, "#ff9f1a", 9);
        }
      });
    });
    if (state.lastWrong && state.now - state.lastWrong.at < 0.7) {
      var px = state.lastWrong.side === "left" ? L.leftX : L.rightX;
      var wx = px + state.lastWrong.x * L.panelW, wy = panelY + state.lastWrong.y * panelH;
      ctx.strokeStyle = "#f47084"; ctx.lineWidth = 11; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(wx - 24, wy - 24); ctx.lineTo(wx + 24, wy + 24);
      ctx.moveTo(wx + 24, wy - 24); ctx.lineTo(wx - 24, wy + 24);
      ctx.stroke();
    }
    chip(ctx, L.leftX + 118, panelY + panelH - 36, "ORIGINAL", P.white, P.ink, 24);
    chip(ctx, L.rightX + L.panelW - 118, panelY + panelH - 36, "CHANGED", P.sunnySoft, P.ink, 24);
  }

  function drawCover(ctx, state, t) {
    ctx.fillStyle = P.paper; ctx.fillRect(0, 0, L.width, L.height);
    text(ctx, "TWIN HARBOR", 512, 66, 92, P.ink);
    text(ctx, "TWIN HARBOR", 512, 60, 92, "#ffbca9");
    chip(ctx, 512, 140, "SPOT 7 DIFFERENCES", P.sunny, P.ink, 34);
    twins(ctx, state, t, 188, 368);
    // Giant magnifier over the seam between twins.
    ctx.save(); ctx.translate(512, 372); ctx.rotate(-0.5);
    ctx.beginPath(); ctx.arc(0, 0, 86, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(200,240,255,0.35)"; ctx.fill();
    ctx.strokeStyle = P.ink; ctx.lineWidth = 16; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 86); ctx.lineTo(0, 168);
    ctx.strokeStyle = "#ffbca9"; ctx.lineWidth = 30; ctx.lineCap = "round"; ctx.stroke();
    ctx.beginPath(); ctx.arc(-30, -34, 34, Math.PI * 0.9, Math.PI * 1.55);
    ctx.strokeStyle = "rgba(255,255,255,0.95)"; ctx.lineWidth = 12; ctx.stroke();
    ctx.restore();
    chip(ctx, 512, 600, "CLICK TO PLAY  ·  90 SECONDS  ·  3 HEARTS", P.mint, P.ink, 28);
  }

  function drawPlay(ctx, state, t) {
    paper(ctx);
    var found = LOGIC.foundCount(state), total = LOGIC.activeDiffs(state).length;
    chip(ctx, 118, 52, "LEVEL " + state.level, P.lavender, P.ink, 30);
    var secs = Math.max(0, Math.ceil(state.timeLeft));
    var mm = Math.floor(secs / 60), ss = ("0" + (secs % 60)).slice(-2);
    chip(ctx, 512, 52, "⏱ " + mm + ":" + ss, secs <= 15 ? "#ffc4b2" : P.sunny, P.ink, 38);
    chip(ctx, 906, 52, "SCORE " + state.score, P.mint, P.ink, 30);
    // Found tracker: seven big dots that fill green.
    text(ctx, "FOUND " + found + "/" + total, 352, 104, 32, P.ink);
    for (var i = 0; i < total; i++) {
      var dx = 616 + (i - (total - 1) / 2) * 46;
      ctx.beginPath(); ctx.arc(dx, 104, 16, 0, Math.PI * 2);
      ctx.fillStyle = i < found ? "#3ed06e" : "#eef3ee"; ctx.fill();
      ctx.strokeStyle = i < found ? "#128a3e" : "#c9d6c9"; ctx.lineWidth = 3; ctx.stroke();
      if (i < found) text(ctx, "✓", dx, 105, 21, P.white);
    }
    for (var hI = 0; hI < DATA.RULES.hearts; hI++) {
      heart(ctx, 70 + hI * 52, 104, 19, hI < state.hearts);
    }
    text(ctx, "H = HINT", 940, 104, 26, P.ink);
    twins(ctx, state, t, L.panelY + 8, L.panelH - 16);
    text(ctx, "Click a difference on either twin!", 512, 622, 27, P.ink);
  }

  function statRow(ctx, y, label, value) {
    text(ctx, label, 372, y, 32, P.ink, "right", 700);
    text(ctx, value, 404, y, 40, "#128a3e", "left");
  }
  function drawEnd(ctx, state, t, won) {
    ctx.fillStyle = P.paper; ctx.fillRect(0, 0, L.width, L.height);
    var s = state.finalStats || LOGIC.stats(state);
    if (won) {
      // Sunburst behind the headline.
      ctx.save(); ctx.translate(512, 196);
      for (var i = 0; i < 16; i++) {
        ctx.rotate(Math.PI / 8);
        R.poly(ctx, [[0, 0], [26, -330], [-26, -330]], i % 2 ? "#fff3c4" : "#ffe98a");
      }
      ctx.restore();
      R.circle(ctx, 512, 196, 118, P.sunny);
      R.circle(ctx, 512, 196, 100, "#ffe98a");
      text(ctx, "ALL 7", 512, 168, 62, P.ink);
      text(ctx, "SPOTTED!", 512, 228, 62, P.ink);
      chip(ctx, 512, 348, "LEVEL " + s.level + " COMPLETE", P.mint, P.ink, 32);
    } else {
      text(ctx, state.defeatReason === "hearts" ? "NO HEARTS LEFT" : "OUT OF TIME", 512, 120, 88, "#f47084");
      chip(ctx, 512, 196, state.defeatReason === "hearts"
        ? "Three wrong clicks sank the search"
        : "The harbor clock ran out", "#ffd9d9", P.ink, 30);
      twins(ctx, state, t, 238, 210);
    }
    var y0 = won ? 412 : 482;
    statRow(ctx, y0, "SCORE", String(s.score));
    if (won) {
      statRow(ctx, y0 + 52, "FOUND", s.found + " / " + s.total);
      statRow(ctx, y0 + 104, "TIME LEFT", s.timeLeft + "s");
      statRow(ctx, y0 + 156, "ACCURACY", s.accuracy + "%");
      chip(ctx, 512, 618, state.level >= DATA.LEVELS.length ? "ENTER — PLAY AGAIN" : "ENTER — NEXT LEVEL", P.sunny, P.ink, 28);
    } else {
      statRow(ctx, y0 + 44, "FOUND", s.found + " / " + s.total + "   ·   ACCURACY " + s.accuracy + "%");
      chip(ctx, 512, 606, "ENTER — TRY AGAIN", P.sunny, P.ink, 28);
    }
  }

  function draw(ctx, state, t) {
    if (state.screen === "cover") drawCover(ctx, state, t);
    else if (state.screen === "play") drawPlay(ctx, state, t);
    else if (state.screen === "victory") drawEnd(ctx, state, t, true);
    else drawEnd(ctx, state, t, false);
  }

  global.TH_HUD = { draw: draw, twins: twins, text: text, chip: chip };
})(typeof window !== "undefined" ? window : globalThis);
