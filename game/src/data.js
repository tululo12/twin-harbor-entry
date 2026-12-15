// TWIN HARBOR v2 — level data. Coordinates are panel-normalised (0..1).
window.TH = window.TH || {};
TH.LEVELS = [
  { name: "SUNNY HARBOR", time: 90, diffs: [
    { id:"sail",  x:0.52, y:0.52, r:0.16, label:"Sail colour" },
    { id:"roof",  x:0.78, y:0.46, r:0.14, label:"Roof colour" },
    { id:"lamp",  x:0.16, y:0.30, r:0.11, label:"Lighthouse lamp" },
    { id:"fish",  x:0.70, y:0.86, r:0.13, label:"Jumping fish" },
    { id:"birds", x:0.38, y:0.14, r:0.14, label:"Bird flock" },
    { id:"flag",  x:0.16, y:0.10, r:0.10, label:"Tower flag" },
    { id:"buoy",  x:0.90, y:0.84, r:0.11, label:"Buoy colour" }
  ]},
  { name: "MARKET MORNING", time: 85, diffs: [
    { id:"sail",  x:0.52, y:0.52, r:0.16, label:"Sail colour" },
    { id:"roof",  x:0.78, y:0.46, r:0.14, label:"Roof colour" },
    { id:"lamp",  x:0.16, y:0.30, r:0.11, label:"Lighthouse lamp" },
    { id:"fish",  x:0.30, y:0.88, r:0.13, label:"Jumping fish" },
    { id:"birds", x:0.62, y:0.12, r:0.14, label:"Bird flock" },
    { id:"flag",  x:0.16, y:0.10, r:0.10, label:"Tower flag" },
    { id:"buoy",  x:0.90, y:0.84, r:0.11, label:"Buoy colour" }
  ]},
  { name: "GOLDEN FESTIVAL", time: 80, diffs: [
    { id:"sail",  x:0.52, y:0.52, r:0.16, label:"Sail colour" },
    { id:"roof",  x:0.78, y:0.46, r:0.14, label:"Roof colour" },
    { id:"lamp",  x:0.16, y:0.30, r:0.11, label:"Lighthouse lamp" },
    { id:"fish",  x:0.70, y:0.86, r:0.13, label:"Jumping fish" },
    { id:"birds", x:0.38, y:0.14, r:0.14, label:"Bird flock" },
    { id:"flag",  x:0.52, y:0.16, r:0.10, label:"Mast flag" },
    { id:"buoy",  x:0.12, y:0.86, r:0.11, label:"Buoy colour" }
  ]}
];
TH.PANELS = [ {x:14,y:96,w:488,h:452}, {x:522,y:96,w:488,h:452} ];
TH.TOTAL_DIFFS = 7;
TH.HINT_COST = 60;
