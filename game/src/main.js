let last=performance.now();
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;
 if(!shotParam)tick(dt);draw();requestAnimationFrame(frame);}
draw();requestAnimationFrame(frame);
// TWIN HARBOR v4 boot
