cv.addEventListener('pointerdown',e=>{
 const b=cv.getBoundingClientRect();
 clickAt((e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height);});
addEventListener('keydown',e=>{
 if(e.key==='Enter')clickAt(512,320);
 else if(e.key==='h'||e.key==='H')useHint();
 else if(e.key==='r'||e.key==='R'){if(G.screen==='play')resetLevel();}});
// keyboard + pointer only; no external assets
