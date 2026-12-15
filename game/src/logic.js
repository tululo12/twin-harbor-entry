'use strict';
/* TWIN HARBOR v3 — logika murni (tanpa canvas) agar bisa di-playtest headless. */
window.TH = window.TH || {};
TH.Logic = (function () {
  var TIME_LIMIT = 90, HEARTS = 3, HINT_COST = 60, HIT_SCORE = 100;
  function newState() {
    return {
      screen: 'cover', level: 1, score: 0, hearts: HEARTS,
      timeLeft: TIME_LIMIT, found: {}, foundCount: 0,
      hintType: null, hintUntil: 0, wrongMarks: [], shakeUntil: 0,
      defeatReason: null, lastBonus: 0, elapsed: 0, shotMode: false
    };
  }
  function levelDiffs(level) { return TH.LEVELS[level - 1].diffs.slice(); }
  function resetLevel(s, keepScore) {
    s.hearts = HEARTS; s.timeLeft = TIME_LIMIT; s.found = {};
    s.foundCount = 0; s.hintType = null; s.wrongMarks = [];
    s.defeatReason = null; s.lastBonus = 0;
    if (!keepScore) s.score = 0;
    return s;
  }
  function startGame(s) { s.level = 1; resetLevel(s, false); s.screen = 'play'; return s; }
  function retry(s) { resetLevel(s, true); s.screen = 'play'; return s; }
  /* Klik pada koordinat lokal panel (sama untuk panel kiri/kanan).
     Mengembalikan 'hit' | 'miss' | 'already' | 'ignored'. */
  function clickPanel(s, lx, ly, now) {
    if (s.screen !== 'play') return 'ignored';
    var diffs = levelDiffs(s.level), best = null, bestD = 1e9, i, t, d;
    for (i = 0; i < diffs.length; i++) {
      t = TH.TYPES[diffs[i]];
      d = Math.hypot(lx - t.x, ly - t.y);
      if (d <= t.r * 1.18 && d < bestD) { bestD = d; best = diffs[i]; }
    }
    if (best) {
      if (s.found[best]) return 'already';
      s.found[best] = true; s.foundCount++;
      s.score += HIT_SCORE;
      if (s.hintType === best) s.hintType = null;
      if (s.foundCount >= diffs.length) {
        s.lastBonus = Math.ceil(s.timeLeft) * 5;
        s.score += s.lastBonus;
        s.screen = 'victory';
      }
      return 'hit';
    }
    s.hearts--;
    s.wrongMarks.push({ x: lx, y: ly, until: (now || 0) + 900 });
    s.shakeUntil = (now || 0) + 350;
    if (s.hearts <= 0) { s.screen = 'defeat'; s.defeatReason = 'hearts'; }
    return 'miss';
  }
  function hint(s, now) {
    if (s.screen !== 'play') return null;
    var diffs = levelDiffs(s.level), i;
    for (i = 0; i < diffs.length; i++) {
      if (!s.found[diffs[i]]) {
        s.hintType = diffs[i];
        s.hintUntil = (now || 0) + 2600;
        s.score = Math.max(0, s.score - HINT_COST);
        return s.hintType;
      }
    }
    return null;
  }
  function tick(s, dtSec) {
    if (s.screen !== 'play' || s.shotMode) return s;
    s.elapsed += dtSec;
    s.timeLeft -= dtSec;
    if (s.timeLeft <= 0) {
      s.timeLeft = 0; s.screen = 'defeat'; s.defeatReason = 'time';
    }
    return s;
  }
  function advance(s) { /* Enter pada victory: level berikut / tamat ke cover */
    if (s.screen !== 'victory') return s;
    if (s.level >= TH.LEVELS.length) { s.screen = 'cover'; s.level = 1; }
    else { s.level++; resetLevel(s, true); s.screen = 'play'; }
    return s;
  }
  function pressEnter(s) {
    if (s.screen === 'cover') return startGame(s);
    if (s.screen === 'victory') return advance(s);
    if (s.screen === 'defeat') return retry(s);
    return s;
  }
  return { newState: newState, levelDiffs: levelDiffs, resetLevel: resetLevel,
           startGame: startGame, retry: retry, clickPanel: clickPanel,
           hint: hint, tick: tick, advance: advance, pressEnter: pressEnter,
           TIME_LIMIT: TIME_LIMIT, HEARTS: HEARTS, HINT_COST: HINT_COST };
})();
