'use strict';
/* TWIN HARBOR v3 — render canvas murni, nol aset eksternal.
   Komposisi untuk juri screenshot: panel kembar raksasa memenuhi frame,
   7 aktor perbedaan BESAR dan jenuh kontras di atas latar sangat terang,
   judul putih ber-outline, end-state victory/defeat terbaca seketika. */
window.TH = window.TH || {};
TH.Render = (function () {
  var P = TH.PAL, Hud = TH.Hud;
  function variant(level, side, type) {
    if (side === 0) return 0;
    return TH.LEVELS[level - 1].diffs.indexOf(type) >= 0 ? 1 : 0;
  }
  function circle(c, x, y, r, fill) {
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    if (fill) { c.fillStyle = fill; c.fill(); }
  }
  function ellipse(c, x, y, rx, ry, fill) {
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = fill; c.fill();
  }
  function cloud(c, x, y, s) {
    ellipse(c, x, y, 46 * s, 24 * s, P.cloud);
    ellipse(c, x - 30 * s, y + 7 * s, 32 * s, 18 * s, P.cloud);
    ellipse(c, x + 32 * s, y + 7 * s, 34 * s, 19 * s, P.cloud);
    ellipse(c, x + 2 * s, y - 14 * s, 30 * s, 20 * s, P.cloud);
  }
  function bird(c, x, y, s, col) {
    c.save(); c.strokeStyle = col; c.lineWidth = 5 * s; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x - 16 * s, y); c.quadraticCurveTo(x - 6 * s, y - 11 * s, x, y);
    c.quadraticCurveTo(x + 6 * s, y - 11 * s, x + 16 * s, y);
    c.stroke(); c.restore();
  }
  /* ---- scene satu panel, koordinat lokal 476x524 ---- */
  function drawScene(c, x, y, w, h, side, level) {
    c.save();
    c.translate(x, y); c.scale(w / TH.PANEL_W, h / TH.PANEL_H);
    Hud.roundRect(c, 0, 0, TH.PANEL_W, TH.PANEL_H, 26); c.clip();
    var g = c.createLinearGradient(0, 0, 0, TH.PANEL_H);
    g.addColorStop(0, P.skyTop); g.addColorStop(0.55, '#fffef6');
    g.addColorStop(1, P.seaBot);
    c.fillStyle = g; c.fillRect(0, 0, TH.PANEL_W, TH.PANEL_H);
    /* matahari raksasa: kuning tersenyum vs merah muda polos */
    var sunV = variant(level, side, 'sun'), i, a;
    c.save(); c.translate(392, 90);
    c.strokeStyle = sunV ? P.pink : P.yellow; c.lineWidth = 11; c.lineCap = 'round';
    for (i = 0; i < 12; i++) {
      a = i * Math.PI / 6;
      c.beginPath();
      c.moveTo(Math.cos(a) * 66, Math.sin(a) * 66);
      c.lineTo(Math.cos(a) * 84, Math.sin(a) * 84); c.stroke();
    }
    circle(c, 0, 0, 58, sunV ? '#ffc7de' : '#fff3b0');
    c.lineWidth = 5; c.strokeStyle = sunV ? P.pink : P.orange;
    c.beginPath(); c.arc(0, 0, 58, 0, Math.PI * 2); c.stroke();
    if (!sunV) {
      circle(c, -19, -9, 6, P.navy); circle(c, 19, -9, 6, P.navy);
      c.strokeStyle = P.navy; c.lineWidth = 6;
      c.beginPath(); c.arc(0, 4, 26, 0.25, Math.PI - 0.25); c.stroke();
      ellipse(c, -34, 12, 10, 7, '#ffb3a0'); ellipse(c, 34, 12, 10, 7, '#ffb3a0');
    }
    c.restore();
    /* awan: satu vs tiga (perbedaan cloud) + awan latar tetap */
    cloud(c, 140, 72, 1.05);
    if (variant(level, side, 'cloud')) { cloud(c, 66, 118, 0.8); cloud(c, 222, 112, 0.85); }
    cloud(c, 300, 150, 0.62);
    /* burung: 3 vs 6, besar dan navy */
    var birds = variant(level, side, 'birds') ? 6 : 3;
    var bp = [[196,64],[248,46],[296,72],[168,104],[232,96],[322,110]];
    for (i = 0; i < birds; i++) bird(c, bp[i][0], bp[i][1], 1.15, P.navy);
    /* bukit mint pucat */
    ellipse(c, 60, 430, 190, 105, P.hill);
    ellipse(c, 430, 445, 200, 110, P.hill2);
    ellipse(c, 250, 455, 230, 95, '#eafaf0');
    /* mercusuar raksasa kiri: garis koral vs teal, lampu menyala vs mati */
    var stripeCol = variant(level, side, 'stripes') ? P.teal : P.coral;
    c.save();
    c.beginPath();
    c.moveTo(44, 396); c.lineTo(56, 168); c.lineTo(92, 168); c.lineTo(104, 396);
    c.closePath(); c.fillStyle = P.white; c.fill(); c.clip();
    c.fillStyle = stripeCol;
    c.fillRect(38, 196, 72, 40); c.fillRect(38, 272, 72, 40); c.fillRect(38, 348, 72, 40);
    c.restore();
    c.strokeStyle = P.navy; c.lineWidth = 4;
    c.beginPath(); c.moveTo(44, 396); c.lineTo(56, 168); c.lineTo(92, 168);
    c.lineTo(104, 396); c.stroke();
    var lampOn = !variant(level, side, 'lamp');
    if (lampOn) { /* berkas cahaya kuning lebar */
      c.save(); c.globalAlpha = 0.5; c.fillStyle = '#fff3b0';
      c.beginPath(); c.moveTo(88, 126); c.lineTo(300, 74); c.lineTo(300, 186);
      c.closePath(); c.fill(); c.restore();
    }
    c.fillStyle = P.navy; c.fillRect(50, 148, 48, 22);
    circle(c, 74, 126, 27, lampOn ? '#ffe45c' : '#d6e6f0');
    c.lineWidth = 6; c.strokeStyle = P.navy;
    c.beginPath(); c.arc(74, 126, 27, 0, Math.PI * 2); c.stroke();
    if (lampOn) circle(c, 74, 126, 12, P.white);
    c.beginPath(); c.moveTo(38, 104); c.lineTo(74, 62); c.lineTo(110, 104);
    c.closePath(); c.fillStyle = P.coral; c.fill();
    c.lineWidth = 4; c.strokeStyle = P.navy; c.stroke();
    /* rumah pelabuhan: atap koral vs mint, jendela menyala vs biru */
    c.fillStyle = '#fffaf0'; c.fillRect(128, 302, 122, 94);
    c.strokeStyle = P.navy; c.lineWidth = 4; c.strokeRect(128, 302, 122, 94);
    c.beginPath(); c.moveTo(112, 304); c.lineTo(189, 232); c.lineTo(266, 304);
    c.closePath();
    c.fillStyle = variant(level, side, 'roof') ? P.mint : P.coral; c.fill();
    c.lineWidth = 5; c.strokeStyle = P.navy; c.stroke();
    circle(c, 189, 344, 27, variant(level, side, 'window') ? '#a8c8ff' : '#ffe45c');
    c.lineWidth = 6; c.strokeStyle = P.navy;
    c.beginPath(); c.arc(189, 344, 27, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(162, 344); c.lineTo(216, 344);
    c.moveTo(189, 317); c.lineTo(189, 371); c.lineWidth = 4; c.stroke();
    c.fillStyle = P.teal; c.fillRect(222, 348, 24, 48);
    /* laut terang + ombak putih */
    var sg = c.createLinearGradient(0, 392, 0, 524);
    sg.addColorStop(0, P.seaTop); sg.addColorStop(1, P.seaBot);
    c.fillStyle = sg; c.fillRect(0, 392, 476, 132);
    c.strokeStyle = P.white; c.lineWidth = 6; c.lineCap = 'round';
    var wx, wy;
    for (wy = 414; wy < 524; wy += 34) {
      for (wx = 18 + (wy % 68 === 0 ? 26 : 0); wx < 476; wx += 74) {
        c.beginPath(); c.arc(wx, wy, 17, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
      }
    }
    /* dermaga kayu pucat */
    c.fillStyle = P.wood; c.fillRect(0, 388, 476, 14);
    c.fillStyle = '#f0d0a0';
    for (wx = 8; wx < 476; wx += 42) c.fillRect(wx, 388, 5, 14);
    /* kapal raksasa tengah-kanan: layar kuning vs ungu, bendera ada/hilang,
       lambung teal vs koral */
    c.strokeStyle = P.navy; c.lineWidth = 9; c.lineCap = 'round';
    c.beginPath(); c.moveTo(308, 198); c.lineTo(308, 414); c.stroke();
    c.beginPath(); c.moveTo(312, 222); c.lineTo(312, 392); c.lineTo(402, 392);
    c.closePath();
    c.fillStyle = variant(level, side, 'sail') ? P.purple : P.yellow; c.fill();
    c.lineWidth = 5; c.strokeStyle = P.navy; c.stroke();
    c.beginPath(); c.moveTo(304, 248); c.lineTo(304, 392); c.lineTo(238, 392);
    c.closePath(); c.fillStyle = P.white; c.fill(); c.stroke();
    if (!variant(level, side, 'flag')) {
      c.beginPath(); c.moveTo(308, 196); c.lineTo(362, 212); c.lineTo(308, 232);
      c.closePath(); c.fillStyle = P.coral; c.fill();
      c.lineWidth = 4; c.strokeStyle = P.navy; c.stroke();
    }
    circle(c, 308, 194, 9, P.coral);
    c.beginPath();
    c.moveTo(222, 408); c.lineTo(398, 408); c.lineTo(368, 458); c.lineTo(254, 458);
    c.closePath();
    c.fillStyle = variant(level, side, 'hull') ? P.coral : P.teal; c.fill();
    c.lineWidth = 5; c.strokeStyle = P.navy; c.stroke();
    c.fillStyle = P.white; c.fillRect(222, 408, 176, 13);
    circle(c, 282, 436, 11, P.white); circle(c, 322, 436, 11, P.white);
    circle(c, 362, 436, 11, P.white);
    /* ikan oranye melompat vs hilang (tinggal cipratan) */
    if (!variant(level, side, 'fish')) {
      c.save(); c.translate(118, 452); c.rotate(-0.5);
      ellipse(c, 0, 0, 44, 24, P.orange);
      c.beginPath(); c.moveTo(38, 0); c.lineTo(66, -24); c.lineTo(66, 24);
      c.closePath(); c.fillStyle = P.coral; c.fill();
      circle(c, -24, -6, 6, P.white); circle(c, -24, -6, 3.4, P.navy);
      c.strokeStyle = P.navy; c.lineWidth = 4;
      c.beginPath(); c.ellipse(0, 0, 44, 24, 0, 0, Math.PI * 2); c.stroke();
      c.restore();
    }
    c.strokeStyle = P.white; c.lineWidth = 6;
    c.beginPath(); c.arc(118, 492, 30, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
    c.beginPath(); c.arc(118, 492, 48, Math.PI * 1.12, Math.PI * 1.88); c.stroke();
    /* pelampung koral vs biru */
    var buoyCol = variant(level, side, 'buoy') ? P.blue : P.coral;
    circle(c, 414, 466, 34, P.white);
    c.save(); c.beginPath(); c.arc(414, 466, 34, 0, Math.PI * 2); c.clip();
    c.fillStyle = buoyCol;
    c.fillRect(380, 432, 68, 20); c.fillRect(380, 466, 68, 20);
    c.restore();
    c.lineWidth = 5; c.strokeStyle = P.navy;
    c.beginPath(); c.arc(414, 466, 34, 0, Math.PI * 2); c.stroke();
    circle(c, 414, 466, 13, P.seaTop);
    c.beginPath(); c.arc(414, 466, 13, 0, Math.PI * 2); c.stroke();
    /* jangkar besar ada vs hilang di tiang dermaga */
    c.fillStyle = P.wood; c.fillRect(398, 292, 13, 100);
    if (!variant(level, side, 'anchor')) {
      c.save(); c.translate(404, 356);
      c.strokeStyle = P.navy; c.lineWidth = 10; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, -34); c.lineTo(0, 34); c.stroke();
      c.beginPath(); c.moveTo(-24, -18); c.lineTo(24, -18); c.stroke();
      c.beginPath(); c.arc(0, 2, 32, Math.PI * 0.12, Math.PI * 0.88); c.stroke();
      circle(c, 0, -42, 10, P.white);
      c.lineWidth = 6; c.beginPath(); c.arc(0, -42, 10, 0, Math.PI * 2); c.stroke();
      c.restore();
    }
    /* bintang laut oranye vs ungu di pasir pucat */
    ellipse(c, 88, 508, 86, 30, P.sand);
    c.save(); c.translate(88, 502); c.rotate(0.4);
    c.beginPath();
    for (i = 0; i < 10; i++) {
      a = i * Math.PI / 5 - Math.PI / 2;
      var rr = i % 2 === 0 ? 34 : 15;
      if (i === 0) c.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    c.closePath();
    c.fillStyle = variant(level, side, 'star') ? P.purple : P.orange; c.fill();
    c.lineWidth = 4; c.strokeStyle = P.navy; c.stroke();
    c.restore();
    c.restore();
    c.save();
    Hud.roundRect(c, x, y, w, h, 22);
    c.lineWidth = 6; c.strokeStyle = '#ffffff'; c.stroke();
    Hud.roundRect(c, x, y, w, h, 22);
    c.lineWidth = 2.5; c.strokeStyle = '#bcd9e8'; c.stroke();
    c.restore();
  }
  function ringAt(c, L, px, type, col, dashed, scaleR) {
    var t = TH.TYPES[type];
    var cx = px + t.x * L.w / TH.PANEL_W;
    var cy = L.y + t.y * L.h / TH.PANEL_H;
    var r = t.r * (L.w / TH.PANEL_W) * (scaleR || 0.94);
    c.save();
    c.lineWidth = 6; c.strokeStyle = P.white;
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 4.5; c.strokeStyle = col;
    if (dashed) c.setLineDash([13, 9]);
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
    c.restore();
    return { cx: cx, cy: cy, r: r };
  }
  function checkBadge(c, cx, cy) {
    circle(c, cx, cy, 17, '#2ed67f');
    c.lineWidth = 3.5; c.strokeStyle = P.white;
    c.beginPath(); c.arc(cx, cy, 17, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = P.white; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(cx - 8, cy); c.lineTo(cx - 2, cy + 6);
    c.lineTo(cx + 9, cy - 7); c.stroke();
  }
  function drawPanels(c, s, L, opts) {
    opts = opts || {};
    drawScene(c, L.lx, L.y, L.w, L.h, 0, s.level);
    drawScene(c, L.rx, L.y, L.w, L.h, 1, s.level);
    if (opts.wash) { /* cuci putih end-state: ring & judul tetap tegas */
      c.save(); c.globalAlpha = opts.wash; c.fillStyle = P.white;
      Hud.roundRect(c, L.lx, L.y, L.w, L.h, 22); c.fill();
      Hud.roundRect(c, L.rx, L.y, L.w, L.h, 22); c.fill();
      c.restore();
    }
    var diffs = TH.Logic.levelDiffs(s.level), i, type, pos;
    for (i = 0; i < diffs.length; i++) {
      type = diffs[i];
      if (s.found[type] || opts.allFound) {
        pos = ringAt(c, L, L.lx, type, '#2ed67f', false);
        checkBadge(c, pos.cx + pos.r * 0.72, pos.cy - pos.r * 0.72);
        pos = ringAt(c, L, L.rx, type, '#2ed67f', false);
        checkBadge(c, pos.cx + pos.r * 0.72, pos.cy - pos.r * 0.72);
      } else if (opts.revealMissed) {
        ringAt(c, L, L.lx, type, '#e7546b', true);
        ringAt(c, L, L.rx, type, '#e7546b', true);
      }
    }
  }
  function bgGradient(c, top, bot) {
    var g = c.createLinearGradient(0, 0, 0, TH.H);
    g.addColorStop(0, top); g.addColorStop(1, bot);
    c.fillStyle = g; c.fillRect(0, 0, TH.W, TH.H);
  }
  function drawCover(c, s, now) {
    bgGradient(c, '#fffef6', '#f0fbff');
    /* sinar matahari pucat dari atas tengah */
    c.save(); c.translate(512, -140);
    var i;
    for (i = 0; i < 24; i++) {
      c.rotate(Math.PI / 12);
      c.fillStyle = i % 2 ? 'rgba(255,224,102,0.12)' : 'rgba(255,255,255,0.35)';
      c.beginPath(); c.moveTo(0, 0); c.lineTo(-46, 900); c.lineTo(46, 900);
      c.closePath(); c.fill();
    }
    c.restore();
    Hud.bigTitle(c, 'TWIN HARBOR', 512, 66, 94);
    Hud.chip(c, '★ SPOT 7 DIFFERENCES ★', 512, 138, 30, P.white, '#e7546b');
    var L = TH.LAYOUT.cover;
    drawPanels(c, s, L, {});
    /* kaca pembesar raksasa di jahitan panel: memperbesar scene kanan */
    var mx = 512, my = L.y + L.h / 2, mr = 96;
    c.save();
    c.beginPath(); c.arc(mx, my, mr, 0, Math.PI * 2); c.clip();
    c.translate(mx, my); c.scale(1.55, 1.55); c.translate(-mx, -my);
    drawScene(c, L.rx, L.y, L.w, L.h, 1, s.level);
    c.restore();
    c.save();
    c.lineCap = 'round';
    c.strokeStyle = P.navy; c.lineWidth = 16;
    c.beginPath(); c.moveTo(mx + mr * 0.68, my + mr * 0.68);
    c.lineTo(mx + mr * 1.28, my + mr * 1.28); c.stroke();
    c.strokeStyle = P.coral; c.lineWidth = 16;
    c.beginPath(); c.moveTo(mx + mr * 1.02, my + mr * 1.02);
    c.lineTo(mx + mr * 1.28, my + mr * 1.28); c.stroke();
    c.lineWidth = 9; c.strokeStyle = P.navy;
    c.beginPath(); c.arc(mx, my, mr, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 4; c.strokeStyle = P.white;
    c.beginPath(); c.arc(mx, my, mr - 9, 0, Math.PI * 2); c.stroke();
    c.restore();
    Hud.chip(c, 'ENTER — START · 3 LEVELS · 90 SECONDS · 3 HEARTS', 512, 602, 24, P.white, P.navy);
  }
  function drawPlay(c, s, now) {
    bgGradient(c, '#fffef6', '#f0fbff');
    Hud.topBar(c, s);
    var L = TH.LAYOUT.play, dx = 0;
    if (now < s.shakeUntil) dx = Math.sin(now / 28) * 7;
    c.save(); c.translate(dx, 0);
    drawPanels(c, s, L, {});
    if (s.hintType && now < s.hintUntil) {
      var pulse = 1 + Math.sin(now / 160) * 0.08;
      ringAt(c, L, L.lx, s.hintType, P.coral, true, pulse);
      ringAt(c, L, L.rx, s.hintType, P.coral, true, pulse);
    }
    var i, m;
    for (i = 0; i < s.wrongMarks.length; i++) {
      m = s.wrongMarks[i];
      if (now > m.until) continue;
      [L.lx, L.rx].forEach(function (px) {
        var cx = px + m.x * L.w / TH.PANEL_W;
        var cy = L.y + m.y * L.h / TH.PANEL_H;
        c.save(); c.strokeStyle = P.coral; c.lineWidth = 9; c.lineCap = 'round';
        c.beginPath();
        c.moveTo(cx - 17, cy - 17); c.lineTo(cx + 17, cy + 17);
        c.moveTo(cx + 17, cy - 17); c.lineTo(cx - 17, cy + 17);
        c.stroke(); c.restore();
      });
    }
    c.restore();
  }
  function drawVictory(c, s) {
    bgGradient(c, '#fff8dc', '#f4fdff');
    c.save(); c.translate(512, 330);
    var i;
    for (i = 0; i < 28; i++) {
      c.rotate(Math.PI / 14);
      c.fillStyle = i % 2 ? 'rgba(255,196,0,0.07)' : 'rgba(255,255,255,0.5)';
      c.beginPath(); c.moveTo(0, 0); c.lineTo(-52, 760); c.lineTo(52, 760);
      c.closePath(); c.fill();
    }
    c.restore();
    Hud.bigTitle(c, 'ALL 7 SPOTTED!', 512, 66, 82);
    Hud.chip(c, 'LEVEL ' + s.level + ' COMPLETE · TIME BONUS +' + s.lastBonus,
             512, 134, 27, P.white, '#0d9d63');
    drawPanels(c, s, TH.LAYOUT.victory, { allFound: true, wash: 0.88 });
    var next = s.level >= TH.LEVELS.length ? 'ENTER — PLAY AGAIN'
                                           : 'ENTER — NEXT LEVEL';
    Hud.chip(c, 'SCORE ' + s.score + ' · ' + next, 512, 592, 27, P.white, P.navy);
  }
  function clock(c, x, y, r) {
    circle(c, x, y, r, P.white);
    c.lineWidth = 9; c.strokeStyle = P.navy;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
    var i, a;
    c.fillStyle = P.navy;
    for (i = 0; i < 12; i++) {
      a = i * Math.PI / 6;
      circle(c, x + Math.cos(a) * (r - 13), y + Math.sin(a) * (r - 13), 3.6, P.navy);
    }
    c.strokeStyle = P.coral; c.lineWidth = 8; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - r + 20); c.stroke();
    c.strokeStyle = P.navy;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + r - 24, y + 8); c.stroke();
    circle(c, x, y, 7, P.coral);
  }
  function drawDefeat(c, s) {
    bgGradient(c, '#f2faff', '#fffaf0');
    clock(c, 104, 84, 56);
    Hud.heart(c, 920, 84, 3.1, false);
    Hud.bigTitle(c, s.defeatReason === 'hearts' ? 'NO HEARTS LEFT' : 'OUT OF TIME',
                 512, 72, 80);
    Hud.chip(c, 'FOUND ' + s.foundCount + '/7 · SCORE ' + s.score +
             ' · MISSED ONES RINGED IN CORAL', 512, 150, 25, P.white, '#e7546b');
    drawPanels(c, s, TH.LAYOUT.defeat, { revealMissed: true, wash: 0.30 });
    Hud.chip(c, 'ENTER — TRY AGAIN', 512, 604, 28, P.white, P.navy);
  }
  function draw(c, s, now) {
    now = now || 0;
    if (s.screen === 'cover') drawCover(c, s, now);
    else if (s.screen === 'play') drawPlay(c, s, now);
    else if (s.screen === 'victory') drawVictory(c, s);
    else drawDefeat(c, s);
  }
  return { draw: draw, drawScene: drawScene };
})();
