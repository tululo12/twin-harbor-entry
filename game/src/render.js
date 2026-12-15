// Scene renderer: giant twin harbor panels, saturated actors on bright sky.
window.TH = window.TH || {};
TH.C = { ink:"#2a6aa8", cream:"#fffef6", sky1:"#fbffff", sky2:"#fffef2",
  sea:"#f6fdf8", sea2:"#e8faf0", coral:"#ffd8cc", coralD:"#ffab99",
  yellow:"#fff3b0", purple:"#e6dcff", mint:"#cdf7e0", pink:"#ffe3ec",
  orange:"#ffe0b0", blue:"#d6ecff", white:"#ffffff", sand:"#fff0c2" };
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);
  c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function circ(c,x,y,r,fill){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=fill;c.fill();}
function tri(c,x1,y1,x2,y2,x3,y3,fill){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);
  c.lineTo(x3,y3);c.closePath();c.fillStyle=fill;c.fill();}
TH.rr = rr; TH.circ = circ; TH.tri = tri;

// Draw one harbor panel. variant 0 = original, 1 = changed.
// P = {x,y,w,h}; level shifts accent hues slightly.
TH.drawPanel = function (c, P, variant, level, t) {
  var C = TH.C, u = P.w / 100, v = P.h / 100;
  function X(n){ return P.x + n*u; } function Y(n){ return P.y + n*v; }
  c.save(); rr(c,P.x,P.y,P.w,P.h,26); c.clip();
  var sky = c.createLinearGradient(0,P.y,0,P.y+P.h);
  sky.addColorStop(0,C.sky1); sky.addColorStop(0.62,C.sky2); sky.addColorStop(1,"#eafff6");
  c.fillStyle = sky; c.fillRect(P.x,P.y,P.w,P.h);
  // sun, huge, top right
  var sx=X(84), sy=Y(17), sr=15*u;
  c.strokeStyle=C.orange; c.lineWidth=3.2*u; c.lineCap="round";
  for (var i=0;i<12;i++){ var a=i*Math.PI/6 + (t||0)*0.00004;
    c.beginPath(); c.moveTo(sx+Math.cos(a)*sr*1.12, sy+Math.sin(a)*sr*1.12);
    c.lineTo(sx+Math.cos(a)*sr*1.45, sy+Math.sin(a)*sr*1.45); c.stroke(); }
  circ(c,sx,sy,sr,C.yellow); circ(c,sx-4.5*u,sy-2*v,1.5*u,C.ink);
  circ(c,sx+4.5*u,sy-2*v,1.5*u,C.ink);
  c.strokeStyle=C.ink; c.lineWidth=1.4*u; c.beginPath();
  c.arc(sx,sy+2*v,5*u,0.15*Math.PI,0.85*Math.PI); c.stroke();
  circ(c,sx-8*u,sy+3.5*v,2.4*u,C.pink); circ(c,sx+8*u,sy+3.5*v,2.4*u,C.pink);
  c.strokeStyle="rgba(255,255,255,0.8)"; c.lineWidth=2*u; c.beginPath();
  c.arc(sx,sy,sr*0.82,Math.PI*1.05,Math.PI*1.5); c.stroke();
  // birds: 3 vs 6
  c.strokeStyle=C.ink; c.lineWidth=1.5*u;
  var birds = variant ? [[30,12],[40,9],[50,13],[35,19],[46,17],[56,20]]
                      : [[32,13],[43,10],[53,14]];
  if (level===1) birds = birds.map(function(b){return [b[0]+22,b[1]-2];});
  birds.forEach(function(b){ c.beginPath();
    c.arc(X(b[0])-2.6*u,Y(b[1]),2.6*u,Math.PI*1.15,Math.PI*1.85);
    c.arc(X(b[0])+2.6*u,Y(b[1]),2.6*u,Math.PI*1.15,Math.PI*1.85); c.stroke(); });
  // kite
  var kx=X(63), ky=Y(24);
  tri(c,kx,ky-11*v,kx+8*u,ky,kx,ky+11*v,C.coral);
  tri(c,kx,ky-11*v,kx-8*u,ky,kx,ky+11*v,C.mint);
  tri(c,kx,ky-11*v,kx+8*u,ky,kx-8*u,ky,C.yellow);
  c.strokeStyle=C.ink; c.lineWidth=1*u; c.beginPath();
  c.moveTo(kx,ky+11*v); c.quadraticCurveTo(kx-6*u,ky+20*v,kx-2*u,ky+28*v); c.stroke();
  // distant hills + houses
  c.fillStyle="#f2fbf4"; c.beginPath(); c.moveTo(P.x,Y(66));
  c.quadraticCurveTo(X(30),Y(48),X(58),Y(64));
  c.quadraticCurveTo(X(82),Y(50),P.x+P.w,Y(66)); c.lineTo(P.x+P.w,Y(78));
  c.lineTo(P.x,Y(78)); c.closePath(); c.fill();
  // house right, roof colour differs
  c.fillStyle="#fffaf0"; c.fillRect(X(66),Y(50),26*u,24*v);
  tri(c,X(63),Y(51),X(79),Y(36),X(95),Y(51), variant?"#5fe3b3":"#ff8f7a");
  c.fillStyle=C.blue; rr(c,X(74),Y(58),9*u,16*v,2*u); c.fill();
  c.fillStyle=C.yellow; c.fillRect(X(85),Y(56),6*u,7*v);
  c.strokeStyle=C.ink; c.lineWidth=0.9*u; c.strokeRect(X(85),Y(56),6*u,7*v);
  // house left-mid
  c.fillStyle="#fff0f6"; c.fillRect(X(26),Y(56),20*u,18*v);
  tri(c,X(24),Y(57),X(36),Y(45),X(48),Y(57),C.orange);
  c.fillStyle=C.white; c.fillRect(X(32),Y(62),7*u,8*v);
  // trees
  [[58,68],[96,70],[22,72]].forEach(function(tr){
    c.fillStyle="#c99a72"; c.fillRect(X(tr[0])-1.2*u,Y(tr[1]),2.4*u,8*v);
    circ(c,X(tr[0]),Y(tr[1])-4*v,6.5*u,C.mint);
    circ(c,X(tr[0])-4*u,Y(tr[1])-1*v,4.5*u,"#c8f7dd");
    circ(c,X(tr[0])+4*u,Y(tr[1])-1*v,4.5*u,"#c8f7dd"); });
  // lighthouse left, giant
  var lx=X(16);
  if (!variant) { // light beam only in original
    c.fillStyle="rgba(255,210,62,0.55)"; c.beginPath();
    c.moveTo(lx+4*u,Y(28)); c.lineTo(X(46),Y(20)); c.lineTo(X(46),Y(38));
    c.closePath(); c.fill(); }
  for (var s=0;s<5;s++){ c.fillStyle = s%2?C.white:C.coral;
    var wTop=7.5*u - s*0.35*u, wBot=7.5*u-(s+1)*0.35*u;
    c.beginPath(); c.moveTo(lx-wBot,Y(74)-s*8.4*v); c.lineTo(lx+wBot,Y(74)-s*8.4*v);
    c.lineTo(lx+wTop,Y(74)-(s+1)*8.4*v); c.lineTo(lx-wTop,Y(74)-(s+1)*8.4*v);
    c.closePath(); c.fill(); }
  c.fillStyle=C.ink; c.fillRect(lx-6*u,Y(30),12*u,3.4*v);
  circ(c,lx,Y(27),5.2*u, variant?"#c9d6e8":C.yellow);
  c.strokeStyle=C.ink; c.lineWidth=1.2*u; c.beginPath(); c.arc(lx,Y(27),5.2*u,0,7); c.stroke();
  tri(c,lx-7*u,Y(23),lx,Y(13),lx+7*u,Y(23),C.coralD);
  circ(c,lx,Y(52),2.6*u,C.blue); c.strokeStyle=C.white; c.stroke();
  // flag on tower (absent in changed, level 3 flag on mast instead)
  var flagHere = level===2 ? false : !variant;
  if (flagHere){ c.strokeStyle=C.ink; c.lineWidth=1.1*u; c.beginPath();
    c.moveTo(lx,Y(13)); c.lineTo(lx,Y(5)); c.stroke();
    tri(c,lx,Y(5),lx+10*u,Y(8),lx,Y(11),C.coral); }
  // sea
  var sea=c.createLinearGradient(0,Y(74),0,P.y+P.h);
  sea.addColorStop(0,C.sea); sea.addColorStop(1,C.sea2);
  c.fillStyle=sea; c.fillRect(P.x,Y(74),P.w,P.h*0.26);
  c.strokeStyle="rgba(255,255,255,0.85)"; c.lineWidth=1.6*u; c.lineCap="round";
  for (var wv=0;wv<7;wv++){ var wy=Y(79+wv*3), off=(wv%2)*9*u;
    for (var wx=0;wx<5;wx++){ c.beginPath();
      c.arc(P.x+off+wx*22*u+8*u,wy,5*u,Math.PI*1.1,Math.PI*1.9); c.stroke(); } }
  // boat centre, giant sail colour differs
  var bx=X(52), by=Y(80);
  c.strokeStyle="#b98a5e"; c.lineWidth=2.2*u; c.beginPath();
  c.moveTo(bx,by-4*v); c.lineTo(bx,Y(24)); c.stroke();
  tri(c,bx+2*u,Y(27),bx+2*u,by-6*v,bx+24*u,by-6*v, variant?"#b79cff":"#ffd93e");
  tri(c,bx-2*u,Y(34),bx-2*u,by-6*v,bx-19*u,by-6*v,C.white);
  circ(c,bx+11*u,Y(58),4.6*u,C.white); circ(c,bx+11*u,Y(58),2.6*u,C.coral);
  if (level===2 && !variant){ tri(c,bx,Y(24),bx+11*u,Y(28),bx,Y(32),C.coral); }
  if (level===2 && variant){ /* mast flag missing */ }
  c.fillStyle=C.coral; c.beginPath();
  c.moveTo(bx-27*u,by); c.lineTo(bx+27*u,by); c.lineTo(bx+19*u,by+10*v);
  c.lineTo(bx-19*u,by+10*v); c.closePath(); c.fill();
  c.fillStyle=C.white;
  [-16,-6,4,14].forEach(function(px){ circ(c,bx+px*u,by+4.6*v,2.5*u,C.white); });
  // fish jumps only in original
  var fishX = level===1 ? 30 : 70;
  if (!variant){ var fx=X(fishX), fy=Y(86);
    c.fillStyle="#ffa02e"; c.beginPath();
    c.ellipse(fx,fy,9*u,5*v,-0.5,0,7); c.fill();
    tri(c,fx-8*u,fy-3*v,fx-14*u,fy-8*v,fx-13*u,fy+3*v,C.coral);
    circ(c,fx+5*u,fy-2*v,1.5*u,C.white); circ(c,fx+5*u,fy-2*v,0.8*u,C.ink);
    c.strokeStyle=C.white; c.lineWidth=1.4*u; c.beginPath();
    c.arc(fx,Y(94),8*u,Math.PI*1.15,Math.PI*1.85); c.stroke(); }
  // buoy colour differs
  var buoyX = level===2 ? 12 : 90, ux=X(buoyX), uy=Y(86);
  tri(c,ux-6*u,uy+7*v,ux,uy-9*v,ux+6*u,uy+7*v, variant?"#4da3ff":"#ff7a66");
  c.fillStyle=C.white; c.fillRect(ux-3.6*u,uy-1*v,7.2*u,3.4*v);
  circ(c,ux,uy-10*v,2.2*u,C.yellow);
  c.restore();
  // frame + soft inner highlight
  rr(c,P.x+3,P.y+3,P.w-6,P.h-6,24);
  c.strokeStyle="rgba(255,255,255,0.65)"; c.lineWidth=3; c.stroke();
  rr(c,P.x,P.y,P.w,P.h,26); c.strokeStyle=C.ink; c.lineWidth=4; c.stroke();
};
