// TWIN HARBOR — pure game logic (no DOM). Testable headless in Node.
(function (global) {
  "use strict";
  var DATA = global.TH_DATA || (typeof require !== "undefined" ? require("./data.js") : null);

  function createGame() {
    return {
      screen: "cover", // cover | play | victory | defeat
      level: 1,
      score: 0,
      hearts: DATA.RULES.hearts,
      timeLeft: DATA.RULES.secondsPerLevel,
      elapsed: 0,
      found: {},       // diffId -> true
      clicks: 0,
      correctClicks: 0,
      hintsUsed: 0,
      hintId: null,
      hintUntil: 0,
      shakeUntil: 0,
      lastWrong: null, // {side,x,y,at}
      defeatReason: null,
      finalStats: null,
      now: 0
    };
  }

  function activeDiffs(state) {
    return DATA.LEVELS[Math.min(state.level, DATA.LEVELS.length) - 1];
  }
  function foundCount(state) {
    return activeDiffs(state).filter(function (id) { return state.found[id]; }).length;
  }

  function startLevel(state, level) {
    state.level = level;
    state.screen = "play";
    state.hearts = DATA.RULES.hearts;
    state.timeLeft = DATA.RULES.secondsPerLevel;
    state.elapsed = 0;
    state.found = {};
    state.hintId = null;
    state.defeatReason = null;
    return state;
  }
  function startGame(state) {
    state.score = 0; state.clicks = 0; state.correctClicks = 0; state.hintsUsed = 0;
    return startLevel(state, 1);
  }

  function stats(state) {
    return {
      level: state.level,
      score: state.score,
      found: foundCount(state),
      total: activeDiffs(state).length,
      timeUsed: Math.round(state.elapsed),
      timeLeft: Math.max(0, Math.ceil(state.timeLeft)),
      accuracy: state.clicks ? Math.round((state.correctClicks / state.clicks) * 100) : 100,
      hearts: state.hearts,
      hintsUsed: state.hintsUsed
    };
  }

  function finishVictory(state) {
    state.score += Math.ceil(state.timeLeft) * DATA.RULES.timeBonusPerSecond;
    state.screen = "victory";
    state.finalStats = stats(state);
  }
  function finishDefeat(state, reason) {
    state.screen = "defeat";
    state.defeatReason = reason; // "time" | "hearts"
    state.finalStats = stats(state);
  }

  // Click in panel-normalised coords; side is "left" or "right" (either twin counts).
  function clickAt(state, side, nx, ny) {
    if (state.screen !== "play") return { result: "ignored" };
    state.clicks += 1;
    var ids = activeDiffs(state);
    for (var i = 0; i < ids.length; i++) {
      var id = ids[i], d = DATA.DIFFS[id];
      if (state.found[id]) continue;
      var dx = (nx - d.x) * 1.09, dy = ny - d.y; // panels are slightly wider than tall
      if (Math.sqrt(dx * dx + dy * dy) <= d.r) {
        state.found[id] = true;
        state.correctClicks += 1;
        state.score += DATA.RULES.pointsPerFind;
        if (state.hintId === id) state.hintId = null;
        if (foundCount(state) === ids.length) finishVictory(state);
        return { result: "found", id: id, label: d.label };
      }
    }
    state.hearts -= 1;
    state.score = Math.max(0, state.score - DATA.RULES.wrongPenalty);
    state.shakeUntil = state.now + 0.45;
    state.lastWrong = { side: side, x: nx, y: ny, at: state.now };
    if (state.hearts <= 0) finishDefeat(state, "hearts");
    return { result: "wrong", hearts: state.hearts };
  }

  function useHint(state) {
    if (state.screen !== "play") return null;
    var remaining = activeDiffs(state).filter(function (id) { return !state.found[id]; });
    if (!remaining.length) return null;
    state.hintId = remaining[0];
    state.hintUntil = state.now + 2.2;
    state.hintsUsed += 1;
    state.score = Math.max(0, state.score - DATA.RULES.hintPenalty);
    return state.hintId;
  }

  function tick(state, dt) {
    state.now += dt;
    if (state.screen !== "play") return state;
    state.elapsed += dt;
    state.timeLeft -= dt;
    if (state.hintId && state.now > state.hintUntil) state.hintId = null;
    if (state.timeLeft <= 0) { state.timeLeft = 0; finishDefeat(state, "time"); }
    return state;
  }

  function nextLevel(state) {
    if (state.level >= DATA.LEVELS.length) return startGame(state);
    return startLevel(state, state.level + 1);
  }

  var LOGIC = {
    createGame: createGame, startGame: startGame, startLevel: startLevel,
    clickAt: clickAt, useHint: useHint, tick: tick, nextLevel: nextLevel,
    activeDiffs: activeDiffs, foundCount: foundCount, stats: stats
  };
  global.TH_LOGIC = LOGIC;
  if (typeof module !== "undefined" && module.exports) module.exports = LOGIC;
})(typeof window !== "undefined" ? window : globalThis);
