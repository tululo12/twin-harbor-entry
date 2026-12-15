const cv=document.getElementById('game'),ctx=cv.getContext('2d');
function rr(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function circ(x,y,r,fill,stroke,lw){ctx.beginPath();ctx.arc(x,y,r,0,7);if(fill){ctx.fillStyle=fill;ctx.fill();}
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||6;ctx.stroke();}}
function poly(pts,fill,stroke,lw){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));
 ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||6;ctx.lineJoin='round';ctx.stroke();}}
function txt(s,x,y,size,color,align,weight){ctx.fillStyle=color;ctx.font=`${weight||900} ${size}px Arial,Helvetica,sans-serif`;
 ctx.textAlign=align||'center';ctx.textBaseline='middle';ctx.fillText(s,x,y);}
function drawScene(r,side,level){
 const L=LEVELS[level],u=r.w/484,v=r.h/500;
 const X=f=>r.x+f*r.w, Y=f=>r.y+f*r.h;
 ctx.save();rr(r.x,r.y,r.w,r.h,26);ctx.clip();
 const g=ctx.createLinearGradient(0,r.y,0,r.y+r.h*.72);
 g.addColorStop(0,L.sky[0]);g.addColorStop(1,L.sky[1]);
 ctx.fillStyle=g;ctx.fillRect(r.x,r.y,r.w,r.h*.72);
 ctx.fillStyle=L.sea;ctx.fillRect(r.x,r.y+r.h*.72,r.w,r.h*.28);
 ctx.fillStyle='#ffffff';ctx.globalAlpha=.85;
 for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(X(.08+i*.22),Y(.76+(i%2)*.07),44*u,10*v,0,0,7);ctx.fill();}
 ctx.globalAlpha=1;
 // giant sun
 circ(X(.86),Y(.17),58*u,'#ffea00',INK,7*u);
 ctx.strokeStyle='#ff8c00';ctx.lineWidth=9*u;ctx.lineCap='round';
 for(let i=0;i<8;i++){const a=i*Math.PI/4+.4;
  ctx.beginPath();ctx.moveTo(X(.86)+Math.cos(a)*66*u,Y(.17)+Math.sin(a)*66*v);
  ctx.lineTo(X(.86)+Math.cos(a)*86*u,Y(.17)+Math.sin(a)*86*v);ctx.stroke();}
 circ(X(.83),Y(.15),6*u,INK);circ(X(.89),Y(.15),6*u,INK);
 ctx.strokeStyle=INK;ctx.lineWidth=5*u;ctx.beginPath();ctx.arc(X(.86),Y(.18),24*u,.2,Math.PI-.2);ctx.stroke();
 // clouds
 ctx.fillStyle='#ffffff';
 [[.30,.10],[.58,.08]].forEach(c=>{ctx.beginPath();
  ctx.ellipse(X(c[0]),Y(c[1]),52*u,22*v,0,0,7);ctx.ellipse(X(c[0]+.07),Y(c[1]+.02),40*u,18*v,0,0,7);ctx.fill();});
 // birds: 3 vs 6, huge
 const nb=sideValue(level,'birds',side)?6:3;
 ctx.strokeStyle=INK;ctx.lineWidth=6*u;
 for(let i=0;i<nb;i++){const bx=X(.30+(i%3)*.13),by=Y(.20+Math.floor(i/3)*.09);
  ctx.beginPath();ctx.arc(bx-16*u,by,16*u,Math.PI*1.15,Math.PI*1.85);
  ctx.arc(bx+16*u,by,16*u,Math.PI*1.15,Math.PI*1.85);ctx.stroke();}
 // lighthouse giant, lamp on/off
 const lampOn=!sideValue(level,'lamp',side);
 if(lampOn){ctx.fillStyle='rgba(255,240,120,.75)';
  poly([[X(.13),Y(.30)],[X(.62),Y(.16)],[X(.62),Y(.46)]],'rgba(255,240,120,.75)');}
 poly([[X(.05),Y(.72)],[X(.09),Y(.34)],[X(.17),Y(.34)],[X(.21),Y(.72)]],'#ffffff',INK,7*u);
 ctx.fillStyle='#e63946';
 [[.40,.47],[.54,.61]].forEach(b=>{ctx.beginPath();
  ctx.moveTo(X(.085-(b[0]-.34)*.1),Y(b[0]));ctx.lineTo(X(.175+(b[0]-.34)*.1),Y(b[0]));
  ctx.lineTo(X(.185+(b[1]-.34)*.1),Y(b[1]));ctx.lineTo(X(.075-(b[1]-.34)*.1),Y(b[1]));ctx.closePath();ctx.fill();});
 poly([[X(.04),Y(.34)],[X(.13),Y(.20)],[X(.22),Y(.34)]],'#e63946',INK,7*u);
 circ(X(.13),Y(.30),30*u,lampOn?'#ffe600':'#8ecae6',INK,7*u);
 // house giant, roof red vs green
 const roof=sideValue(level,'roof',side)?'#06d6a0':'#ef476f';
 ctx.fillStyle='#fff8e7';ctx.strokeStyle=INK;ctx.lineWidth=7*u;
 rr(X(.26),Y(.52),150*u,100*v,8);ctx.fill();ctx.stroke();
 poly([[X(.22),Y(.54)],[X(.38),Y(.36)],[X(.54),Y(.54)]],roof,INK,8*u);
 circ(X(.38),Y(.62),27*u,'#ffd166',INK,6*u);
 ctx.strokeStyle=INK;ctx.lineWidth=5*u;
 ctx.beginPath();ctx.moveTo(X(.38)-27*u,Y(.62));ctx.lineTo(X(.38)+27*u,Y(.62));
 ctx.moveTo(X(.38),Y(.62)-27*v);ctx.lineTo(X(.38),Y(.62)+27*v);ctx.stroke();
 // dock
 ctx.fillStyle='#b5651d';ctx.fillRect(r.x,Y(.70),r.w,16*v);
 ctx.strokeStyle=INK;ctx.lineWidth=5*u;ctx.strokeRect(r.x,Y(.70),r.w,16*v);
 // sailboat huge, sail yellow vs purple, flag present/absent
 const sail=sideValue(level,'sail',side)?'#8338ec':'#ffea00';
 ctx.strokeStyle=INK;ctx.lineWidth=9*u;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(X(.72),Y(.72));ctx.lineTo(X(.72),Y(.14));ctx.stroke();
 poly([[X(.72),Y(.16)],[X(.72),Y(.66)],[X(.94),Y(.66)]],sail,INK,8*u);
 poly([[X(.70),Y(.24)],[X(.70),Y(.66)],[X(.52),Y(.66)]],'#ffffff',INK,7*u);
 if(!sideValue(level,'flag',side))
  poly([[X(.72),Y(.14)],[X(.88),Y(.19)],[X(.72),Y(.25)]],'#ef476f',INK,6*u);
 poly([[X(.50),Y(.72)],[X(.96),Y(.72)],[X(.88),Y(.84)],[X(.58),Y(.84)]],'#4cc9f0',INK,8*u);
 [.62,.72,.82].forEach(f=>circ(X(f),Y(.78),11*u,'#ffffff',INK,4*u));
 // anchor
 ctx.strokeStyle=INK;ctx.lineWidth=8*u;
 ctx.beginPath();ctx.moveTo(X(.93),Y(.48));ctx.lineTo(X(.93),Y(.66));
 ctx.arc(X(.93),Y(.60),26*u,.15*Math.PI,.85*Math.PI);ctx.stroke();
 circ(X(.93),Y(.45),12*u,null,INK,6*u);
 // fish present/absent, giant orange
 if(!sideValue(level,'fish',side)){
  ctx.save();ctx.translate(X(.20),Y(.86));ctx.rotate(-.35);
  ctx.fillStyle='#ff8500';ctx.strokeStyle=INK;ctx.lineWidth=6*u;
  ctx.beginPath();ctx.ellipse(0,0,72*u,34*v,0,0,7);ctx.fill();ctx.stroke();
  poly([[-66*u,0],[-104*u,-36*v],[-104*u,36*v]],'#ff8500',INK,6*u);
  circ(38*u,-8*v,8*u,INK);ctx.restore();}
 // starfish
 ctx.fillStyle='#ffd166';ctx.strokeStyle=INK;ctx.lineWidth=5*u;ctx.beginPath();
 for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rad=i%2?18:42;
  const px=X(.42)+Math.cos(a)*rad*u,py=Y(.90)+Math.sin(a)*rad*v;
  i?ctx.lineTo(px,py):ctx.moveTo(px,py);}
 ctx.closePath();ctx.fill();ctx.stroke();
 // buoy red vs blue giant
 const buoy=sideValue(level,'buoy',side)?'#4361ee':'#ef476f';
 circ(X(.88),Y(.88),40*u,buoy,INK,8*u);
 circ(X(.88),Y(.88),20*u,'#ffffff',INK,5*u);
 ctx.restore();
 rr(r.x,r.y,r.w,r.h,26);ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.stroke();
}
function ringDiff(r,i,color,dash){const d=DIFFS[i];
 ctx.save();ctx.strokeStyle=color;ctx.lineWidth=9;ctx.setLineDash(dash||[]);
 ctx.beginPath();ctx.arc(r.x+d.x*r.w,r.y+d.y*r.h,d.r*r.w*.82,0,7);ctx.stroke();ctx.restore();}
