// Boot + frame loop.
(function () {
  var canvas = document.getElementById("game");
  var c = canvas.getContext("2d");
  var g = TH.newGame();
  var shot = new URLSearchParams(location.search).get("shot");
  window.__thGame = g;
  if (shot) TH.applyShot(g, shot);
  TH.bindInput(canvas, g, function(){ return performance.now(); });
  var last = performance.now();
  function frame(now){
    var dt = Math.min(0.05, (now-last)/1000); last = now;
    if (!shot) TH.tick(g, dt); // presets freeze the clock honestly
    if (g.screen==="cover") TH.drawCover(c,g,now);
    else if (g.screen==="play") TH.drawPlay(c,g,now);
    else if (g.screen==="victory") TH.drawVictory(c,g,now);
    else TH.drawDefeat(c,g,now);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
