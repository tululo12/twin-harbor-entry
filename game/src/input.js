// Pointer + keyboard input.
window.TH = window.TH || {};
TH.bindInput = function (canvas, g, nowFn) {
  function pos(e){
    var r = canvas.getBoundingClientRect();
    var cx = (e.touches ? e.touches[0].clientX : e.clientX);
    var cy = (e.touches ? e.touches[0].clientY : e.clientY);
    return { x:(cx-r.left)*1024/r.width, y:(cy-r.top)*640/r.height };
  }
  function press(e){
    var p = pos(e), now = nowFn();
    if (g.screen === "cover") { TH.startLevel(g, 0); return; }
    if (g.screen === "victory") {
      if (g.level >= 2) { var s=g.score; Object.assign(g, TH.newGame()); }
      else TH.startLevel(g, g.level+1);
      return;
    }
    if (g.screen === "defeat") { TH.startLevel(g, g.level); return; }
    for (var i=0;i<2;i++){
      var P = TH.PANELS[i];
      if (p.x>=P.x && p.x<=P.x+P.w && p.y>=P.y && p.y<=P.y+P.h){
        TH.clickPanel(g, i, (p.x-P.x)/P.w, (p.y-P.y)/P.h, now);
        return;
      }
    }
  }
  canvas.addEventListener("mousedown", press);
  canvas.style.touchAction = "manipulation";
  canvas.addEventListener("touchstart", function(e){ e.preventDefault(); press(e); },
    { passive:false });
  window.addEventListener("keydown", function(e){
    var now = nowFn();
    if (e.key === "Enter" || e.key === " "){
      if (g.screen==="cover") TH.startLevel(g,0);
      else if (g.screen==="victory"){
        if (g.level>=2) Object.assign(g, TH.newGame());
        else TH.startLevel(g, g.level+1);
      }
      else if (g.screen==="defeat") TH.startLevel(g, g.level);
    }
    if ((e.key==="h"||e.key==="H") && g.screen==="play") TH.hint(g, now);
    if ((e.key==="r"||e.key==="R") && g.screen==="play") TH.startLevel(g, g.level);
    if (e.key==="Escape" && g.screen==="play") g.screen="cover";
  });
};
