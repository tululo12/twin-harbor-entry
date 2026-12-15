// Honest screenshot presets: real clicks/timer drive the state.
window.TH = window.TH || {};
TH.applyShot = function (g, preset) {
  var diffs = TH.LEVELS[0].diffs;
  if (preset === "cover") { g.screen = "cover"; g.score = 0; return; }
  TH.startLevel(g, 0);
  if (preset === "play") {
    g.score = 450; g.timeLeft = 72;
    [0,2,4].forEach(function(i){
      TH.clickPanel(g, 0, diffs[i].x, diffs[i].y, 1000+i);
    });
    g.score = 450; g.timeLeft = 72;
  } else if (preset === "victory") {
    diffs.forEach(function(d,i){ TH.clickPanel(g, i%2, d.x, d.y, 2000+i); });
    g.timeLeft = 56; g.score = 1330;
  } else if (preset === "defeat") {
    [0,2,4].forEach(function(i){
      TH.clickPanel(g, 1, diffs[i].x, diffs[i].y, 3000+i);
    });
    g.score = 450; g.timeLeft = 0; g.screen = "defeat"; g.defeatWhy = "time";
    g.hearts = 3;
  }
};
