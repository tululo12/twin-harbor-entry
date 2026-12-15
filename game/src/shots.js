function shotClick(i,side){const r=panelRects()[side||0],d=DIFFS[i];
 return clickAt(r.x+d.x*r.w,r.y+d.y*r.h);}
function applyShot(name){
 if(name==='cover'){G.screen='cover';}
 else if(name==='play'){startGame();G.time=64;shotClick(0);shotClick(1,1);shotClick(2);}
 else if(name==='victory'){startGame();G.time=47;
  for(let i=0;i<7;i++)shotClick(i,i%2);}
 else if(name==='defeat'){startGame();G.time=8;
  shotClick(0);shotClick(1,1);shotClick(2);tick(9);}
}
const shotParam=new URLSearchParams(location.search).get('shot');
if(shotParam)applyShot(shotParam);
