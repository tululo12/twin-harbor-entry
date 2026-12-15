// TWIN HARBOR — data: palette, layout, difference catalogue, levels.
// Coordinates for differences are panel-normalised (0..1 across, 0..1 down).
(function (global) {
  "use strict";

  var PALETTE = {
    paper: "#fffef6",
    cream: "#fff9e8",
    skyTop: "#f8feff",
    skyBot: "#eef9ff",
    seaTop: "#e9fbf9",
    seaBot: "#e2fafb",
    sand: "#fff0c4",
    ink: "#4678ab",
    coral: "#ffbca9",
    coralSoft: "#ffc4b2",
    sunny: "#ffe98a",
    sunnySoft: "#ffe98a",
    mint: "#bdf3d2",
    skyBlue: "#bce6ff",
    lavender: "#ded2ff",
    pink: "#ffd6ea",
    white: "#ffffff"
  };

  var LAYOUT = {
    width: 1024,
    height: 640,
    panelY: 132,
    panelH: 452,
    panelW: 492,
    leftX: 14,
    rightX: 518
  };

  // Every difference the renderer knows how to flip on the right twin.
  // x,y = centre of the changed element; r = click radius (panel units).
  var DIFFS = {
    sail:    { x: 0.46, y: 0.47, r: 0.16, label: "Sail colour" },
    flag:    { x: 0.19, y: 0.07, r: 0.11, label: "Lighthouse flag" },
    lamp:    { x: 0.155, y: 0.25, r: 0.11, label: "Lighthouse lamp" },
    fish:    { x: 0.73, y: 0.80, r: 0.13, label: "Jumping fish" },
    roof:    { x: 0.74, y: 0.52, r: 0.14, label: "House roof" },
    birds:   { x: 0.50, y: 0.13, r: 0.15, label: "Bird flock" },
    buoy:    { x: 0.90, y: 0.79, r: 0.11, label: "Buoy colour" },
    sun:     { x: 0.85, y: 0.17, r: 0.15, label: "Sun and moon" },
    cloud:   { x: 0.34, y: 0.15, r: 0.15, label: "Cloud shape" },
    hull:    { x: 0.46, y: 0.74, r: 0.15, label: "Boat hull" },
    door:    { x: 0.74, y: 0.66, r: 0.11, label: "House door" },
    stripe:  { x: 0.155, y: 0.52, r: 0.12, label: "Lighthouse stripe" },
    window:  { x: 0.62, y: 0.60, r: 0.11, label: "House window" },
    kite:    { x: 0.63, y: 0.20, r: 0.12, label: "Kite" }
  };

  var LEVELS = [
    ["sail", "flag", "lamp", "fish", "roof", "birds", "buoy"],
    ["sun", "cloud", "hull", "door", "stripe", "kite", "window"],
    ["sail", "sun", "fish", "birds", "door", "buoy", "kite"]
  ];

  var RULES = {
    secondsPerLevel: 90,
    hearts: 3,
    pointsPerFind: 150,
    hintPenalty: 60,
    wrongPenalty: 25,
    timeBonusPerSecond: 5
  };

  var DATA = { PALETTE: PALETTE, LAYOUT: LAYOUT, DIFFS: DIFFS, LEVELS: LEVELS, RULES: RULES };
  global.TH_DATA = DATA;
  if (typeof module !== "undefined" && module.exports) module.exports = DATA;
})(typeof window !== "undefined" ? window : globalThis);
