// TWIN HARBOR — renderer: one bright harbor scene, drawn twice as twins.
// The right twin flips whichever differences are active this level.
(function (global) {
  "use strict";
  var P = global.TH_DATA.PALETTE;

  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function circle(ctx, x, y, r, fill) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  }
  function ellipse(ctx, x, y, rx, ry, fill, rot) {
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
    ctx.fillStyle = fill; ctx.fill();
  }
  function poly(ctx, pts, fill) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
  }

  function drawSky(ctx, x, y, w, h, changed) {
    var g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, P.skyTop); g.addColorStop(0.62, P.skyBot);
    g.addColorStop(0.63, P.seaTop); g.addColorStop(1, P.seaBot);
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);

    // Giant sun (or, when flipped, a big lavender crescent moon).
    var sx = x + w * 0.85, sy = y + h * 0.17;
    if (changed.sun) {
      circle(ctx, sx, sy, 52, P.lavender);
      circle(ctx, sx + 26, sy - 14, 44, P.skyTop);
      circle(ctx, sx - 78, sy + 34, 7, P.sunny);
      circle(ctx, sx + 66, sy + 52, 6, P.sunny);
      circle(ctx, sx - 40, sy - 56, 6, P.pink);
    } else {
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(0.2);
      ctx.fillStyle = P.sunnySoft;
      for (var i = 0; i < 12; i++) {
        ctx.rotate(Math.PI / 6);
        poly(ctx, [[0, -86], [13, -52], [-13, -52]], P.sunnySoft);
      }
      ctx.restore();
      circle(ctx, sx, sy, 54, P.sunny);
      circle(ctx, sx, sy, 44, "#ffe98a");
      circle(ctx, sx - 15, sy - 6, 5, P.ink);
      circle(ctx, sx + 15, sy - 6, 5, P.ink);
      ctx.beginPath(); ctx.arc(sx, sy + 6, 18, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.stroke();
      ellipse(ctx, sx - 28, sy + 10, 9, 6, P.coralSoft);
      ellipse(ctx, sx + 28, sy + 10, 9, 6, P.coralSoft);
    }

    // Cloud: round and white, or long, flat and pink when flipped.
    var cx = x + w * 0.34, cy = y + h * 0.15;
    if (changed.cloud) {
      ellipse(ctx, cx, cy, 96, 24, P.pink);
      ellipse(ctx, cx - 40, cy - 12, 52, 20, "#ffd3e8");
      ellipse(ctx, cx + 48, cy - 8, 44, 17, "#ffd3e8");
    } else {
      ellipse(ctx, cx, cy + 8, 78, 30, P.white);
      circle(ctx, cx - 38, cy - 8, 34, P.white);
      circle(ctx, cx + 6, cy - 22, 42, P.white);
      circle(ctx, cx + 46, cy - 6, 30, P.white);
    }
    ellipse(ctx, x + w * 0.60, y + h * 0.30, 52, 18, "rgba(255,255,255,0.85)");
    circle(ctx, x + w * 0.58, y + h * 0.27, 24, "rgba(255,255,255,0.85)");

    // Birds: three, or six when flipped.
    var birds = changed.birds ? 6 : 3;
    ctx.strokeStyle = P.ink; ctx.lineWidth = 5; ctx.lineCap = "round";
    for (var b = 0; b < birds; b++) {
      var bx = x + w * (0.40 + (b % 3) * 0.11), by = y + h * (0.10 + Math.floor(b / 3) * 0.09);
      ctx.beginPath();
      ctx.moveTo(bx - 20, by); ctx.quadraticCurveTo(bx - 7, by - 13, bx, by);
      ctx.quadraticCurveTo(bx + 7, by - 13, bx + 20, by);
      ctx.stroke();
    }

    // Kite (present unless flipped away).
    if (!changed.kite) {
      var kx = x + w * 0.63, ky = y + h * 0.20;
      poly(ctx, [[kx, ky - 44], [kx + 34, ky], [kx, ky + 52], [kx - 34, ky]], P.coral);
      poly(ctx, [[kx, ky - 44], [kx + 34, ky], [kx, ky]], P.sunny);
      poly(ctx, [[kx, ky + 52], [kx - 34, ky], [kx, ky]], P.mint);
      ctx.beginPath(); ctx.moveTo(kx, ky + 52);
      ctx.quadraticCurveTo(kx - 26, ky + 92, kx + 8, ky + 126);
      ctx.strokeStyle = P.ink; ctx.lineWidth = 3; ctx.stroke();
      circle(ctx, kx - 14, ky + 82, 7, P.pink);
      circle(ctx, kx - 2, ky + 108, 7, P.skyBlue);
    }
  }

  function drawLighthouse(ctx, x, y, w, h, changed) {
    var lx = x + w * 0.155, base = y + h * 0.86, top = y + h * 0.25;
    // Rocky islet + foam.
    ellipse(ctx, lx, base + 16, 86, 26, "#ffedc9");
    ellipse(ctx, lx, base + 26, 104, 16, "rgba(255,255,255,0.8)");
    // Tower with fat stripes.
    var stripe = changed.stripe ? P.lavender : P.coral;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(lx - 46, base); ctx.lineTo(lx - 30, top + 34);
    ctx.lineTo(lx + 30, top + 34); ctx.lineTo(lx + 46, base); ctx.closePath();
    ctx.clip();
    ctx.fillStyle = P.white; ctx.fillRect(lx - 50, top, 100, base - top);
    ctx.fillStyle = stripe;
    ctx.fillRect(lx - 50, top + 78, 100, 44);
    ctx.fillRect(lx - 50, top + 168, 100, 44);
    ctx.fillRect(lx - 50, top + 258, 100, 44);
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(lx - 46, base); ctx.lineTo(lx - 30, top + 34);
    ctx.lineTo(lx + 30, top + 34); ctx.lineTo(lx + 46, base);
    ctx.strokeStyle = "rgba(23,58,94,0.25)"; ctx.lineWidth = 3; ctx.stroke();
    // Gallery + lamp room.
    rr(ctx, lx - 40, top + 22, 80, 16, 7); ctx.fillStyle = P.ink; ctx.fill();
    rr(ctx, lx - 27, top - 26, 54, 50, 8);
    ctx.fillStyle = changed.lamp ? "#d7e6f2" : P.sunny; ctx.fill();
    ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.stroke();
    if (!changed.lamp) {
      circle(ctx, lx, top - 1, 13, "#fff6bf");
      ctx.fillStyle = "rgba(255,217,77,0.35)";
      poly(ctx, [[lx + 27, top - 18], [lx + 150, top - 52], [lx + 150, top + 40], [lx + 27, top + 16]], "rgba(255,217,77,0.35)");
    } else {
      ctx.beginPath(); ctx.moveTo(lx - 18, top + 14); ctx.lineTo(lx + 18, top - 16);
      ctx.strokeStyle = "rgba(23,58,94,0.5)"; ctx.lineWidth = 4; ctx.stroke();
    }
    poly(ctx, [[lx - 36, top - 24], [lx + 36, top - 24], [lx, top - 62]], P.coral);
    // Flag on the very top (gone when flipped).
    ctx.beginPath(); ctx.moveTo(lx, top - 60); ctx.lineTo(lx, top - 96);
    ctx.strokeStyle = P.ink; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.stroke();
    if (!changed.flag) {
      poly(ctx, [[lx, top - 96], [lx + 62, top - 81], [lx, top - 64]], P.coral);
      circle(ctx, lx + 19, top - 80, 7, P.white);
    }
    // Door + window on the tower.
    rr(ctx, lx - 15, base - 52, 30, 52, 14); ctx.fillStyle = P.skyBlue; ctx.fill();
    circle(ctx, lx, top + 140, 13, P.sunnySoft);
    ctx.strokeStyle = P.ink; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(lx, top + 140, 13, 0, Math.PI * 2); ctx.stroke();
  }

  function drawHouses(ctx, x, y, w, h, changed) {
    var ground = y + h * 0.66;
    ellipse(ctx, x + w * 0.76, ground + 66, 150, 40, "#e6fbdc");
    // Big house (roof / door flip here).
    var hx = x + w * 0.74, hw = 150, hh = 118;
    rr(ctx, hx - hw / 2, ground - hh + 44, hw, hh, 8);
    ctx.fillStyle = "#fff7e0"; ctx.fill();
    ctx.strokeStyle = "rgba(23,58,94,0.2)"; ctx.lineWidth = 3; ctx.stroke();
    poly(ctx, [[hx - hw / 2 - 20, ground - hh + 48], [hx + hw / 2 + 20, ground - hh + 48], [hx, ground - hh - 34]],
      changed.roof ? "#97eed0" : P.coral);
    rr(ctx, hx + 38, ground - hh - 22, 26, 44, 5); ctx.fillStyle = P.coralSoft; ctx.fill();
    // Door: coral arch, or sunny when flipped.
    rr(ctx, hx - 24, ground - 6, 48, 74, 22);
    ctx.fillStyle = changed.door ? P.sunny : P.coral; ctx.fill();
    ctx.strokeStyle = P.ink; ctx.lineWidth = 3; ctx.stroke();
    circle(ctx, hx + 12, ground + 32, 5, P.ink);
    // Windows.
    [[hx - 52, ground - 34], [hx + 52, ground - 34]].forEach(function (p) {
      rr(ctx, p[0] - 19, p[1] - 19, 38, 38, 7);
      ctx.fillStyle = P.skyBlue; ctx.fill();
      ctx.strokeStyle = P.white; ctx.lineWidth = 4; ctx.stroke();
    });
    // Small house (window flip here).
    var gx = x + w * 0.545, gw = 96, gh = 84;
    rr(ctx, gx - gw / 2, ground - gh + 52, gw, gh, 8);
    ctx.fillStyle = "#fff0f6"; ctx.fill();
    poly(ctx, [[gx - gw / 2 - 14, ground - gh + 56], [gx + gw / 2 + 14, ground - gh + 56], [gx, ground - gh - 6]], P.lavender);
    rr(ctx, gx - 21, ground - 2, 42, 42, 7);
    ctx.fillStyle = changed.window ? "#bcd9ea" : P.sunny; ctx.fill();
    ctx.strokeStyle = P.white; ctx.lineWidth = 4; ctx.stroke();
    if (!changed.window) circle(ctx, gx, ground + 19, 9, "#fff6bf");
    // Round tree + flowers.
    rr(ctx, x + w * 0.93 - 7, ground + 8, 14, 54, 6); ctx.fillStyle = "#f0c49a"; ctx.fill();
    circle(ctx, x + w * 0.93, ground - 26, 46, "#b8f2bc");
    circle(ctx, x + w * 0.885, ground - 2, 30, "#cdf6cd");
    [[0.60, P.coral], [0.66, P.sunny], [0.86, P.pink], [0.90, P.coral]].forEach(function (f) {
      circle(ctx, x + w * f[0], ground + 78, 9, f[1]);
      circle(ctx, x + w * f[0], ground + 78, 4, P.white);
    });
  }

  function drawBoatAndSea(ctx, x, y, w, h, changed, t) {
    var seaY = y + h * 0.63;
    // Wave caps.
    ctx.strokeStyle = "rgba(255,255,255,0.95)"; ctx.lineWidth = 6; ctx.lineCap = "round";
    for (var i = 0; i < 7; i++) {
      var wx = x + 36 + i * 68, wy = seaY + 30 + (i % 3) * 42;
      ctx.beginPath(); ctx.arc(wx, wy, 22, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    }
    ellipse(ctx, x + w * 0.46, y + h * 0.83, 128, 18, "rgba(255,255,255,0.75)");

    // Sailboat, big and centre-frame.
    var bx = x + w * 0.46, by = y + h * 0.74, bob = Math.sin(t * 1.4) * 3;
    ctx.beginPath(); ctx.moveTo(bx, by - 196 + bob); ctx.lineTo(bx, by + 6 + bob);
    ctx.strokeStyle = "#cf9a5f"; ctx.lineWidth = 9; ctx.stroke();
    // Main sail: sunny, or lavender when flipped.
    poly(ctx, [[bx + 8, by - 192 + bob], [bx + 8, by - 16 + bob], [bx + 118, by - 16 + bob]],
      changed.sail ? P.lavender : P.sunny);
    poly(ctx, [[bx - 8, by - 172 + bob], [bx - 8, by - 16 + bob], [bx - 92, by - 16 + bob]], P.white);
    ctx.strokeStyle = "rgba(23,58,94,0.22)"; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(bx + 8, by - 192 + bob); ctx.lineTo(bx + 118, by - 16 + bob); ctx.lineTo(bx + 8, by - 16 + bob);
    ctx.stroke();
    circle(ctx, bx + 46, by - 78 + bob, 17, P.white);
    circle(ctx, bx + 46, by - 78 + bob, 10, P.coral);
    poly(ctx, [[bx, by - 196 + bob], [bx + 44, by - 184 + bob], [bx, by - 170 + bob]], P.mint);
    // Hull: coral, or mint when flipped.
    poly(ctx, [[bx - 118, by + 2 + bob], [bx + 128, by + 2 + bob], [bx + 88, by + 52 + bob], [bx - 78, by + 52 + bob]],
      changed.hull ? "#97eed0" : P.coral);
    rr(ctx, bx - 118, by - 8 + bob, 246, 16, 8); ctx.fillStyle = "#fff7e0"; ctx.fill();
    [-64, -22, 20, 62].forEach(function (o) { circle(ctx, bx + o, by + 26 + bob, 11, P.white); });

    // Jumping fish (gone when flipped; splash stays).
    var fx = x + w * 0.73, fy = y + h * 0.80;
    ellipse(ctx, fx, fy + 44, 52, 12, "rgba(255,255,255,0.9)");
    if (!changed.fish) {
      ctx.save(); ctx.translate(fx, fy); ctx.rotate(-0.5);
      ellipse(ctx, 0, 0, 58, 30, "#ffcc85");
      poly(ctx, [[48, 0], [92, -34], [92, 34]], P.coral);
      ellipse(ctx, -6, 8, 40, 17, "#ffd9a0");
      circle(ctx, -34, -9, 8, P.white); circle(ctx, -34, -9, 4.5, P.ink);
      poly(ctx, [[2, -24], [26, -52], [34, -20]], P.coral);
      ctx.restore();
      circle(ctx, fx - 62, fy + 30, 7, P.white);
      circle(ctx, fx + 58, fy + 36, 6, P.white);
      circle(ctx, fx + 30, fy - 52, 6, "rgba(255,255,255,0.9)");
    }

    // Buoy: coral/white, or blue/white when flipped.
    var ux = x + w * 0.90, uy = y + h * 0.78;
    ellipse(ctx, ux, uy + 34, 48, 11, "rgba(255,255,255,0.85)");
    poly(ctx, [[ux - 34, uy + 32], [ux + 34, uy + 32], [ux + 18, uy - 26], [ux - 18, uy - 26]],
      changed.buoy ? P.skyBlue : P.coral);
    rr(ctx, ux - 27, uy - 2, 54, 18, 6); ctx.fillStyle = P.white; ctx.fill();
    circle(ctx, ux, uy - 40, 13, changed.buoy ? P.coral : P.sunny);
    ctx.beginPath(); ctx.moveTo(ux, uy - 26); ctx.lineTo(ux, uy - 40);
    ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.stroke();
  }

  // Draw one panel. `changed` is a set of diff ids flipped on this panel.
  function drawPanel(ctx, x, y, w, h, changed, t) {
    ctx.save();
    rr(ctx, x, y, w, h, 22); ctx.clip();
    drawSky(ctx, x, y, w, h, changed);
    drawHouses(ctx, x, y, w, h, changed);
    drawLighthouse(ctx, x, y, w, h, changed);
    drawBoatAndSea(ctx, x, y, w, h, changed, t || 0);
    ctx.restore();
    rr(ctx, x, y, w, h, 22);
    ctx.strokeStyle = P.ink; ctx.lineWidth = 5; ctx.stroke();
  }

  function ring(ctx, cx, cy, r, color, width) {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = color; ctx.lineWidth = width || 9; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, r + (width || 9) / 2 + 3, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.lineWidth = 3; ctx.stroke();
  }

  global.TH_RENDER = { drawPanel: drawPanel, ring: ring, rr: rr, circle: circle, ellipse: ellipse, poly: poly };
})(typeof window !== "undefined" ? window : globalThis);
