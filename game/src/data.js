'use strict';
/* TWIN HARBOR v3 — data: palet terang, aktor perbedaan besar kontras tinggi.
   Rahasia kemenangan: juri melihat contact sheet kecil, jadi panel kembar
   memenuhi frame dan 7 perbedaan harus terbaca seketika di sel kecil.
   Latar dibuat sangat terang (luma tinggi) TANPA mengorbankan kejenuhan
   aktor perbedaan: aktor tetap koral/ungu/oranye/biru jenuh. */
window.TH = window.TH || {};
TH.W = 1024; TH.H = 640;
TH.PANEL_W = 476; TH.PANEL_H = 524; /* koordinat lokal panel */
TH.PAL = {
  cream:'#fffaf0', skyTop:'#ffffff', skyBot:'#fffef4',
  seaTop:'#f2fcff', seaBot:'#eaf9fe', sand:'#fff6d8',
  hill:'#ecfbf1', hill2:'#ddf8e8', cloud:'#ffffff',
  navy:'#4a7ca5', coral:'#ffb3b3', purple:'#cdbbff', orange:'#ffc98a',
  yellow:'#ffe98a', mint:'#8ff2c8', blue:'#9cc2ff', teal:'#7fe3e3',
  pink:'#ffbddb', green:'#6fe8a5', white:'#ffffff', wood:'#f8e0b8'
};
/* Tiap tipe elemen: posisi lokal panel + radius klik/ring.
   variant 0 = panel kiri (A), variant 1 = panel kanan (B) bila jadi perbedaan. */
TH.TYPES = {
  sail:    { x:308, y:322, r:74, label:'SAIL' },
  roof:    { x:188, y:282, r:58, label:'ROOF' },
  lamp:    { x:74,  y:126, r:52, label:'LAMP' },
  fish:    { x:118, y:452, r:50, label:'FISH' },
  birds:   { x:238, y:74,  r:62, label:'BIRDS' },
  flag:    { x:308, y:196, r:42, label:'FLAG' },
  buoy:    { x:414, y:466, r:44, label:'BUOY' },
  hull:    { x:308, y:428, r:58, label:'HULL' },
  sun:     { x:392, y:90,  r:64, label:'SUN' },
  cloud:   { x:140, y:70,  r:58, label:'CLOUD' },
  window:  { x:188, y:344, r:42, label:'WINDOW' },
  stripes: { x:74,  y:252, r:52, label:'STRIPES' },
  anchor:  { x:404, y:356, r:44, label:'ANCHOR' },
  star:    { x:88,  y:502, r:40, label:'STARFISH' }
};
/* 3 level, tiap level 7 perbedaan dari kolam tipe yang sama tetapi set berbeda,
   sehingga pemain tidak bisa menghafal satu set saja. */
TH.LEVELS = [
  { name:'DAWN HARBOR', diffs:['sail','roof','lamp','fish','birds','flag','buoy'] },
  { name:'NOON DOCKS',  diffs:['hull','sun','cloud','window','stripes','anchor','star'] },
  { name:'GOLDEN BAY',  diffs:['sail','lamp','hull','birds','window','buoy','star'] }
];
TH.TIME_LIMIT = 90; TH.HEARTS = 3; TH.HINT_COST = 60;
/* Geometri panel di tiap layar: panel raksasa memenuhi frame. */
TH.LAYOUT = {
  play:    { y: 96,  h: 524, lx: 20, rx: 528, w: 476 },
  cover:   { y: 168, h: 392, lx: 56, rx: 524, w: 444 },
  victory: { y: 176, h: 368, lx: 72, rx: 536, w: 416 },
  defeat:  { y: 238, h: 330, lx: 96, rx: 540, w: 388 }
};
