// TWIN HARBOR v4 — bold saturated twin panels, giant difference actors.
const W=1024,H=640;
const DIFFS=[
 {id:'sail', x:.72,y:.42,r:.17,label:'sail colour'},
 {id:'roof', x:.38,y:.48,r:.16,label:'roof colour'},
 {id:'lamp', x:.13,y:.30,r:.15,label:'lighthouse lamp'},
 {id:'fish', x:.20,y:.86,r:.15,label:'jumping fish'},
 {id:'birds',x:.45,y:.14,r:.16,label:'bird flock'},
 {id:'flag', x:.72,y:.16,r:.13,label:'mast flag'},
 {id:'buoy', x:.88,y:.84,r:.13,label:'buoy colour'},
];
const LEVELS=[
 {name:'SUNNY DOCK', sky:['#fff3a6','#ffe66d'], sea:'#2ec4b6', flip:[]},
 {name:'CORAL BAY', sky:['#ffe8a3','#ffb347'], sea:'#48cae4', flip:['sail','lamp','buoy']},
 {name:'GOLDEN PIER',sky:['#fff7ae','#ffcf56'], sea:'#2ec4b6', flip:['roof','fish','flag','birds']},
];
const INK='#0b2a4a';
function sideValue(level,id,side){ // side 0 left,1 right; returns variant bool
  const base = side===1;
  return LEVELS[level].flip.includes(id) ? !base : base;
}
