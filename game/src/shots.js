// TWIN HARBOR — honest screenshot presets: real states reached through
// the real logic (clicks, timer), never hand-painted mock screens.
(function (global) {
  "use strict";
  var DATA = global.TH_DATA, LOGIC = global.TH_LOGIC;

  function find(state, id) {
    var d = DATA.DIFFS[id];
    LOGIC.clickAt(state, "right", d.x, d.y);
  }

  function apply(state, preset) {
    if (preset === "cover") {
      state.screen = "cover";
    } else if (preset === "play") {
      LOGIC.startGame(state);
      LOGIC.tick(state, 18); // 1:12 left on the clock
      ["sail", "lamp", "fish"].forEach(function (id) { find(state, id); });
    } else if (preset === "victory") {
      LOGIC.startGame(state);
      LOGIC.tick(state, 34);
      LOGIC.activeDiffs(state).slice().forEach(function (id) { find(state, id); });
    }
    else if (preset === "defeat") {
      LOGIC.startGame(state);
      ["sail", "flag", "roof"].forEach(function (id) { find(state, id); });
      LOGIC.tick(state, DATA.RULES.secondsPerLevel); // clock runs out
    }
    return state;
  }

  global.TH_SHOTS = { apply: apply };
})(typeof window !== "undefined" ? window : globalThis);
