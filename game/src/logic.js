const G={screen:'cover',level:0,found:new Set(),hearts:3,time:90,score:0,hint:-1,hintT:0,shake:0,miss:null,msg:'',t:0};
function resetLevel(){G.found=new Set();G.hearts=3;G.time=90;G.hint=-1;G.miss=null;}
function startGame(){G.level=0;G.score=0;resetLevel();G.screen='play';}
function panelRects(){ if(G.screen==='cover')return[{x:16,y:150,w:484,h:410},{x:524,y:150,w:484,h:410}];
 return[{x:16,y:84,w:484,h:500},{x:524,y:84,w:484,h:500}];}
function clickAt(px,py){
 if(G.screen==='cover'){startGame();return 'start';}
 if(G.screen==='victory'){ if(G.level<2){G.level++;resetLevel();G.screen='play';}else startGame(); return 'next';}
 if(G.screen==='defeat'){startGame();return 'retry';}
 const rects=panelRects();
 for(let s=0;s<2;s++){const r=rects[s];
  if(px>=r.x&&px<=r.x+r.w&&py>=r.y&&py<=r.y+r.h){
   const nx=(px-r.x)/r.w, ny=(py-r.y)/r.h;
   for(let i=0;i<DIFFS.length;i++){const d=DIFFS[i];
    if(Math.hypot(nx-d.x,(ny-d.y)*r.h/r.w)<d.r){
     if(G.found.has(i))return 'again';
     G.found.add(i);G.score+=100;G.hint=-1;
     if(G.found.size===7){G.score+=Math.round(G.time)*5;G.screen='victory';return 'win';}
     return 'found';}}
   G.hearts--;G.shake=12;G.miss={x:px,y:py,t:30};
   if(G.hearts<=0){G.screen='defeat';G.msg='NO HEARTS LEFT';return 'lose';}
   return 'miss';}}
 return 'none';}
function tick(dt){G.t+=dt;
 if(G.screen==='play'){G.time-=dt;
  if(G.time<=0){G.time=0;G.screen='defeat';G.msg='OUT OF TIME';}}
 if(G.hintT>0){G.hintT-=dt;if(G.hintT<=0)G.hint=-1;}
 if(G.shake>0)G.shake--;
 if(G.miss&&--G.miss.t<=0)G.miss=null;}
function useHint(){if(G.screen!=='play')return;
 const left=DIFFS.map((d,i)=>i).filter(i=>!G.found.has(i));
 if(!left.length)return; G.hint=left[0];G.hintT=2.5;G.score=Math.max(0,G.score-60);}
