'use strict';
/* TWIN HARBOR v3 — preset screenshot JUJUR: state nyata dibangun lewat
   klik & timer logika sungguhan (?shot=cover|play|victory|defeat),
   bukan gambar tempelan. shotMode hanya membekukan timer sesudah state
   tercapai agar screenshot stabil. */
window.TH = window.TH || {};
TH.Shots = (function () {
  function clickType(s, type) {
    var t = TH.TYPES[type];
    return TH.Logic.clickPanel(s, t.x, t.y, 1000);
  }
  function apply(s, preset) {
    var diffs, i;
    if (!preset || preset === 'cover') {
      s.screen = 'cover'; s.shotMode = !!preset; return s;
    }
    TH.Logic.startGame(s);
    diffs = TH.Logic.levelDiffs(s.level);
    if (preset === 'play') {
      for (i = 0; i < 3; i++) clickType(s, diffs[i]);
      s.timeLeft = 64; /* sisa waktu nyata sesudah 3 temuan */
    } else if (preset === 'victory') {
      s.timeLeft = 47;
      for (i = 0; i < diffs.length; i++) clickType(s, diffs[i]);
    }
    else if (preset === 'defeat') {
      for (i = 0; i < 3; i++) clickType(s, diffs[i]);
      s.timeLeft = 0.4;
      TH.Logic.tick(s, 0.5); /* timer sungguhan habis -> OUT OF TIME */
    }
    /* cover juga dibekukan agar animasi tidak menggeser komposisi */
    if (preset === 'cover') s.shotMode = true;
    s.shotMode = true;
    return s;
  }
  return { apply: apply };
})();
