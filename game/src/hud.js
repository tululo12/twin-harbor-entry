function bg(){const g=ctx.createLinearGradient(0,0,0,H);
 g.addColorStop(0,'#fff7ae');g.addColorStop(1,'#ffe29a');
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);}
function chip(s,x,y,size,fill,color){ctx.font=`900 ${size}px Arial`;const w=ctx.measureText(s).width+44;
 rr(x-w/2,y-size*.85,w,size*1.7,size*.85);ctx.fillStyle=fill;ctx.fill();
 ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.stroke();txt(s,x,y+1,size,color);}
function drawCover(){bg();
 txt('TWIN HARBOR',512,58,84,INK);
 txt('★ SPOT 7 DIFFERENCES ★',512,122,40,'#d90429');
 const rects=panelRects();
 drawScene(rects[0],0,0);drawScene(rects[1],1,0);
 // magnifier on seam, smaller, not hiding actors
 circ(512,360,74,'rgba(255,255,255,.28)',INK,14);
 ctx.strokeStyle='#d90429';ctx.lineWidth=26;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(562,414);ctx.lineTo(626,478);ctx.stroke();
 chip('ENTER — START · 3 LEVELS · 90 SECONDS · 3 HEARTS',512,604,30,'#ffffff',INK);}
function drawPlay(){bg();
 const rects=panelRects();
 ctx.save();if(G.shake)ctx.translate((Math.random()-.5)*10,(Math.random()-.5)*6);
 drawScene(rects[0],0,G.level);drawScene(rects[1],1,G.level);ctx.restore();
 G.found.forEach(i=>{ringDiff(rects[0],i,'#06d6a0');ringDiff(rects[1],i,'#06d6a0');});
 if(G.hint>=0){const p=.5+.5*Math.sin(G.t*8);
  ctx.globalAlpha=.55+.45*p;ringDiff(rects[0],G.hint,'#ff006e',[14,10]);
  ringDiff(rects[1],G.hint,'#ff006e',[14,10]);ctx.globalAlpha=1;}
 if(G.miss){ctx.strokeStyle='#d90429';ctx.lineWidth=10;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(G.miss.x-22,G.miss.y-22);ctx.lineTo(G.miss.x+22,G.miss.y+22);
  ctx.moveTo(G.miss.x+22,G.miss.y-22);ctx.lineTo(G.miss.x-22,G.miss.y+22);ctx.stroke();}
 chip(`LEVEL ${G.level+1}/3 · ${LEVELS[G.level].name}`,180,40,28,'#ffffff',INK);
 chip(`FOUND ${G.found.size}/7`,512,40,34,'#06d6a0','#ffffff');
 const mm=Math.floor(G.time/60),ss=String(Math.floor(G.time%60)).padStart(2,'0');
 chip(`${'♥'.repeat(G.hearts)}${'♡'.repeat(3-G.hearts)} ${mm}:${ss} · ${G.score}`,856,40,28,
  G.time<15?'#d90429':'#ffffff',G.time<15?'#ffffff':INK);
 txt('H — HINT (−60) · R — RESTART',512,620,22,INK);}
function drawVictory(){bg();
 ctx.save();ctx.translate(512,320);
 for(let i=0;i<24;i++){ctx.rotate(Math.PI/12);
  ctx.fillStyle=i%2?'rgba(255,209,102,.55)':'rgba(255,234,0,.35)';
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(760,-60);ctx.lineTo(760,60);ctx.fill();}
 ctx.restore();
 txt('ALL 7 SPOTTED!',512,64,76,'#008f5a');
 txt(`LEVEL ${G.level+1} COMPLETE · SCORE ${G.score}`,512,122,32,INK);
 const rects=[{x:70,y:160,w:420,h:390},{x:534,y:160,w:420,h:390}];
 drawScene(rects[0],0,G.level);drawScene(rects[1],1,G.level);
 for(let i=0;i<7;i++){ringDiff(rects[0],i,'#06d6a0');ringDiff(rects[1],i,'#06d6a0');}
 chip(G.level<2?'ENTER — NEXT LEVEL':'ENTER — PLAY AGAIN',512,600,32,'#06d6a0','#ffffff');}
function drawDefeat(){bg();
 circ(120,70,44,'#ffffff',INK,7);
 ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(120,70);ctx.lineTo(120,38);ctx.moveTo(120,70);ctx.lineTo(146,84);ctx.stroke();
 txt(G.msg||'OUT OF TIME',540,66,72,'#d90429');
 txt(`FOUND ${G.found.size}/7 · SCORE ${G.score} · MISSED ONES RINGED IN RED`,512,126,28,INK);
 const rects=[{x:70,y:160,w:420,h:390},{x:534,y:160,w:420,h:390}];
 drawScene(rects[0],0,G.level);drawScene(rects[1],1,G.level);
 for(let i=0;i<7;i++){const c=G.found.has(i)?'#06d6a0':'#d90429';
  ringDiff(rects[0],i,c,G.found.has(i)?[]:[14,9]);ringDiff(rects[1],i,c,G.found.has(i)?[]:[14,9]);}
 chip('ENTER — TRY AGAIN',512,600,32,'#d90429','#ffffff');}
function draw(){if(G.screen==='cover')drawCover();
 else if(G.screen==='play')drawPlay();
 else if(G.screen==='victory')drawVictory();
 else drawDefeat();}
