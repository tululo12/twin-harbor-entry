// Game state machine: cover -> play -> victory/defeat, 3 levels.
window.TH = window.TH || {};
TH.newGame = function () {
  return { screen:"cover", level:0, score:0, hearts:3, found:{}, clicks:0,
           hits:0, timeLeft:TH.LEVELS[0].time, hintId:null, hintUntil:0,
           shake:0, flash:null, lastGain:0, totalFound:0 };
};
TH.startLevel = function (g, lv) {
  g.level = lv; g.screen = "play"; g.hearts = 3; g.found = {};
  g.timeLeft = TH.LEVELS[lv].time; g.hintId = null; g.flash = null;
  return g;
};
TH.foundCount = function (g) { return Object.keys(g.found).length; };
TH.clickPanel = function (g, panel, nx, ny, now) {
  if (g.screen !== "play") return "ignored";
  g.clicks++;
  var diffs = TH.LEVELS[g.level].diffs;
  for (var i = 0; i < diffs.length; i++) {
    var d = diffs[i];
    if (g.found[d.id]) continue;
    var dx = nx - d.x, dy = (ny - d.y) * 1.08;
    if (dx*dx + dy*dy <= d.r*d.r) {
      g.found[d.id] = true; g.hits++; g.totalFound++;
      g.lastGain = 100; g.score += 100;
      g.flash = { id:d.id, panel:panel, ok:true, at:now };
      if (TH.foundCount(g) >= diffs.length) {
        g.score += Math.ceil(g.timeLeft) * 10;
        g.screen = "victory";
        return "victory";
      }
      return "hit";
    }
  }
  g.hearts--; g.shake = now; g.lastGain = 0;
  g.flash = { x:nx, y:ny, panel:panel, ok:false, at:now };
  if (g.hearts <= 0) { g.screen = "defeat"; g.defeatWhy = "hearts"; return "defeat"; }
  return "miss";
};
TH.tick = function (g, dt) {
  if (g.screen !== "play") return g.screen;
  g.timeLeft -= dt;
  if (g.timeLeft <= 0) { g.timeLeft = 0; g.screen = "defeat"; g.defeatWhy = "time"; }
  return g.screen;
};
TH.hint = function (g, now) {
  if (g.screen !== "play") return null;
  var diffs = TH.LEVELS[g.level].diffs;
  for (var i = 0; i < diffs.length; i++) {
    if (!g.found[diffs[i].id]) {
      g.hintId = diffs[i].id; g.hintUntil = now + 1600;
      g.score = Math.max(0, g.score - (TH.HINT_COST || 60));
      return g.hintId;
    }
  }
  return null;
};
TH.remaining = function (g) {
  return TH.LEVELS[g.level].diffs.length - TH.foundCount(g);
};
TH.accuracy = function (g) {
  return g.clicks ? Math.round(100 * g.hits / g.clicks) : 100;
};
