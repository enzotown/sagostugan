/* Sagostugan — Kotten berättar en liten saga och barnet väljer vägen.
   Barn 4–7 år. Inga fel svar, ingen tidspress, ingen förlust.
   Sagorna är skrivna av AI (samma modell som bygger appen) och ligger färdiga här:
   ingen text skickas någonstans när barnet spelar, inget barns data lämnar enheten. */

'use strict';

/* Skolappar's snippet (index.html): a story is a round, for a teacher's class mode.
   The snippet is deferred, so the first story (started while the page loads) waits for it. */
const report = (name, value) => window.skolappar
  ? window.skolappar.event(name, value)
  : document.addEventListener('DOMContentLoaded', () => window.skolappar?.event(name, value), { once: true });

/* ---------------- sagorna ---------------- */

const SAGOR = [
  {
    id: 'stjarnan',
    titel: 'Kotten och stjärnan',
    start: 'n1',
    noder: {
      n1: {
        art: 'natt',
        text: 'Åh! En stjärna har trillat ner i gräset.',
        sager: 'Åh! En stjärna har trillat ner i gräset. Ska vi ta med den hem, eller fråga ugglan?',
        val: [
          { text: 'Ta med hem', ikon: 'hem', next: 'hem1' },
          { text: 'Fråga ugglan', ikon: 'uggla', next: 'uggla1' }
        ]
      },
      hem1: {
        art: 'hemma',
        text: 'Stjärnan lyser på kudden. Men den lyser starkast ute.',
        sager: 'Stjärnan lyser på kudden. Men den lyser starkast ute. Ska vi bära upp den i granen, eller be fågeln flyga?',
        val: [
          { text: 'Upp i granen', ikon: 'gran', next: 'gran1' },
          { text: 'Be fågeln flyga', ikon: 'fagel', next: 'fagel1' }
        ]
      },
      uggla1: {
        art: 'skog',
        text: 'Ugglan blinkar: Stjärnor hör till himlen, lilla vän.',
        sager: 'Ugglan blinkar: Stjärnor hör till himlen, lilla vän. Ska vi klättra i granen, eller be fågeln flyga?',
        val: [
          { text: 'Klättra i granen', ikon: 'gran', next: 'gran1' },
          { text: 'Be fågeln flyga', ikon: 'fagel', next: 'fagel1' }
        ]
      },
      gran1: {
        art: 'gran',
        text: 'Kotten klättrar högt. Stjärnan tindrar mellan grenarna.',
        sager: 'Kotten klättrar högt. Stjärnan tindrar mellan grenarna. Ska vi släppa upp den, eller vinka till månen först?',
        val: [
          { text: 'Släpp upp den', ikon: 'stjarna', next: 'slut1' },
          { text: 'Vinka till månen', ikon: 'mane', next: 'slut1' }
        ]
      },
      fagel1: {
        art: 'fagel',
        text: 'Fågeln tar stjärnan i näbben och flyger uppåt.',
        sager: 'Fågeln tar stjärnan i näbben och flyger uppåt. Ska vi titta upp, eller vinka?',
        val: [
          { text: 'Titta upp', ikon: 'titta', next: 'slut1' },
          { text: 'Vinka hejdå', ikon: 'vinka', next: 'slut1' }
        ]
      },
      slut1: {
        art: 'natt',
        text: 'Där satt stjärnan på himlen igen. Kotten vinkade godnatt.',
        sager: 'Där satt stjärnan på himlen igen. Kotten vinkade godnatt.',
        slut: true
      }
    }
  },

  {
    id: 'kakan',
    titel: 'Kotten bakar',
    start: 'k1',
    noder: {
      k1: {
        art: 'kok',
        text: 'Kotten vill baka en kaka. Vad ska vi ha i?',
        sager: 'Kotten vill baka en kaka. Vad ska vi ha i? Blåbär, eller choklad?',
        val: [
          { text: 'Blåbär', ikon: 'bar', next: 'bar1' },
          { text: 'Choklad', ikon: 'choklad', next: 'chok1' }
        ]
      },
      bar1: {
        art: 'kok',
        text: 'Blåbär! Kotten rör i smeten. Den blir alldeles lila.',
        sager: 'Blåbär! Kotten rör i smeten. Den blir alldeles lila. Ska vi sätta in den i ugnen, eller smaka först?',
        val: [{ text: 'In i ugnen', ikon: 'eld', next: 'ugn1' },
              { text: 'Smaka först', ikon: 'bar', next: 'ugn1' }]
      },
      chok1: {
        art: 'kok',
        text: 'Choklad! Kotten rör i smeten. Den blir mörk och blank.',
        sager: 'Choklad! Kotten rör i smeten. Den blir mörk och blank. Ska vi sätta in den i ugnen, eller smaka först?',
        val: [{ text: 'In i ugnen', ikon: 'eld', next: 'ugn1' },
              { text: 'Smaka först', ikon: 'choklad', next: 'ugn1' }]
      },
      ugn1: {
        art: 'ugn',
        text: 'Kakan puffar upp i ugnen. Det doftar gott!',
        sager: 'Kakan puffar upp i ugnen. Det doftar gott! Ska vi öppna luckan, eller vänta lite?',
        val: [{ text: 'Öppna luckan', ikon: 'lucka', next: 'slut2' },
              { text: 'Vänta lite', ikon: 'titta', next: 'slut2' }]
      },
      slut2: {
        art: 'bord',
        text: 'Kakan är klar! Kotten bjuder alla djuren på en bit.',
        sager: 'Kakan är klar! Kotten bjuder alla djuren på en bit. Vad gott!',
        slut: true
      }
    }
  },

  {
    id: 'baten',
    titel: 'Kotten och båten',
    start: 'b1',
    noder: {
      b1: {
        art: 'sjo',
        text: 'Kotten har en båt. Vart ska vi segla?',
        sager: 'Kotten har en båt. Vart ska vi segla? Till ön, eller ut på öppet hav?',
        val: [
          { text: 'Till ön', ikon: 'o', next: 'o1' },
          { text: 'Ut på havet', ikon: 'vag', next: 'hav1' }
        ]
      },
      o1: {
        art: 'o',
        text: 'Där är ön! En krabba vinkar från stranden.',
        sager: 'Där är ön! En krabba vinkar från stranden. Ska vi lägga till, eller vinka tillbaka?',
        val: [
          { text: 'Lägg till', ikon: 'ankare', next: 'slut3' },
          { text: 'Vinka tillbaka', ikon: 'vinka', next: 'slut3' }
        ]
      },
      hav1: {
        art: 'hav',
        text: 'Vågorna gungar. En delfin hoppar bredvid båten.',
        sager: 'Vågorna gungar. En delfin hoppar bredvid båten. Ska vi segla efter delfinen, eller vända hemåt?',
        val: [
          { text: 'Efter delfinen', ikon: 'delfin', next: 'slut3' },
          { text: 'Vända hemåt', ikon: 'hem', next: 'slut3' }
        ]
      },
      slut3: {
        art: 'sjo',
        text: 'Kotten seglar hem med salt i pälsen. Vilken dag!',
        sager: 'Kotten seglar hem med salt i pälsen. Vilken dag!',
        slut: true
      }
    }
  }
];

/* ---------------- tillstånd ---------------- */

const G = {
  saga: 0,
  nod: null,
  stjarnor: 0,
  last: 0,
  wave: 0,
  byt: null
};

try { G.stjarnor = parseInt(localStorage.getItem('sagostugan-stjarnor') || '0', 10) || 0; } catch (e) { G.stjarnor = 0; }

const $ = (id) => document.getElementById(id);
const txt = $('txt'), val = $('val'), cv = $('c'), ctx = cv.getContext('2d');

/* ---------------- ljud ---------------- */

let actx = null, master = null;
function audio() {
  if (!actx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) { actx = new AC(); master = actx.createGain(); master.gain.value = 0.9; master.connect(actx.destination); }
  }
  if (actx && actx.state === 'suspended') actx.resume();
  return actx;
}

let vantar = null;   /* mening som väntar på att ljudet ska låsas upp av ett tryck */

function inspelad(text) {
  /* rösten är en inspelad mp3-fil (Shipholm TTS) – saknas den är appen tyst */
  if (!text) return;
  if (window.__rost && window.__rost(text)) return;
}

function say(text) {
  if (!text) return;
  vantar = null;
  if (window.__rost && window.__rostFinns(text)) {
    /* Före första trycket vägrar iPad/iPhone starta ljudet – spara meningen
       och säg den så fort barnet rör vid skärmen i stället för att vara tyst. */
    if (!window.__rostUpplast) { vantar = text; return; }
    if (window.__rost(text)) return;
  }
  inspelad(text);
}

/* kallas av rosten.js när ljudet låsts upp av ett tryck */
window.__rostPending = function () {
  setTimeout(function () {
    const t = vantar;
    vantar = null;
    if (t) say(t);
  }, 150);
};
/* kallas om webbläsaren ändå nekade filen */
window.__rostFel = function (text) {
  if (!window.__rostUpplast) { vantar = text; return; }
  inspelad(text);
};

/* ---------------- små bilder till knapparna (ritade, inte emoji) ---------------- */

const IKONER = {
  hem: '<path d="M5 20 L20 7 L35 20" fill="none" stroke="#8a5a2b" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>' +
       '<rect x="10" y="19" width="20" height="15" rx="2.5" fill="#e9b97c"/>' +
       '<rect x="17" y="24" width="6" height="10" rx="1.5" fill="#c9705a"/>',
  uggla: '<ellipse cx="20" cy="22" rx="11" ry="13" fill="#a9825c"/>' +
       '<circle cx="15.5" cy="18" r="4.4" fill="#fff"/><circle cx="24.5" cy="18" r="4.4" fill="#fff"/>' +
       '<circle cx="15.5" cy="18" r="2" fill="#1c1408"/><circle cx="24.5" cy="18" r="2" fill="#1c1408"/>' +
       '<path d="M20 22 l-3 3 h6 z" fill="#f0a24a"/>',
  gran: '<rect x="18.4" y="27" width="3.2" height="6" rx="1" fill="#8a5a2b"/>' +
       '<path d="M20 5 L31 18 H9 Z" fill="#3f7d55"/><path d="M20 13 L34 27 H6 Z" fill="#4b8f62"/>',
  fagel: '<ellipse cx="19" cy="21" rx="12" ry="8" fill="#6f8fb5"/>' +
       '<circle cx="27" cy="16" r="5" fill="#7fa3c9"/>' +
       '<path d="M31 15 l6 2 -6 2 z" fill="#e9a63c"/>' +
       '<circle cx="28.5" cy="15" r="1.3" fill="#1c1408"/>' +
       '<path d="M13 20 q6 -8 12 -1 q-6 4 -12 1 z" fill="#587fa8"/>',
  stjarna: '<path d="M20 4 l4.6 9.8 10.8 1.4 -7.9 7.5 2 10.7 -9.5 -5.2 -9.5 5.2 2 -10.7 -7.9 -7.5 10.8 -1.4 z" fill="#f6c445"/>',
  mane: '<path d="M25 6 a14 14 0 1 0 0 28 a11 11 0 1 1 0 -28 z" fill="#f2df9a"/>',
  titta: '<ellipse cx="20" cy="20" rx="15" ry="10" fill="#fff" stroke="#4a3f39" stroke-width="2.4"/>' +
       '<circle cx="20" cy="20" r="5.4" fill="#74bf52"/><circle cx="20" cy="20" r="2.6" fill="#1c1408"/>',
  bar: '<circle cx="15" cy="24" r="6.5" fill="#4d63a8"/><circle cx="24" cy="18" r="6.5" fill="#5c74bd"/>' +
       '<circle cx="27" cy="26" r="5.5" fill="#3f5490"/>',
  choklad: '<rect x="9" y="9" width="22" height="22" rx="3" fill="#7b4a2a"/>' +
       '<path d="M20 9 v22 M9 20 h22" stroke="#5a3418" stroke-width="2"/>',
  eld: '<path d="M20 5 q9 9 9 17 a9 9 0 0 1 -18 0 q0 -6 5 -10 q1 5 4 6 q0 -7 0 -13 z" fill="#ef8f34"/>' +
       '<path d="M20 20 q4 4 4 8 a4 4 0 0 1 -8 0 q0 -4 4 -8 z" fill="#f6c445"/>',
  lucka: '<rect x="10" y="6" width="20" height="28" rx="3" fill="#d9a86a"/>' +
       '<rect x="13" y="9" width="14" height="22" rx="2" fill="#c9705a"/>' +
       '<circle cx="24" cy="20" r="1.8" fill="#f6c445"/>',
  o: '<ellipse cx="20" cy="31" rx="13" ry="5" fill="#e8d79b"/>' +
       '<path d="M20 27 v-9" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round"/>' +
       '<path d="M20 17 q-7 -3 -9 2 q7 3 9 -2 z M20 17 q7 -3 9 2 q-7 3 -9 -2 z" fill="#3f7d55"/>',
  vag: '<path d="M4 16 q6 -5 12 0 t12 0 t8 0" fill="none" stroke="#4f9ecb" stroke-width="3.2" stroke-linecap="round"/>' +
       '<path d="M4 26 q6 -5 12 0 t12 0 t8 0" fill="none" stroke="#7cc0e4" stroke-width="3.2" stroke-linecap="round"/>',
  ankare: '<circle cx="20" cy="9" r="4" fill="none" stroke="#4a3f39" stroke-width="3"/>' +
       '<path d="M20 13 v18" stroke="#4a3f39" stroke-width="3.4" stroke-linecap="round"/>' +
       '<path d="M9 22 a11 11 0 0 0 22 0" fill="none" stroke="#4a3f39" stroke-width="3.4" stroke-linecap="round"/>' +
       '<path d="M13 18 h14" stroke="#4a3f39" stroke-width="3" stroke-linecap="round"/>',
  vinka: '<rect x="14" y="16" width="12" height="16" rx="5" fill="#e6bb85"/>' +
       '<rect x="15" y="6" width="4" height="12" rx="2" fill="#e6bb85"/>' +
       '<rect x="20" y="4" width="4" height="14" rx="2" fill="#e6bb85"/>' +
       '<rect x="25" y="7" width="4" height="11" rx="2" fill="#e6bb85"/>',
  delfin: '<path d="M6 24 q10 -12 20 -6 q6 3 8 -2 q-2 9 -11 11 q-9 2 -17 -3 z" fill="#5b9fc9"/>' +
       '<path d="M17 15 l3 -8 l4 8 z" fill="#5b9fc9"/>' +
       '<circle cx="28" cy="20" r="1.4" fill="#1c1408"/>',
  bok: '<rect x="7" y="9" width="12" height="22" rx="2" fill="#ef8f34"/>' +
       '<rect x="21" y="9" width="12" height="22" rx="2" fill="#d9762a"/>' +
       '<path d="M20 9 v22" stroke="#8a5a2b" stroke-width="2"/>'
};

function ikon(namn) {
  const innehall = IKONER[namn] || IKONER.stjarna;
  return '<svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true">' + innehall + '</svg>';
}

/* ---------------- rita ---------------- */

const FARG = {
  natt: ['#2f3a58', '#5b6a91'],
  skog: ['#cfe6d8', '#e9f2df'],
  hemma: ['#f7e3c6', '#f3d3ae'],
  gran: ['#bcd9c6', '#dfeeda'],
  fagel: ['#d9e8f6', '#f0f5e6'],
  kok: ['#fbe9cf', '#f6d9b4'],
  ugn: ['#f7dfc2', '#e9c39b'],
  bord: ['#fbeed6', '#f2dcb8'],
  sjo: ['#cfe9f7', '#eef7fb'],
  o: ['#cdeaf3', '#f6f0dc'],
  hav: ['#bfe0f2', '#8fc8e6']
};

function dims() {
  const r = cv.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  cv.width = Math.max(320, Math.round(r.width * dpr));
  cv.height = Math.max(160, Math.round(r.height * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { w: r.width, h: r.height };
}

function sky(w, h, art) {
  const f = FARG[art] || FARG.skog;
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, f[0]); g.addColorStop(1, f[1]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
}

function stjarnor(w, h, n, t) {
  ctx.save();
  for (let i = 0; i < n; i++) {
    const x = ((i * 397) % 1000) / 1000 * w;
    const y = ((i * 211) % 620) / 1000 * h + 6;
    const tw = 0.55 + 0.45 * Math.sin(t / 700 + i);
    ctx.globalAlpha = tw;
    ctx.fillStyle = '#fff6c8';
    const r = 1.4 + (i % 3) * 0.7;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function gran(x, y, s, col) {
  ctx.fillStyle = '#8a5a2b';
  ctx.fillRect(x - 3 * s, y - 6 * s, 6 * s, 14 * s);
  ctx.fillStyle = col || '#3f7d55';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(x, y - (44 - i * 13) * s);
    ctx.lineTo(x - (20 - i * 3) * s, y - (14 - i * 8) * s);
    ctx.lineTo(x + (20 - i * 3) * s, y - (14 - i * 8) * s);
    ctx.closePath(); ctx.fill();
  }
}

function hus(x, y, s) {
  ctx.fillStyle = '#e9b97c';
  ctx.fillRect(x - 26 * s, y - 22 * s, 52 * s, 26 * s);
  ctx.fillStyle = '#c9705a';
  ctx.beginPath();
  ctx.moveTo(x - 32 * s, y - 22 * s); ctx.lineTo(x, y - 44 * s); ctx.lineTo(x + 32 * s, y - 22 * s);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a5a2b';
  ctx.fillRect(x - 5 * s, y - 12 * s, 10 * s, 16 * s);
  ctx.fillStyle = '#fff3c4';
  ctx.fillRect(x + 10 * s, y - 17 * s, 9 * s, 9 * s);
}

function backe(w, h, col, y) {
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.quadraticCurveTo(w * 0.3, y, w * 0.62, y + h * 0.03);
  ctx.quadraticCurveTo(w * 0.85, y + h * 0.06, w, y + h * 0.02);
  ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
}

function vatten(w, h, t, y) {
  ctx.fillStyle = '#7cc0e4';
  ctx.fillRect(0, y, w, h - y);
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    const yy = y + 10 + i * (h - y) / 6;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 12) {
      const dy = Math.sin(x / 38 + t / 520 + i) * 2.4;
      x === 0 ? ctx.moveTo(x, yy + dy) : ctx.lineTo(x, yy + dy);
    }
    ctx.stroke();
  }
}

function baten(x, y, s, t) {
  const g = Math.sin(t / 480) * 2.2 * s;
  ctx.save(); ctx.translate(x, y + g); ctx.rotate(Math.sin(t / 620) * 0.035);
  ctx.fillStyle = '#c9705a';
  ctx.beginPath();
  ctx.moveTo(-30 * s, 0); ctx.lineTo(30 * s, 0); ctx.lineTo(20 * s, 14 * s); ctx.lineTo(-20 * s, 14 * s);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 3 * s;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -34 * s); ctx.stroke();
  ctx.fillStyle = '#fff6df';
  ctx.beginPath(); ctx.moveTo(2 * s, -32 * s); ctx.lineTo(24 * s, -12 * s); ctx.lineTo(2 * s, -8 * s);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

let sjalag = null;   /* var båten ligger, så att Kotten kan sitta i den */

function scen(art, w, h, t) {
  sky(w, h, art);
  const mark = h * 0.74;
  if (art === 'natt') {
    stjarnor(w, h, 34, t);
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath(); ctx.arc(w * 0.8, h * 0.2, Math.min(w, h) * 0.07, 0, Math.PI * 2); ctx.fill();
    backe(w, h, '#41694c', mark);
    gran(w * 0.16, mark + h * 0.05, 1.1);
    gran(w * 0.86, mark + h * 0.08, 0.9);
  } else if (art === 'skog' || art === 'gran') {
    backe(w, h, art === 'gran' ? '#4b8663' : '#5c9a72', mark - h * 0.04);
    gran(w * 0.18, mark + h * 0.06, 1.2);
    gran(w * 0.82, mark + h * 0.05, 1.0);
    if (art === 'skog') {
      /* uggla i trädet */
      const ux = w * 0.18, uy = mark - h * 0.10;
      ctx.fillStyle = '#8b6a4a';
      ctx.beginPath(); ctx.ellipse(ux, uy, 12, 15, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(ux - 5, uy - 3, 4, 0, Math.PI * 2); ctx.arc(ux + 5, uy - 3, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1c1408';
      const blink = (Math.sin(t / 900) > -0.9) ? 1 : 0.2;
      ctx.beginPath(); ctx.arc(ux - 5, uy - 3, 2 * blink, 0, Math.PI * 2); ctx.arc(ux + 5, uy - 3, 2 * blink, 0, Math.PI * 2); ctx.fill();
    }
    if (art === 'gran') {
      /* stjärnan i granen */
      ctx.fillStyle = '#fff3a8';
      ctx.beginPath(); ctx.arc(w * 0.18, mark - h * 0.24, Math.min(w, h) * 0.045, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.35;
      ctx.beginPath(); ctx.arc(w * 0.18, mark - h * 0.24, Math.min(w, h) * 0.085, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }
  } else if (art === 'hemma' || art === 'bord') {
    backe(w, h, '#e6c79b', mark);
    hus(w * 0.74, mark + h * 0.06, 1.2);
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath(); ctx.arc(w * 0.3, mark - h * 0.1, Math.min(w, h) * 0.05, 0, Math.PI * 2); ctx.fill();
  } else if (art === 'fagel') {
    backe(w, h, '#7fae86', mark);
    gran(w * 0.2, mark + h * 0.06, 1.0);
    /* fågel med stjärna */
    const bx = w * 0.58 + Math.sin(t / 700) * w * 0.05;
    const by = h * 0.28 + Math.sin(t / 520) * h * 0.02;
    ctx.fillStyle = '#fff6a8';
    ctx.beginPath(); ctx.arc(bx + 22, by - 12, Math.min(w, h) * 0.035, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#6f8fb5';
    ctx.beginPath(); ctx.ellipse(bx, by, 16, 10, 0, 0, Math.PI * 2); ctx.fill();
    const flap = Math.sin(t / 180) * 8;
    ctx.beginPath(); ctx.moveTo(bx - 4, by - 4); ctx.lineTo(bx + 4, by - 16 - flap); ctx.lineTo(bx + 10, by - 2);
    ctx.closePath(); ctx.fill();
  } else if (art === 'kok' || art === 'ugn') {
    backe(w, h, '#f0d3a8', mark);
    /* bänk */
    ctx.fillStyle = '#d6a86e'; ctx.fillRect(0, mark + h * 0.02, w, h - mark);
    ctx.fillStyle = '#f7ead3'; ctx.fillRect(w * 0.62, mark - h * 0.02, w * 0.3, h * 0.12);
    ctx.fillStyle = '#e9b97c'; ctx.fillRect(w * 0.64, mark + h * 0.1, w * 0.26, h * 0.16);
    if (art === 'ugn') {
      ctx.fillStyle = '#f0a24a';
      ctx.fillRect(w * 0.68, mark + h * 0.14, w * 0.18, h * 0.08);
      ctx.fillStyle = '#fff3c4';
      ctx.beginPath(); ctx.arc(w * 0.77, mark + h * 0.18, Math.min(w, h) * 0.02, 0, Math.PI * 2); ctx.fill();
    }
  } else if (art === 'sjo' || art === 'o' || art === 'hav') {
    vatten(w, h, t, mark - h * 0.06);
    if (art === 'o') {
      ctx.fillStyle = '#e8d79b';
      ctx.beginPath(); ctx.ellipse(w * 0.82, mark + h * 0.1, w * 0.15, h * 0.09, 0, 0, Math.PI * 2); ctx.fill();
      gran(w * 0.82, mark + h * 0.04, 0.8);
    }
    const bS = Math.min(w, h) / 205;          /* båten skalas med scenen */
    baten(w * 0.36, mark + h * 0.02, bS, t);
    sjalag = { x: w * 0.36, y: mark + h * 0.02, s: bS };
    if (art === 'hav') {
      const dx = w * 0.72, dy = h * (0.5 + Math.sin(t / 620) * 0.12);
      ctx.fillStyle = '#5b9fc9';
      ctx.beginPath(); ctx.ellipse(dx, dy, 16, 8, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(dx - 14, dy); ctx.lineTo(dx - 26, dy - 8); ctx.lineTo(dx - 12, dy + 6); ctx.closePath(); ctx.fill();
    }
  }
}

function kotte(w, h, t) {
  if (!window.KOTTEN) return;
  const vattenScen = !!sjalag;
  const s = vattenScen ? Math.min(w, h) * 0.125 : Math.min(w, h) * 0.34;
  const x = vattenScen ? sjalag.x : w * 0.42;
  const y = vattenScen ? sjalag.y + sjalag.s * 5 : h * 0.74 - s * 0.06;
  G.wave = Math.max(0, G.wave - 0.012);
  ctx.save();
  KOTTEN.draw(ctx, x, y, s, { wave: G.wave });
  ctx.restore();
}

let senast = 0;
function rita(ms) {
  const t = ms || 0;
  const { w, h } = dims();
  ctx.clearRect(0, 0, w, h);
  const art = G.nod ? G.nod.art : 'skog';
  sjalag = null;
  scen(art, w, h, t);
  kotte(w, h, t);
  requestAnimationFrame(rita);
}

/* ---------------- spela ---------------- */

function nySaga(idx) {
  G.saga = (typeof idx === 'number') ? idx : Math.floor(Math.random() * SAGOR.length);
  const saga = SAGOR[G.saga];
  report('round_start');
  visa(saga.start);
  $('stj').textContent = G.stjarnor;
}

function visa(id, tyst) {
  const saga = SAGOR[G.saga];
  const nod = saga.noder[id];
  if (!nod) return;
  G.nod = nod;
  G.last = id;
  txt.textContent = nod.text;
  txt.classList.toggle('slut', !!nod.slut);
  val.innerHTML = '';
  if (nod.slut) {
    const b = document.createElement('button');
    b.innerHTML = '<span class="p">' + ikon('stjarna') + '</span>Ny saga';
    b.onclick = () => { if (window.__sma) __sma('knapp'); stjarna(); nySaga(); };
    val.appendChild(b);
  } else {
    nod.val.forEach((v) => {
      const b = document.createElement('button');
      b.innerHTML = '<span class="p">' + ikon(v.ikon) + '</span>' + v.text;
      b.onclick = () => välj(v);
      val.appendChild(b);
    });
  }
  if (!tyst) say(nod.sager || nod.text);
  if (nod.slut) { stjarna(); report('round_done'); }
}

function välj(v) {
  if (window.__sma) __sma('plock');
  G.wave = 1;
  /* Säg nästa mening här, inne i själva trycket: då får iPad spela den.
     visa() ritar bara om scenen och säger inget igen. */
  const nod = SAGOR[G.saga].noder[v.next];
  if (nod) say(nod.sager || nod.text);
  setTimeout(() => visa(v.next, true), 180);
}

function stjarna() {
  G.stjarnor++;
  try { localStorage.setItem('sagostugan-stjarnor', String(G.stjarnor)); } catch (e) {}
  $('stj').textContent = G.stjarnor;
  if (window.__sma) __sma('stjarna');
}

/* ---------------- AI-läget (Shipholms inbyggda väg) ----------------
   Sidan frågar https://api.shipholm.com/ai/<app> om en saga. Nyckeln ligger kvar
   på Shipholm, aldrig i appen. Är AI:t inte påslaget svarar adressen 404 och då
   försvinner knappen och Kotten berättar sina färdiga sagor i stället. */

const AI_URL = 'https://api.shipholm.com/ai/sagostugan';

const AI_FRAGA = (n) =>
  'Berätta en liten saga om Kotten, en snäll liten kotte, för ett barn som är fem år. ' +
  'Sagan ska vara tre meningar, varm och lugn, utspela sig ute i skogen eller i köket, ' +
  'och sluta lyckligt. Ingen text före eller efter sagan. Ombygd: ' + (n % 3);

function rensa(text) {
  return String(text || '')
    .replace(/[*_#`>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 320);
}

function byggAiSaga(text) {
  const saga = {
    id: 'ai',
    titel: 'Kottens nya saga',
    start: 'a1',
    noder: {
      a1: {
        art: 'skog',
        text: text,
        sager: text,
        val: [
          { text: 'Gå vidare', ikon: 'gran', next: 'a2' },
          { text: 'Stanna och titta', ikon: 'titta', next: 'a2' }
        ]
      },
      a2: {
        art: 'gran',
        text: 'Och där stod Kotten och log. Vilken saga!',
        sager: 'Och där stod Kotten och log. Vilken saga!',
        slut: true
      }
    }
  };
  SAGOR.push(saga);
  G.saga = SAGOR.length - 1;
  report('round_start');
  visa('a1');
}

async function aiSaga() {
  const knapp = $('ai');
  const forra = txt.textContent;
  knapp.disabled = true;
  txt.textContent = 'Kotten tänker…';
  try {
    const svar = await fetch(AI_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: [{ role: 'user', content: AI_FRAGA(G.stjarnor) }] })
    });
    if (!svar.ok) throw new Error('ai ' + svar.status);
    const data = await svar.json();
    const text = rensa(data.text || (data.choices && data.choices[0] && ''));
    if (!text) throw new Error('tomt svar');
    byggAiSaga(text);
  } catch (e) {
    knapp.hidden = true;          /* AI:t är inte påslaget för appen – visa inte knappen */
    if (window.__sma) __sma('knapp');
    nySaga();
  } finally {
    knapp.disabled = false;
    if (!txt.textContent || txt.textContent === 'Kotten tänker…') txt.textContent = forra;
  }
}

/* ---------------- start ---------------- */

$('igen').onclick = () => {
  if (window.__sma) __sma('knapp');
  if (G.nod) say(G.nod.sager || G.nod.text);
};
$('ny').onclick = () => {
  if (window.__sma) __sma('knapp');
  if (window.__rostStopp) window.__rostStopp();   /* en ny saga: den gamla tystnar */
  nySaga();
};
$('ai').hidden = false;
$('ai').onclick = () => { if (window.__sma) __sma('knapp'); aiSaga(); };

window.addEventListener('resize', () => { dims(); });
document.addEventListener('pointerdown', () => { audio(); }, { once: true });

$('stj').textContent = G.stjarnor;
requestAnimationFrame(rita);
nySaga(0);

/* testkrok */
window.__sg = {
  state: () => ({ saga: SAGOR[G.saga].id, nod: G.last, stjarnor: G.stjarnor, slut: !!(G.nod && G.nod.slut) }),
  val: () => (G.nod && G.nod.val ? G.nod.val.map((v) => v.text) : []),
  välj: (i) => { const v = G.nod && G.nod.val && G.nod.val[i]; if (v) välj(v); return !!v; },
  saga: (i) => nySaga(i),
  sagor: () => SAGOR.map((s) => ({ id: s.id, titel: s.titel, noder: Object.keys(s.noder).length }))
};