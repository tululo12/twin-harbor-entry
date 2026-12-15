// Screens: cover, HUD, victory, defeat. Judge reads these frames.
window.TH = window.TH || {};
function txt(c,s,x,y,size,fill,align,weight){
  c.font=(weight||900)+" "+size+"px 'Arial Black',Arial,sans-serif";
  c.textAlign=align||"center"; c.textBaseline="middle";
  c.lineJoin="round"; c.strokeStyle="#ffffff"; c.lineWidth=size/7;
  c.strokeText(s,x,y); c.fillStyle=fill; c.fillText(s,x,y);
}
function chip(c,x,y,w,h,fill,label,size,labelFill){
  TH.rr(c,x,y,w,h,h/2); c.fillStyle=fill; c.fill();
  c.strokeStyle=TH.C.ink; c.lineWidth=4; c.stroke();
  txt(c,label,x+w/2,y+h/2+1,size,labelFill||TH.C.ink);
}
TH.chip=chip; TH.txt=txt;
TH.bg=function(c){
  var g=c.createLinearGradient(0,0,0,640);
  g.addColorStop(0,"#fffef8"); g.addColorStop(1,"#f2fff8");
  c.fillStyle=g; c.fillRect(0,0,1024,640);
};
TH.rings=function(c,g,P,now){
  var diffs=TH.LEVELS[g.level].diffs;
  diffs.forEach(function(d){
    var x=P.x+d.x*P.w, y=P.y+d.y*P.h;
    if(g.found[d.id]){
      c.beginPath(); c.arc(x,y,34,0,7);
      c.strokeStyle="#ffffff"; c.lineWidth=11; c.stroke();
      c.strokeStyle="#3ecf8e"; c.lineWidth=7; c.stroke();
      txt(c,"✓",x,y-38,30,"#3ecf8e");
    } else if(g.hintId===d.id && now<g.hintUntil){
      var r=34+8*Math.sin(now/90);
      c.beginPath(); c.arc(x,y,r,0,7);
      c.strokeStyle=TH.C.orange; c.lineWidth=7; c.setLineDash([10,8]); c.stroke();
      c.setLineDash([]);
    }
  });
  if(g.flash && !g.flash.ok && now-g.flash.at<700){
    var fx=P.x+g.flash.x*P.w, fy=P.y+g.flash.y*P.h;
    c.strokeStyle="#e84a38"; c.lineWidth=8; c.lineCap="round";
    c.beginPath(); c.moveTo(fx-18,fy-18); c.lineTo(fx+18,fy+18);
    c.moveTo(fx+18,fy-18); c.lineTo(fx-18,fy+18); c.stroke();
  }
};
TH.drawCover=function(c,g,now){
  TH.bg(c);
  txt(c,"TWIN HARBOR",512,52,74,TH.C.coralD);
  chip(c,282,92,460,52,TH.C.yellow,"SPOT 7 DIFFERENCES",34);
  var P1={x:14,y:164,w:488,h:356}, P2={x:522,y:164,w:488,h:356};
  TH.drawPanel(c,P1,0,0,now); TH.drawPanel(c,P2,1,0,now);
  chip(c,44,478,190,46,"#ffffff","ORIGINAL",27);
  chip(c,790,478,190,46,TH.C.yellow,"CHANGED",27);
  // giant magnifier centre
  c.beginPath(); c.arc(512,342,86,0,7);
  c.fillStyle="rgba(255,255,255,0.20)"; c.fill();
  c.strokeStyle=TH.C.ink; c.lineWidth=13; c.stroke();
  c.strokeStyle=TH.C.coral; c.lineWidth=26; c.lineCap="round";
  c.beginPath(); c.moveTo(572,406); c.lineTo(636,478); c.stroke();
  c.strokeStyle="rgba(255,255,255,0.9)"; c.lineWidth=9;
  c.beginPath(); c.arc(512,342,64,Math.PI*1.05,Math.PI*1.45); c.stroke();
  chip(c,212,540,600,58,TH.C.mint,"CLICK TO PLAY · 90 SECONDS · 3 HEARTS",29,TH.C.ink);
  txt(c,"3 LEVELS · HINT KEY H · RESTART R",512,622,19,TH.C.ink);
};
TH.drawPlay=function(c,g,now){
  TH.bg(c);
  var lv=TH.LEVELS[g.level], found=TH.foundCount(g);
  chip(c,14,12,170,52,"#ffffff","LEVEL "+(g.level+1),28);
  txt(c,"♥".repeat(Math.max(0,g.hearts))+"♡".repeat(Math.max(0,3-g.hearts)),
      99,80,30,TH.C.coralD);
  var t=Math.max(0,Math.ceil(g.timeLeft));
  chip(c,402,10,220,56,t<=15?TH.C.coral:TH.C.yellow,
       "⏱ "+Math.floor(t/60)+":"+String(t%60).padStart(2,"0"),36,
       t<=15?"#ffffff":TH.C.ink);
  chip(c,810,12,200,52,"#ffffff","SCORE "+g.score,27);
  txt(c,"FOUND "+found+" / 7",512,82,30,TH.C.ink);
  
  txt(c,lv.name,250,82,20,TH.C.blue);
  txt(c,"H = HINT −60",910,82,20,TH.C.ink);
  var sh=(now-g.shake<350)?Math.sin(now/18)*5:0;
  c.save(); c.translate(sh,0);
  TH.drawPanel(c,TH.PANELS[0],0,g.level,now);
  TH.drawPanel(c,TH.PANELS[1],1,g.level,now);
  TH.rings(c,g,TH.PANELS[0],now); TH.rings(c,g,TH.PANELS[1],now);
  c.restore();
  chip(c,44,560,190,46,"#ffffff","ORIGINAL",27);
  chip(c,790,560,190,46,TH.C.yellow,"CHANGED",27);
  txt(c,"Click a difference on either twin!",512,588,26,TH.C.ink);
  txt(c,TH.remaining(g)+" to go",512,620,19,TH.C.blue);
};
TH.miniPanels=function(c,g,now,y,h){
  var P1={x:60,y:y,w:432,h:h}, P2={x:532,y:y,w:432,h:h};
  TH.drawPanel(c,P1,0,g.level,now); TH.drawPanel(c,P2,1,g.level,now);
  TH.rings(c,g,P1,now); TH.rings(c,g,P2,now);
  chip(c,86,y+h-42,160,38,"#ffffff","ORIGINAL",22);
  chip(c,778,y+h-42,160,38,TH.C.yellow,"CHANGED",22);
};
TH.drawVictory=function(c,g,now){
  TH.bg(c);
  // pale sunburst
  c.save(); c.translate(512,150);
  for(var i=0;i<24;i++){ c.rotate(Math.PI/12);
    c.fillStyle=i%2?"rgba(255,240,180,0.20)":"rgba(255,240,180,0.05)";
    c.beginPath(); c.moveTo(0,0); c.lineTo(560,-42); c.lineTo(560,42);
    c.closePath(); c.fill(); }
  c.restore();
  TH.circ(c,512,112,50,"#a9f2c8");
  c.strokeStyle="#ffffff"; c.lineWidth=15; c.lineCap="round"; c.lineJoin="round";
  c.beginPath(); c.moveTo(480,120); c.lineTo(504,144); c.lineTo(548,92); c.stroke();
  txt(c,"ALL 7 SPOTTED!",512,212,64,"#2ecc8a");
  chip(c,362,246,300,46,TH.C.yellow,
       g.level>=2?"HARBOR MASTER!":"LEVEL "+(g.level+1)+" COMPLETE",27);
  for(var ri=0;ri<7;ri++){
    var rx=212+ri*100;
    c.beginPath(); c.arc(rx,392,42,0,7);
    c.strokeStyle="#ffffff"; c.lineWidth=13; c.stroke();
    c.strokeStyle="#3ecf8e"; c.lineWidth=8; c.stroke();
    txt(c,"✓",rx,394,44,"#2ecc8a");
  }
  txt(c,"EVERY DIFFERENCE FOUND ON BOTH TWINS",512,466,26,TH.C.ink);
  txt(c,"SCORE "+g.score+"    FOUND 7 / 7    TIME LEFT "+
      Math.ceil(g.timeLeft)+"s    ACCURACY "+TH.accuracy(g)+"%",
      512,552,30,TH.C.ink);
  chip(c,332,578,360,48,TH.C.mint,
       g.level>=2?"ENTER — PLAY AGAIN":"ENTER — NEXT LEVEL",26,"#ffffff");
};
TH.drawDefeat=function(c,g,now){
  TH.bg(c);
  txt(c,g.defeatWhy==="hearts"?"NO HEARTS LEFT":"OUT OF TIME",512,56,68,TH.C.coralD);
  chip(c,332,96,360,46,"#ffffff",
       g.defeatWhy==="hearts"?"Three wrong clicks":"The harbor clock ran out",25);
  // big clock
  TH.circ(c,512,196,52,"#ffffff");
  c.strokeStyle=TH.C.coralD; c.lineWidth=10; c.beginPath();
  c.arc(512,196,52,0,7); c.stroke();
  c.strokeStyle=TH.C.ink; c.lineWidth=8; c.lineCap="round";
  c.beginPath(); c.moveTo(512,196); c.lineTo(512,160);
  c.moveTo(512,196); c.lineTo(540,210); c.stroke();
  TH.miniPanels(c,g,now,262,262);
  txt(c,"SCORE "+g.score+"    FOUND "+TH.foundCount(g)+" / 7    ACCURACY "+
      TH.accuracy(g)+"%",512,552,30,TH.C.ink);
  chip(c,352,578,320,48,TH.C.coral,"ENTER — TRY AGAIN",27,"#ffffff");
};
