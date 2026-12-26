import * as THREE from './three.module.min.js';

/* ---------- Bildquellen (echte Aufnahmen) ---------- */
const IS_APP = location.hostname === 'appassets.androidplatform.net' || location.port === '8765'; // 8765 = lokaler Testserver
const net = u => IS_APP ? '/net?u=' + encodeURIComponent(u) : u;
const ESO = 'https://cdn.eso.org/images/';
const WEBB = 'https://cdn.esawebb.org/archives/images/';
const HUB = 'https://esahubble.org/media/archives/images/';
const SSS = 'https://www.solarsystemscope.com/textures/download/';
const MILKY = ESO + 'publicationjpg/eso0932a.jpg';

const DOMES = [
  { key: 'milch', name: 'Milchstraße 360°', sub: 'Echter Rundum-Himmel · ESO / S. Brunier', url: MILKY, thumb: ESO + 'thumb300y/eso0932a.jpg' },
  { key: 'meer', name: 'Sternenmeer', sub: 'Ganzer Himmel · Solar System Scope (ESO/NASA-Daten)', url: SSS + '8k_stars_milky_way.jpg', thumb: ESO + 'thumb300y/eso0932a.jpg' },
];
const PICS = [
  { id: 'weic2205a', base: WEBB, name: 'Kosmische Klippen', sub: 'Carinanebel · James-Webb-Teleskop', credit: 'NASA, ESA, CSA, STScI' },
  { id: 'weic2216b', base: WEBB, name: 'Säulen der Schöpfung', sub: 'Adlernebel · James-Webb-Teleskop', credit: 'NASA, ESA, CSA, STScI; J. DePasquale, A. Koekemoer, A. Pagan' },
  { id: 'heic0601a', base: HUB, name: 'Orionnebel', sub: 'Eine Kinderstube der Sterne · Hubble', credit: 'NASA, ESA, M. Robberto & Hubble Orion Treasury Team' },
  { id: 'heic1502a', base: HUB, name: 'Andromeda', sub: 'Unsere Nachbargalaxie · Hubble', credit: 'NASA, ESA, J. Dalcanton, B.F. Williams, L.C. Johnson, PHAT team, R. Gendler' },
  { id: 'heic0506a', base: HUB, name: 'Whirlpool-Galaxie', sub: 'Eine Spiralgalaxie · Hubble', credit: 'NASA, ESA, S. Beckwith (STScI), Hubble Heritage Team' },
  { id: 'heic1509a', base: HUB, name: 'Westerlund 2', sub: 'Funkelnder Sternhaufen · Hubble', credit: 'NASA, ESA, Hubble Heritage Team, A. Nota, Westerlund 2 Science Team' },
  { id: 'weic2209a', base: WEBB, name: 'Tausende Galaxien', sub: 'Webbs erstes Tiefenfeld', credit: 'NASA, ESA, CSA, STScI' },
  { id: 'weic2211a', base: WEBB, name: 'Wagenrad-Galaxie', sub: 'James-Webb-Teleskop', credit: 'NASA, ESA, CSA, STScI, Webb ERO Production Team' },
  { id: 'heic1501a', base: HUB, name: 'Säulen (Hubble)', sub: 'Adlernebel · Hubble', credit: 'NASA, ESA, Hubble Heritage Team (STScI/AURA)' },
  { id: 'eso1119a', base: ESO, name: 'Omeganebel', sub: 'VLT Survey Telescope · ESO', credit: 'ESO/INAF-VST/OmegaCAM' },
];
/* ---------- Eiswelt: echte Aufnahmen von Eismonden, Kometen und Schneeflocken ---------- */
const UP = 'https://upload.wikimedia.org/wikipedia/commons/', TH = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/';
const thumb = (path, file, w) => `${TH}${path}/${file}/${w}px-${file}`;
const ICE = [
  { urls: [UP + '6/6c/PIA19048_realistic_color_Europa_mosaic_edited.jpg'], thumb: thumb('6/6c', 'PIA19048_realistic_color_Europa_mosaic_edited.jpg', 500), name: 'Eismond Europa', sub: 'Ein Panzer aus Eis – darunter ein riesiger Ozean', credit: 'NASA/JPL-Caltech/SETI Institute', funk: 'wir landen gleich auf dem Eismond Europa. Hier ist alles aus Eis!' },
  { urls: [UP + '1/14/Dramatic_plumes%2C_both_large_and_small%2C_spray_water_ice_out_from_many_locations_along_the_famed_tiger_stripes_near_the_south_pole_of_Saturn%E2%80%99s_moon_Enceladus_in_this_image_released_on_Feb_23_%28newly-found-organics-in-enceladus-plumes%29.jpg'], thumb: TH + '1/14/Dramatic_plumes%2C_both_large_and_small%2C_spray_water_ice_out_from_many_locations_along_the_famed_tiger_stripes_near_the_south_pole_of_Saturn%E2%80%99s_moon_Enceladus_in_this_image_released_on_Feb_23_%28newly-found-organics-in-enceladus-plumes%29.jpg/500px-thumbnail.jpg', name: 'Enceladus', sub: 'Dieser Mond zaubert Fontänen aus Eis ins All', credit: 'NASA/JPL-Caltech/Space Science Institute', funk: 'schau, Enceladus spritzt Eis-Fontänen ins All – wie ein Eis-Zauber!' },
  { urls: [thumb('e/ef', 'Pluto_in_True_Color_-_High-Res.jpg', 3840)], thumb: thumb('e/ef', 'Pluto_in_True_Color_-_High-Res.jpg', 500), name: 'Pluto', sub: 'Er hat ein großes Herz aus Eis', credit: 'NASA/JHUAPL/SwRI', funk: 'siehst du das große Herz auf Pluto? Es ist aus Eis!' },
  { urls: [thumb('a/a6', 'Triton_moon_mosaic_Voyager_2_%28large%29.jpg', 3840)], thumb: thumb('a/a6', 'Triton_moon_mosaic_Voyager_2_%28large%29.jpg', 500), name: 'Triton', sub: 'Der eisige Mond des Neptun – mit rosa Schnee', credit: 'NASA/JPL/USGS', funk: 'auf Triton ist der Schnee rosa. Wie findest du das?' },
  { urls: [thumb('6/6b', 'Backlit_Saturn_from_Cassini_Orbiter_2007_May_9.jpg', 3840)], thumb: thumb('6/6b', 'Backlit_Saturn_from_Cassini_Orbiter_2007_May_9.jpg', 500), name: 'Saturns Eisringe', sub: 'Milliarden glitzernde Eisbrocken', credit: 'NASA/JPL/Space Science Institute', funk: 'die Ringe des Saturn bestehen aus Milliarden Eisbrocken!' },
  { urls: [thumb('a/ac', '2020-07-21_-_Neowise_-_D_Rousseau.jpg', 3840)], thumb: thumb('a/ac', '2020-07-21_-_Neowise_-_D_Rousseau.jpg', 500), name: 'Komet Neowise', sub: 'Ein riesiger Schneeball mit leuchtendem Schweif', credit: 'D. Rousseau, CC BY-SA 4.0', funk: 'ein Komet ist ein riesiger Schneeball, der durchs All saust!' },
];
const BENTLEY = ['7/78/1', '7/7d/2', '6/67/3', '9/99/4', '8/80/5', '0/08/6', '7/74/8', 'e/e9/9', '0/02/10', '0/0d/11', '7/7d/12', 'c/c2/13', '9/93/14', '7/76/15', 'b/b8/16', 'b/bc/17', '7/70/18', 'a/ac/19', 'e/e1/20']
  .map(s => { const [a, b, n] = s.split('/'); return `${UP}${a}/${b}/Bentley_Snowflake${n}.jpg`; });
const picUrls = p => p.urls ? p.urls : p.base === ESO
  ? [ESO + 'wallpaper5/' + p.id + '.jpg', ESO + 'screen/' + p.id + '.jpg']
  : [p.base + 'wallpaper5/' + p.id + '.jpg', p.base + 'screen/' + p.id + '.jpg'];
const picThumb = p => p.thumb || p.base + 'thumb300y/' + p.id + '.jpg';

/* Echte Zeitraffer-Videos (Wikimedia Commons, 1080p) */
const WM = 'https://upload.wikimedia.org/wikipedia/commons/transcoded/';
const wm = (path, file) => WM + path + '/' + file + '/' + file + '.1080p.vp9.webm';
const VID = {
  boden: [
    { url: wm('5/59', 'Northern_Lights_in_Motion-_Timelapse_of_a_Severe_G4_Storm_in_4K.webm'), name: 'Polarlichter im Sturm', sub: 'Echter Zeitraffer', credit: 'Naztronomy, CC BY 3.0' },
    { url: wm('d/df', 'Aurora_borealis_timelapse.webm'), name: 'Nordlichter in Lappland', sub: 'Echter Zeitraffer', credit: 'Harriniva Hotels & Safaris, CC BY 3.0' },
    { url: wm('5/58', 'May_2024_aurora_timelapse_near_Calgary.webm'), name: 'Polarlichter über Kanada', sub: 'Echter Zeitraffer, Mai 2024', credit: "Sparweb's Projects, CC BY 3.0" },
    { url: wm('c/c5', 'Alaskan_Aurora_Time_Lapse_%28SVS15077%29.webm'), name: 'Polarlichter in Alaska', sub: 'Echter Zeitraffer', credit: 'NASA SVS / Mike Toillion, gemeinfrei' },
    { url: wm('5/54', 'Aurora_Australis_shot_from_Lake_Brown_in_Western_Australia%2C_7th_March_2016.webm'), name: 'Südlicht in Australien', sub: 'Echter Zeitraffer', credit: 'Grahame Kelaher, CC BY 3.0' },
  ],
  all: [
    { url: wm('9/99', 'Aurora_Borealis_from_Space_%284K%29.webm'), name: 'Polarlichter von oben', sub: 'Aufgenommen von der Raumstation ISS', credit: 'NASA, gemeinfrei' },
    { url: wm('9/93', 'Aurora_Australis_as_seen_from_ISS_%28SVS31281_-_1080p25%29.webm'), name: 'Südlicht aus dem All', sub: 'Raumstation ISS', credit: 'NASA SVS, gemeinfrei' },
    { url: wm('4/49', 'ISS_views_Aurora_from_the_November_11-13%2C_2025_Geomagnetic_Storm_%28SVS31375%29.webm'), name: 'Großer Polarlicht-Sturm 2025', sub: 'Raumstation ISS', credit: 'NASA SVS, gemeinfrei' },
  ],
  raketen: [
    { url: wm('a/a3', 'Artemis_I_Launch_from_NASA_Causeway_%28Slo_Mo%29_%28GX010506%29.webm'), name: 'Artemis I fliegt zum Mond', sub: 'Echter Raketenstart in Zeitlupe, 2022', credit: 'NASA, gemeinfrei' },
    { url: wm('e/e8', 'Launch_of_Space_Shuttle_Endeavour_STS-126.webm'), name: 'Space Shuttle Endeavour', sub: 'Echter Start, 2008', credit: 'NASA, gemeinfrei' },
    { url: wm('3/3d', 'Falcon_Heavy_test_flight.webm'), name: 'Falcon Heavy', sub: 'Erster Flug der großen Rakete – die Booster landen wieder!', credit: 'SpaceX, gemeinfrei' },
    { url: wm('f/f9', 'STS-132_Liftoff_Space_Shuttle_Atlantis.ogv'), name: 'Space Shuttle Atlantis', sub: 'Echter Start, 2010', credit: 'NASA, gemeinfrei' },
    { url: wm('f/f3', 'Artemis_I_Launch_to_ICPS_%281222409007178%29.webm'), name: 'Hinauf ins All', sub: 'Kamera an der Artemis-Rakete', credit: 'NASA, gemeinfrei' },
  ],
  mars: [
    { url: wm('c/c8', "Perseverance_Rover%27s_Descent_and_Touchdown_on_Mars_%28SVS31250_-_Perseverance-landing-1080p%29.webm"), name: 'Landung auf dem Mars', sub: 'Echte Aufnahmen des Rovers Perseverance', credit: 'NASA/JPL-Caltech, gemeinfrei' },
    { url: wm('0/0e', 'Flight_over_the_Mars_2020_Perseverance_rover_landing_site_ESA441709.webm'), name: 'Flug über den Jezero-Krater', sub: 'Aus echten Mars-Express-Bildern', credit: 'ESA/DLR/FU Berlin, CC BY-SA 3.0 IGO' },
    { url: wm('6/6e', 'Mars_pia26551_zoom_and_pan.webm'), name: 'Rundblick auf dem Mars', sub: 'Echtes Panorama des Rovers Curiosity', credit: 'NASA/JPL-Caltech/MSSS, gemeinfrei' },
    { url: wm('7/71', 'Ingenuity_mid-air_during_second_flight_%28above_5m%29.webm'), name: 'Ein Hubschrauber auf dem Mars', sub: 'Ingenuity fliegt – echte Aufnahme', credit: 'NASA/JPL-Caltech/ASU, gemeinfrei' },
    { url: wm('7/7b', 'Curiosity_Mars_rover_panoramas_%28SVS31343_-_mars_PIA26552_zoom_and_pan%29.webm'), name: 'Mars-Landschaft', sub: 'Echtes Panorama des Rovers Curiosity', credit: 'NASA/JPL-Caltech/MSSS, gemeinfrei' },
  ],
  himmel: [
    { url: wm('d/d2', 'Milky_Way_Time-Lapse_Rework.webm'), name: 'Die Milchstraße zieht vorbei', sub: 'Echter Sternenhimmel-Zeitraffer', credit: 'GaryP, CC BY 3.0' },
  ],
};

const SUN = { key: 'sonne', name: 'Sonne', tex: '2k_sun.jpg', r: 12, fact: 'Unser Stern – über eine Million Erden würden in sie hineinpassen.' };
const PLANETS = [
  { key: 'merkur', name: 'Merkur', tex: '2k_mercury.jpg', r: 0.9, d: 26, tilt: 0.03, spin: 0.03, fact: 'Der kleinste Planet – und der Sonne am nächsten.' },
  { key: 'venus', name: 'Venus', tex: '2k_venus_atmosphere.jpg', r: 1.7, d: 36, tilt: 0.05, spin: 0.01, atmo: [0xffd9a0, 0.6], fact: 'Eingehüllt in dicke Wolken – der heißeste Planet.' },
  { key: 'erde', name: 'Erde', tex: '2k_earth_daymap.jpg', clouds: '2k_earth_clouds.jpg', r: 1.8, d: 50, tilt: 0.41, spin: 0.06, atmo: [0x5aa8ff, 0.9], moon: true, fact: 'Unser Zuhause – der blaue Planet mit seinem Mond.' },
  { key: 'mars', name: 'Mars', tex: '2k_mars.jpg', r: 1.2, d: 64, tilt: 0.44, spin: 0.06, atmo: [0xff9a6a, 0.4], fact: 'Der rote Planet mit dem höchsten Berg im Sonnensystem.' },
  { key: 'jupiter', name: 'Jupiter', tex: '2k_jupiter.jpg', r: 6, d: 105, tilt: 0.05, spin: 0.09, fact: 'Der Riese – sein roter Fleck ist ein Sturm, größer als die Erde.' },
  { key: 'saturn', name: 'Saturn', tex: '2k_saturn.jpg', r: 5, d: 150, tilt: 0.47, spin: 0.08, ring: [6.2, 11.8], fact: 'Der Herr der Ringe – sie bestehen aus Eis und Gestein.' },
  { key: 'uranus', name: 'Uranus', tex: '2k_uranus.jpg', r: 3, d: 190, tilt: 1.71, spin: 0.05, atmo: [0xa8f0ff, 0.6], fact: 'Der Eisriese, der auf der Seite liegt und rollt.' },
  { key: 'neptun', name: 'Neptun', tex: '2k_neptune.jpg', r: 2.9, d: 225, tilt: 0.49, spin: 0.05, atmo: [0x5c80ff, 0.8], fact: 'Ganz weit draußen – hier wehen die schnellsten Winde.' },
];

/* ---------- Einstellungen ---------- */
const S = { music: true, vol: 6, sleep: 30, bright: 1, meteors: 1, ship: true, red: true, theme: 'eis', snow: 0, read: false };
try { Object.assign(S, JSON.parse(localStorage.getItem('sr') || '{}')); } catch (e) { }
const save = () => { try { localStorage.setItem('sr', JSON.stringify(S)); } catch (e) { } };
const SLEEPS = [0, 15, 30, 45, 60, 90];
const BRIGHTS = [1, 0.75, 0.5, 0.3];
const METEORS = ['Selten', 'Normal', 'Viele'];

const $ = id => document.getElementById(id);
/* Persönliche Einstellungen (über GitHub änderbar): persoenlich/einstellungen.json */
const PERS = Object.assign({
  titel: 'Sternenreise', untertitel: 'Echte Bilder aus dem Weltall', name: '', anrede: 'Kapitänin', papa: 'Papa',
  geburtstag: '', geburtszeit: '20:00', geburtsort: '', breitengrad: 51, laengengrad: 10,
  startbild: '', startbild_text: '', pilotbild: '', geburtstagsgruss: 'Alles Gute zum Geburtstag!', widmung: '', geburtstags_show: 'geburtstag'
}, await fetch('persoenlich/einstellungen.json', { cache: 'no-store' }).then(r => r.json()).catch(() => ({})));
const CFG = { name: PERS.titel, sub: PERS.untertitel, start: PERS.startbild ? 'persoenlich/' + PERS.startbild : '' };
// Anrede wechselt im Eis-Design zwischen z. B. "Kapitänin" und "Eiskönigin"
const kap = () => { if (!PERS.name) return 'Kapitän'; const a = [PERS.anrede, ...(S.theme === 'eis' && PERS.anrede_eis ? [PERS.anrede_eis] : [])].filter(Boolean); return a[Math.floor(Math.random() * a.length)] + ' ' + PERS.name; };
const imgOk = src => new Promise(r => { if (!src) return r(false); const i = new Image(); i.onload = () => r(true); i.onerror = () => r(false); i.src = src; });
// Pro Lebensjahr eigener Gruß / eigenes Startbild (in einstellungen.json unter "jahre" – per GitHub jedes Jahr neu befüllbar)
const JAHR = (PERS.jahre || {})[String(ageNow())] || {};
if (JAHR.startbild && await imgOk('persoenlich/' + JAHR.startbild)) CFG.start = 'persoenlich/' + JAHR.startbild;
const HAS_START = await imgOk(CFG.start);
// Eigenes Bild für das Ende der Geburtstags-Show (sonst das Startbild)
const SHOW_BILD = PERS.showbild && await imgOk('persoenlich/' + PERS.showbild) ? 'persoenlich/' + PERS.showbild : (HAS_START ? CFG.start : '');
const PILOT = PERS.pilotbild && await imgOk('persoenlich/' + PERS.pilotbild) ? 'persoenlich/' + PERS.pilotbild : (HAS_START ? CFG.start : '');
/* Eigene Sprachaufnahmen: persoenlich/stimme/<name>.mp3 */
let voiceEl = null;
function voice(key) {
  try {
    if (voiceEl) voiceEl.pause();
    const a = new Audio('persoenlich/stimme/' + key + '.mp3'); voiceEl = a;
    a.onplay = () => Music.duck(true); a.onended = a.onerror = a.onpause = () => Music.duck(false);
    a.volume = Math.min(1, .35 + S.vol / 12); a.play().catch(() => Music.duck(false));
  } catch (e) { }
}
/* Funkspruch an die Kapitänin (mit Pilotenfoto) */
let funkTimer;
function funk(text, ms = 9000) {
  const f = $('funk'); f.querySelector('.txt').textContent = text;
  f.querySelector('.pic').style.backgroundImage = PILOT ? `url('${PILOT}')` : '';
  f.classList.toggle('nopic', !PILOT); f.classList.add('show');
  clearTimeout(funkTimer); funkTimer = setTimeout(() => f.classList.remove('show'), ms);
  say(text, true);
}
/* Vorlesen: ruhige Stimme liest Beschriftungen und Funksprüche vor.
   Zuerst wird eine eigene Aufnahme gesucht (persoenlich/stimme/vorlesen/<id>.mp3, z. B. Papas geklonte Stimme),
   sonst spricht die deutsche Stimme des Geräts – langsam und etwas tiefer. */
const SAY = { q: [], busy: false };
const textId = s => { let h = 0x811c9dc5; for (const ch of s) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };
const SPOKEN = new Map(); window.__texte = () => [...SPOKEN].map(([k, v]) => k + '\t' + v).join('\n');
function say(text, radio = false) {
  if (!S.read || !text) return;
  text = String(text).replace(/[◀▶·✨🎂❄🌙✓★]/gu, ' ').replace(/\s+/g, ' ').trim(); if (!text) return;
  SPOKEN.set(textId(text), text);
  if (SAY.q.length > 3) SAY.q.shift(); SAY.q.push({ text, radio }); if (!SAY.busy) sayNext();
}
/* Funk-Klang: Rauschen, Piepser am Anfang und Ende, Stimme wie durch ein Funkgerät (Bandpass + leichte Verzerrung) */
let RC = null;
function radioCtx() {
  if (RC) return RC;
  const ctx = new (window.AudioContext || window.webkitAudioContext)(), out = ctx.createGain(); out.connect(ctx.destination);
  const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 380;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3000;
  const sh = ctx.createWaveShaper(), cu = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; cu[i] = Math.tanh(x * 2.2) / Math.tanh(2.2); } sh.curve = cu;
  const vg = ctx.createGain(); vg.gain.value = 1.1; hp.connect(lp); lp.connect(sh); sh.connect(vg); vg.connect(out);
  const nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 1800; nf.Q.value = .7;
  const ng = ctx.createGain(); ng.gain.value = 0; nf.connect(ng); ng.connect(out);
  const ns = ctx.createBufferSource(); ns.buffer = nb; ns.loop = true; ns.connect(nf); ns.start();
  RC = { ctx, out, input: hp, ng, nb };
  return RC;
}
function radioBlip(end) {
  const R2 = radioCtx(), c = R2.ctx, t = c.currentTime + .02; if (c.state === 'suspended') c.resume();
  R2.out.gain.value = Math.min(1, .3 + S.vol / 12);
  const burst = c.createBufferSource(), bg = c.createGain(); burst.buffer = R2.nb; burst.connect(bg); bg.connect(R2.out);
  bg.gain.setValueAtTime(.25, t); bg.gain.exponentialRampToValueAtTime(.001, t + .18); burst.start(t); burst.stop(t + .2);
  (end ? [[1500, 0, .09], [1100, .1, .12]] : [[1100, .2, .07], [1600, .29, .08]]).forEach(([f, d, l]) => {
    const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(R2.out);
    g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(.12, t + d + .01); g.gain.setValueAtTime(.12, t + d + l - .01); g.gain.linearRampToValueAtTime(0, t + d + l); o.start(t + d); o.stop(t + d + l + .02);
  });
  R2.ng.gain.setTargetAtTime(end ? 0 : .025, t + (end ? .1 : .2), .05); // leises Rauschen, solange gesprochen wird
}
function sayNext() {
  const it = SAY.q.shift();
  if (!it) { SAY.busy = false; Music.duck(false); return; }
  const { text, radio } = it;
  SAY.busy = true; Music.duck(true);
  let fin = false; const done = () => { if (fin) return; fin = true; if (radio) { try { radioBlip(true); } catch (e) { } } setTimeout(sayNext, 700); };
  let tried = false; const fallback = () => { if (tried) return; tried = true; speakTTS(text, done); };
  const go = () => {
    const a = new Audio('persoenlich/stimme/vorlesen/' + textId(text) + '.mp3'); a.volume = Math.min(1, .35 + S.vol / 12);
    if (radio) { try { radioCtx().ctx.createMediaElementSource(a).connect(RC.input); a.volume = 1; } catch (e) { } }
    a.onended = done; a.onerror = fallback; a.play().catch(fallback);
  };
  if (radio) { try { radioBlip(false); } catch (e) { } setTimeout(go, 450); } else go();
}
function speakTTS(text, done) {
  if (window.Android && Android.speak) { window.__ttsDone = done; Android.speak(text); setTimeout(done, 30000); return; }
  if (window.speechSynthesis) {
    const u = new SpeechSynthesisUtterance(text); u.lang = 'de-DE'; u.rate = .85; u.pitch = .9;
    const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith('de')); if (v) u.voice = v;
    u.onend = u.onerror = done; speechSynthesis.speak(u); return;
  }
  done();
}
function stopSay() { SAY.q = []; try { RC && RC.ng.gain.setTargetAtTime(0, RC.ctx.currentTime, .05); } catch (e) { } try { window.Android && Android.stopSpeak && Android.stopSpeak(); } catch (e) { } try { speechSynthesis.cancel(); } catch (e) { } SAY.busy = false; Music.duck(false); }
window.onUpdate = () => hint('✨ Neue Inhalte geladen – beim nächsten Start aktiv');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dimEl = $('dim'), menuEl = $('menu'), glCanvas = $('gl'), fx = $('fx'), fctx = fx.getContext('2d');
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const rnd = (a, b) => a + Math.random() * (b - a);

/* ---------- Musik: live erzeugte Einschlaf-Klänge ---------- */
const Music = (() => {
  let ctx, master, rev, dry, on = false, timers = [], fade = 1;
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  const CHORDS = [[38, 57, 62, 66, 69], [35, 54, 59, 62, 66], [31, 55, 59, 62, 66], [33, 52, 57, 62, 64]];
  const BELL = [62, 64, 66, 69, 71, 74, 76, 78, 81, 83];
  function init() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination);
    rev = ctx.createConvolver();
    const len = ctx.sampleRate * 6, b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
    rev.buffer = b; const wet = ctx.createGain(); wet.gain.value = .8; rev.connect(wet); wet.connect(master);
    dry = ctx.createGain(); dry.gain.value = .45; dry.connect(master);
    // sanftes Rauschen wie fernes Meer
    const nb = ctx.createBuffer(1, ctx.sampleRate * 8, ctx.sampleRate), nd = nb.getChannelData(0); let last = 0;
    for (let i = 0; i < nd.length; i++) { last = (last + .02 * (Math.random() * 2 - 1)) / 1.02; nd[i] = last * 3.2; }
    const ns = ctx.createBufferSource(); ns.buffer = nb; ns.loop = true;
    const nf = ctx.createBiquadFilter(); nf.type = 'lowpass'; nf.frequency.value = 420;
    const ng = ctx.createGain(); ng.gain.value = .05;
    const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = .07; lg.gain.value = .035; lfo.connect(lg); lg.connect(ng.gain);
    ns.connect(nf); nf.connect(ng); ng.connect(dry); ng.connect(rev); ns.start(); lfo.start();
  }
  function chord(notes, dur) {
    const t = ctx.currentTime;
    for (const n of notes) {
      const g = ctx.createGain(), f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 650;
      const lvl = n < 45 ? .07 : .028;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(lvl, t + 7);
      g.gain.setValueAtTime(lvl, t + dur); g.gain.linearRampToValueAtTime(0, t + dur + 9);
      for (const [type, mul] of [['sine', 1], ['triangle', 1.004]]) {
        const o = ctx.createOscillator(); o.type = type; o.frequency.value = mtof(n) * mul; o.connect(f); o.start(t); o.stop(t + dur + 10);
      }
      f.connect(g); g.connect(dry); g.connect(rev);
    }
  }
  function bell() {
    const t = ctx.currentTime, f0 = mtof(BELL[Math.floor(Math.random() * BELL.length)]);
    const g = ctx.createGain(), p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.045, t + .03); g.gain.exponentialRampToValueAtTime(.0001, t + 6);
    for (const [mul, a] of [[1, 1], [2.01, .25], [3.02, .08]]) {
      const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = f0 * mul; og.gain.value = a; o.connect(og); og.connect(g); o.start(t); o.stop(t + 6.2);
    }
    if (p) { p.pan.value = rnd(-.7, .7); g.connect(p); p.connect(rev); p.connect(dry); } else { g.connect(rev); }
  }
  function loopChords(i = 0) { if (!on) return; chord(CHORDS[i % CHORDS.length], 20); timers.push(setTimeout(() => loopChords(i + 1), 21000)); }
  function loopBells() { if (!on) return; bell(); timers.push(setTimeout(loopBells, rnd(2500, 8000))); }
  let duckF = 1;
  function level() { if (!master) return; const v = on ? Math.pow(S.vol / 10, 2) * .9 * fade * duckF : 0; master.gain.setTargetAtTime(v, ctx.currentTime, duckF < 1 ? .4 : 1.5); }
  // Spieluhr-Melodie (z. B. "Happy Birthday", gemeinfrei)
  function note(m, when, len, vol = .07) {
    const g = ctx.createGain(), p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(vol, when + .02); g.gain.exponentialRampToValueAtTime(.0001, when + len + 2.5);
    for (const [mul, a] of [[1, 1], [2, .3], [3.01, .1], [4.2, .05]]) {
      const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = mtof(m) * mul; og.gain.value = a; o.connect(og); og.connect(g); o.start(when); o.stop(when + len + 2.6);
    }
    if (p) { p.pan.value = rnd(-.3, .3); g.connect(p); p.connect(rev); p.connect(dry); } else { g.connect(rev); g.connect(dry); }
  }
  return {
    duck(d) { duckF = d ? .3 : 1; level(); },
    sparkle() { // glitzernder Zauber-Klang
      this.unlock(); if (!ctx) return; const t = ctx.currentTime + .02, was = on;
      if (!on) { master.gain.cancelScheduledValues(t); master.gain.setTargetAtTime(Math.pow(S.vol / 10, 2) * .9, t, .05); }
      [86, 90, 93, 98, 102, 105].forEach((m, i) => note(m, t + i * .06, .25, .035));
      if (!was) master.gain.setTargetAtTime(0, t + 3, 1);
    },
    melody(seq, beat = .42) {
      this.unlock(); if (!ctx) return 0; let t = ctx.currentTime + .3;
      for (const [m, b] of seq) { if (m) note(m, t, b * beat); t += b * beat; }
      return (t - ctx.currentTime) * 1000;
    },
    unlock() { if (!ctx) { try { init(); } catch (e) { return; } } if (ctx.state === 'suspended') ctx.resume(); },
    start() { this.unlock(); if (!ctx || on) return; on = true; loopChords(); loopBells(); level(); },
    stop() { on = false; timers.forEach(clearTimeout); timers = []; level(); },
    level, setFade(f) { fade = f; level(); }, get on() { return on; }
  };
})();

/* ---------- Sternschnuppen ---------- */
const meteors = []; let nextMeteor = 4;
function fxResize() { const r = Math.min(devicePixelRatio || 1, 2); fx.width = innerWidth * r; fx.height = innerHeight * r; }
function spawnMeteor() {
  const W = fx.width, H = fx.height, big = Math.random() < .1;
  const ang = rnd(.25, .75) * (Math.random() < .5 ? 1 : -1) + (Math.random() < .5 ? 0 : Math.PI);
  const sp = rnd(.55, 1.1) * Math.max(W, H) * (big ? .6 : 1);
  meteors.push({
    x: rnd(.1, .9) * W, y: rnd(.05, .6) * H, vx: Math.cos(ang) * sp, vy: Math.abs(Math.sin(ang)) * sp * .7,
    life: 0, max: rnd(.6, 1.3) * (big ? 1.8 : 1), len: rnd(.08, .18) * W * (big ? 1.6 : 1),
    w: (big ? 3.2 : rnd(1, 2)) * (fx.width / innerWidth), hue: big ? (Math.random() < .5 ? '170,255,200' : '255,210,160') : '220,235,255'
  });
}
function drawMeteors(dt, enabled) {
  fctx.clearRect(0, 0, fx.width, fx.height);
  if (!enabled) { meteors.length = 0; drawIce(dt); return; }
  nextMeteor -= dt;
  if (nextMeteor <= 0) { spawnMeteor(); const r = [[8, 22], [3, 10], [1, 4]][S.meteors]; nextMeteor = rnd(r[0], r[1]); }
  fctx.globalCompositeOperation = 'lighter';
  for (let i = meteors.length - 1; i >= 0; i--) {
    const m = meteors[i]; m.life += dt; const p = m.life / m.max;
    if (p >= 1) { meteors.splice(i, 1); continue; }
    m.x += m.vx * dt; m.y += m.vy * dt;
    const a = Math.min(1, p * 6) * (1 - p), sp = Math.hypot(m.vx, m.vy);
    const tx = m.x - m.vx / sp * m.len * Math.min(1, p * 3), ty = m.y - m.vy / sp * m.len * Math.min(1, p * 3);
    const g = fctx.createLinearGradient(m.x, m.y, tx, ty);
    g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(.25, `rgba(${m.hue},${a * .5})`); g.addColorStop(1, `rgba(${m.hue},0)`);
    fctx.strokeStyle = g; fctx.lineWidth = m.w; fctx.lineCap = 'round';
    fctx.beginPath(); fctx.moveTo(m.x, m.y); fctx.lineTo(tx, ty); fctx.stroke();
    const h = fctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.w * 5);
    h.addColorStop(0, `rgba(255,255,255,${a * .8})`); h.addColorStop(1, 'rgba(255,255,255,0)');
    fctx.fillStyle = h; fctx.beginPath(); fctx.arc(m.x, m.y, m.w * 5, 0, 7); fctx.fill();
  }
  fctx.globalCompositeOperation = 'source-over';
  drawIce(dt);
}

/* ---------- Eis-Zauber & Schneefall ---------- */
// Eiskristall-Bilder einmal vorzeichnen (6 Arme mit Seitenästen, leuchtend)
const CRYSTALS = [0, 1, 2, 3].map(v => {
  const S2 = 128, c = document.createElement('canvas'); c.width = c.height = S2; const x = c.getContext('2d');
  x.translate(S2 / 2, S2 / 2); x.strokeStyle = '#eaf6ff'; x.lineCap = 'round'; x.shadowColor = 'rgba(150,210,255,.95)'; x.shadowBlur = 10;
  const R0 = S2 * .4, br = [[.35, .3], [.55, .22], [.75, .14]].slice(0, 2 + (v % 2)), ang = [.9, .7, 1.05, .8][v];
  for (let k = 0; k < 6; k++) {
    x.save(); x.rotate(k * Math.PI / 3); x.lineWidth = 3.2;
    x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -R0); x.stroke(); x.lineWidth = 2.2;
    for (const [p, l] of br) { x.beginPath(); x.moveTo(0, -R0 * p); x.lineTo(Math.sin(ang) * R0 * l, -R0 * p - Math.cos(ang) * R0 * l); x.moveTo(0, -R0 * p); x.lineTo(-Math.sin(ang) * R0 * l, -R0 * p - Math.cos(ang) * R0 * l); x.stroke(); }
    if (v > 1) { x.beginPath(); x.arc(0, -R0 * .2, 3, 0, 7); x.stroke(); }
    x.restore();
  }
  x.fillStyle = '#fff'; x.beginPath(); x.arc(0, 0, 4, 0, 7); x.fill();
  return c;
});
const snow = [], magic = [];
let snowForce = 0;
function iceMagic() {
  const W = fx.width, H = fx.height, k = fx.width / innerWidth;
  for (let i = 0; i < 46; i++) {
    const a = rnd(0, Math.PI * 2), sp = rnd(.15, .55) * Math.max(W, H);
    magic.push({ x: W / 2 + rnd(-20, 20) * k, y: H / 2 + rnd(-20, 20) * k, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: rnd(14, 46) * k, rot: rnd(0, 6), vr: rnd(-2, 2), life: 0, max: rnd(2.2, 3.8), c: Math.floor(rnd(0, 4)), spark: Math.random() < .5 });
  }
  Music.sparkle();
}
function drawIce(dt) {
  const W = fx.width, H = fx.height, k = fx.width / innerWidth;
  const want = Math.max(S.snow, snowForce, active && active.snow ? active.snow : 0, isMenu() && S.theme === 'eis' ? 1 : 0);
  const target = [0, 90, 260][want] || 0;
  while (snow.length < target) snow.push({ x: rnd(0, W), y: rnd(-H, 0), r: rnd(1.2, 4.2) * k, vy: rnd(18, 55) * k, sw: rnd(.3, 1.2), ph: rnd(0, 6), cr: Math.random() < .18, rot: rnd(0, 6) });
  if (snow.length > target) snow.length = target;
  fctx.globalCompositeOperation = 'lighter';
  for (const f of snow) {
    f.y += f.vy * dt; f.x += Math.sin(f.ph += dt * f.sw) * 12 * k * dt; f.rot += dt * .4;
    if (f.y > H + 20) { f.y = -20; f.x = rnd(0, W); }
    if (f.cr) { const s = f.r * 6; fctx.save(); fctx.globalAlpha = .55; fctx.translate(f.x, f.y); fctx.rotate(f.rot); fctx.drawImage(CRYSTALS[(f.r | 0) % 4], -s / 2, -s / 2, s, s); fctx.restore(); }
    else { fctx.fillStyle = 'rgba(235,245,255,.75)'; fctx.beginPath(); fctx.arc(f.x, f.y, f.r, 0, 7); fctx.fill(); }
  }
  for (let i = magic.length - 1; i >= 0; i--) {
    const m = magic[i]; m.life += dt; const p = m.life / m.max; if (p >= 1) { magic.splice(i, 1); continue; }
    const drag = Math.exp(-dt * 1.6); m.vx *= drag; m.vy *= drag; m.vy += 22 * k * dt; m.x += m.vx * dt; m.y += m.vy * dt; m.rot += m.vr * dt;
    const a = Math.min(1, p * 8) * (1 - p) * (m.spark ? .7 + .3 * Math.sin(m.life * 20) : 1), s = m.r * (1 + p * .6);
    fctx.save(); fctx.globalAlpha = a; fctx.translate(m.x, m.y); fctx.rotate(m.rot); fctx.drawImage(CRYSTALS[m.c], -s, -s, s * 2, s * 2); fctx.restore();
  }
  fctx.globalAlpha = 1; fctx.globalCompositeOperation = 'source-over';
}

/* ---------- Beschriftung & Hinweise ---------- */
let capTimer;
function caption(t, s, ms = 9000) {
  const c = $('caption'); clearTimeout(capTimer); c.classList.remove('show');
  setTimeout(() => { c.querySelector('.t').textContent = t; c.querySelector('.s').textContent = s || ''; c.classList.add('show');
    capTimer = setTimeout(() => c.classList.remove('show'), ms); }, 700);
  say(s ? `${t}. ${s}` : t);
}
let hintTimer;
function hint(t) { const h = $('hint'); h.textContent = t; h.classList.add('show'); clearTimeout(hintTimer); hintTimer = setTimeout(() => h.classList.remove('show'), 4500); }

/* ---------- WebGL ---------- */
let renderer;
function R() {
  if (renderer) return renderer;
  renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5)); renderer.setSize(innerWidth, innerHeight, false);
  return renderer;
}
const texCache = new Map();
function tex(url, srgb = true) {
  if (texCache.has(url)) return texCache.get(url);
  const t = new THREE.Texture(); if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  const im = new Image(); im.crossOrigin = 'anonymous';
  im.onload = () => { t.image = im; t.anisotropy = R().capabilities.getMaxAnisotropy(); t.needsUpdate = true; };
  let tries = 0; im.onerror = () => { if (++tries < 5) setTimeout(() => { im.src = net(url) + '&r=' + tries; }, 1500 * tries); }; // bei Netzproblemen erneut versuchen
  im.src = net(url); texCache.set(url, t); return t;
}
function dome(url, radius) {
  const g = new THREE.SphereGeometry(radius, 96, 48); g.scale(-1, 1, 1);
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex(url), depthWrite: false }));
}
function glowTex(stops) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); stops.forEach(([o, col]) => g.addColorStop(o, col));
  x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function atmosphere(r, color, strength) {
  return new THREE.Mesh(new THREE.SphereGeometry(r * 1.07, 64, 32), new THREE.ShaderMaterial({
    uniforms: { c: { value: new THREE.Color(color) }, s: { value: strength } },
    vertexShader: 'varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'uniform vec3 c;uniform float s;varying vec3 vN;varying vec3 vV;void main(){float f=pow(1.0-max(dot(vN,vV),0.0),4.0)*s;gl_FragColor=vec4(c*f,f);}',
    blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
  }));
}

/* ---------- Szene: Sternenhimmel-Kuppel ---------- */
function domeScene(d) {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, .1, 3000);
  const sky = dome(d.url, 1000); sky.material.color.setScalar(1.4); const tiltG = new THREE.Group(); tiltG.rotation.z = .5; tiltG.add(sky); scene.add(tiltG);
  let t = rnd(0, 500);
  return {
    gl: true, meteors: true, cam,
    begin() { caption(d.name, d.sub); },
    update(dt) {
      t += dt; sky.rotation.y += dt * .006;
      const yaw = t * .012, pitch = .35 + Math.sin(t * .021) * .15;
      cam.lookAt(Math.cos(yaw) * Math.cos(pitch), Math.sin(pitch), Math.sin(yaw) * Math.cos(pitch));
      R().render(scene, cam);
    }
  };
}

/* ---------- Hilfen für echte Fotos als Textur ---------- */
const BLACK = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); BLACK.needsUpdate = true;
function loadImage(urls, ok, fail) {
  let i = 0; const im = new Image(); im.crossOrigin = 'anonymous';
  im.onload = () => ok(im); im.onerror = () => { if (++i < urls.length) im.src = net(urls[i]); else fail && fail(); };
  im.src = net(urls[0]);
}
function imgTex(im, maxW = 4096) {
  const lim = Math.min(maxW, R().capabilities.maxTextureSize); let src = im;
  if (im.width > lim) { const c = document.createElement('canvas'); c.width = lim; c.height = Math.round(im.height * lim / im.width); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); src = c; }
  const t = new THREE.Texture(src); t.anisotropy = R().capabilities.getMaxAnisotropy(); t.needsUpdate = true; return t;
}
const VS_UV = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}';
function dustPoints(n, color, size) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  return new THREE.Points(g, new THREE.PointsMaterial({ color, size, map: glowTex([[0, 'rgba(255,255,255,1)'], [.3, 'rgba(255,255,255,.4)'], [1, 'rgba(255,255,255,0)']]), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
}

/* ---------- Szene: Flug in Nebel & Galaxien hinein (echte Fotos in 3D-Tiefenebenen) ---------- */
// Das Foto wird nach Helligkeit in drei Ebenen zerlegt: Hintergrund, Nebelschleier, helle Sterne.
// Die Ebenen liegen unterschiedlich tief – beim Vorwärtsflug entsteht echte Bewegungs-Parallaxe.
const NEB_FS = `uniform sampler2D map;uniform float mode,fade;varying vec2 vUv;
void main(){vec3 c=texture2D(map,vUv).rgb;float l=dot(c,vec3(.299,.587,.114));
float aM=smoothstep(.3,.75,l),aS=smoothstep(.72,.97,l);
float w=mode<.5?1.0-.45*aS:(mode<1.5?.16*aM:.55*aS);
vec2 e=min(vUv,1.0-vUv);float edge=smoothstep(0.0,.06,min(e.x,e.y));
gl_FragColor=vec4(c*w*fade*edge,1.0);}`;
const NEB_LAYERS = [{ d: 60, mode: 0 }, { d: 50, mode: 1 }, { d: 40, mode: 2 }];
function nebulaScene(list, start, slideshow) {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, .1, 500);
  const dust = dustPoints(1400, 0xcfdcff, .09); scene.add(dust);
  const dp = dust.geometry.attributes.position.array;
  for (let i = 0; i < dp.length; i += 3) { dp[i] = rnd(-22, 22); dp[i + 1] = rnd(-13, 13); dp[i + 2] = rnd(-30, 0); }
  const sets = []; let idx = start, t = 0, segT = 0, loading = false;
  const SEG = slideshow ? 75 : 95;
  function spawn(p) {
    loading = true;
    loadImage(picUrls(p), im => {
      loading = false; const tx = imgTex(im), asp = im.width / im.height, g = new THREE.Group();
      g.position.set(cam.position.x, cam.position.y, cam.position.z);
      const vAsp = innerWidth / innerHeight, tan = Math.tan(THREE.MathUtils.degToRad(30));
      for (const L of NEB_LAYERS) {
        const visH = 2 * L.d * tan, h = Math.max(visH, visH * vAsp / asp) * 1.3;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(h * asp, h), new THREE.ShaderMaterial({
          uniforms: { map: { value: tx }, mode: { value: L.mode }, fade: { value: 0 } }, vertexShader: VS_UV, fragmentShader: NEB_FS,
          blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true }));
        m.position.z = -L.d; m.renderOrder = -L.d; g.add(m);
      }
      g.userData = { born: t, fadeIn: true }; scene.add(g);
      sets.forEach(s => { s.userData.fadeIn = false; s.userData.died = t; });
      sets.push(g); segT = 0;
      caption(p.name, p.sub + ' · Bild: ' + p.credit, 11000);
      if (p.funk || Math.random() < .6) setTimeout(() => funk(p.funk ? `${kap()}, ${p.funk}` : `${kap()}, Kurs auf: ${p.name}! Volle Kraft voraus!`), 4000);
    }, () => { loading = false; caption('Keine Internetverbindung', 'Das Bild konnte nicht geladen werden.'); segT = SEG - 6; idx = (idx + 1) % list.length; });
  }
  const go = s => { if (loading) return; idx = (idx + s + list.length) % list.length; spawn(list[idx]); };
  return {
    gl: true, meteors: false, cam,
    begin() { spawn(list[idx]); hint(list.length > 1 ? '◀ ▶ nächstes Ziel · OK = Eis-Zauber · Zurück = Menü' : 'OK = Eis-Zauber · Zurück = Menü'); },
    next() { go(1); }, prev() { go(-1); },
    update(dt) {
      t += dt; segT += dt;
      // ruhiger, stetiger Vorwärtsflug mit leichtem Schweben
      cam.position.z -= dt * .2;
      cam.position.x = Math.sin(t * .045) * 2.2; cam.position.y = Math.cos(t * .033) * 1.3;
      cam.rotation.set(Math.sin(t * .027) * .02, Math.sin(t * .019) * .03, Math.sin(t * .015) * .06);
      for (let i = sets.length - 1; i >= 0; i--) {
        const s = sets[i], u = s.userData;
        const f = u.fadeIn ? Math.min(1, (t - u.born) / 6) : Math.max(0, 1 - (t - u.died) / 7);
        s.children.forEach(m => { m.material.uniforms.fade.value = f; });
        if (!u.fadeIn && f <= 0) { s.children.forEach(m => { m.geometry.dispose(); m.material.dispose(); }); scene.remove(s); sets.splice(i, 1); }
      }
      if (segT > SEG && !loading) { if (slideshow) idx = (idx + 1) % list.length; spawn(list[idx]); }
      // Sternenstaub fliegt am Fenster vorbei
      for (let i = 0; i < dp.length; i += 3) {
        dp[i + 2] += dt * .7;
        if (dp[i + 2] > cam.position.z - .3) { dp[i] = cam.position.x + rnd(-22, 22); dp[i + 1] = cam.position.y + rnd(-13, 13); dp[i + 2] = cam.position.z - 30; }
      }
      dust.geometry.attributes.position.needsUpdate = true;
      R().render(scene, cam);
    }
  };
}

/* ---------- Szene: Schneeflocken-Tanz (echte Fotos von Wilson Bentley, um 1900) ---------- */
function snowflakeScene() {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, .1, 400);
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: 'varying vec3 vD;void main(){float y=vD.y*.5+.5;gl_FragColor=vec4(mix(vec3(.01,.02,.06),vec3(.03,.08,.18),y),1.0);}' })));
  const texs = BENTLEY.map(() => ({ value: BLACK }));
  BENTLEY.forEach((u, i) => loadImage([u], im => { texs[i].value = imgTex(im, 1024); }));
  const FS = `uniform sampler2D map;uniform float op;varying vec2 vUv;void main(){vec3 c=texture2D(map,vUv).rgb;float l=dot(c,vec3(.33));
    float r=length(vUv-.5)*2.0;float a=smoothstep(.16,.55,l)*(1.0-smoothstep(.78,.98,r));
    gl_FragColor=vec4(mix(vec3(.55,.78,1.0),vec3(1.0),l)*a*op,1.0);}`;
  const flakes = [];
  for (let i = 0; i < 46; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: { map: texs[i % texs.length], op: { value: 0 } }, vertexShader: VS_UV, fragmentShader: FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    m.userData = { s: rnd(2, 7), vr: rnd(-.12, .12), sway: rnd(.2, .6), ph: rnd(0, 6) };
    m.position.set(rnd(-30, 30), rnd(-18, 18), -rnd(5, 120)); scene.add(m); flakes.push(m);
  }
  const dust = dustPoints(1500, 0xdff0ff, .12); scene.add(dust);
  const dp = dust.geometry.attributes.position.array;
  for (let i = 0; i < dp.length; i += 3) { dp[i] = rnd(-40, 40); dp[i + 1] = rnd(-25, 25); dp[i + 2] = rnd(-80, 0); }
  let t = 0;
  return {
    gl: true, meteors: false, cam, snow: 1,
    begin() {
      caption('Schneeflocken-Tanz', 'Echte Schneeflocken – fotografiert von Wilson Bentley vor über 100 Jahren. Keine gleicht der anderen!', 13000);
      setTimeout(() => funk(`${kap()}, jede Schneeflocke hat sechs Arme. Zähl mal mit!`), 9000);
      hint('OK = Eis-Zauber · Zurück = Menü');
    },
    update(dt) {
      t += dt;
      for (const f of flakes) {
        const u = f.userData; f.position.z += dt * 2.2; f.position.y -= dt * .35; f.position.x += Math.sin(t * u.sway + u.ph) * dt * .4; f.rotation.z += u.vr * dt;
        f.scale.setScalar(u.s);
        const d = -f.position.z; f.material.uniforms.op.value = Math.min(1, (120 - d) / 25) * Math.min(1, (d - 1.5) / 4);
        if (d < 1.5) { f.position.set(rnd(-30, 30), rnd(-16, 20), -120); }
      }
      for (let i = 0; i < dp.length; i += 3) { dp[i + 2] += dt * 3; dp[i + 1] -= dt * .5; if (dp[i + 2] > 0) { dp[i] = rnd(-40, 40); dp[i + 1] = rnd(-25, 25); dp[i + 2] = -80; } }
      dust.geometry.attributes.position.needsUpdate = true;
      cam.rotation.z = Math.sin(t * .03) * .08; cam.position.x = Math.sin(t * .05) * 1.5;
      R().render(scene, cam);
    },
    end() { flakes.forEach(f => { f.geometry.dispose(); f.material.dispose(); }); }
  };
}

/* ---------- Szene: Erdumrundung (Blick wie von der Raumstation) ---------- */
let EARTH = null;
const ER = 50;
function buildEarth() {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, .05, 6000);
  const bg = dome(MILKY, 4000); bg.material.color.setScalar(.75); scene.add(bg);
  const sunDir = new THREE.Vector3(1, .25, .35).normalize();
  const U = { day: { value: BLACK }, night: { value: BLACK }, clouds: { value: BLACK }, sunDir: { value: sunDir } };
  const VS_W = 'varying vec2 vUv;varying vec3 vN;varying vec3 vP;void main(){vUv=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.0);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
  const earth = new THREE.Mesh(new THREE.SphereGeometry(ER, 256, 128), new THREE.ShaderMaterial({
    uniforms: U, vertexShader: VS_W,
    fragmentShader: `uniform sampler2D day,night;uniform vec3 sunDir;varying vec2 vUv;varying vec3 vN;
    void main(){float d=dot(normalize(vN),sunDir);float k=smoothstep(-.1,.16,d);
    vec3 dc=texture2D(day,vUv).rgb*(.06+1.1*max(d,0.0));
    dc+=vec3(.5,.18,.03)*max(0.0,1.0-abs(d-.04)*9.0)*.35;
    vec3 nc=texture2D(night,vUv).rgb*vec3(1.0,.82,.55)*1.7;
    gl_FragColor=vec4(mix(nc,dc,k),1.0);}` }));
  const clouds = new THREE.Mesh(new THREE.SphereGeometry(ER * 1.005, 256, 128), new THREE.ShaderMaterial({
    uniforms: U, vertexShader: VS_W, transparent: true, depthWrite: false,
    fragmentShader: `uniform sampler2D clouds;uniform vec3 sunDir;varying vec2 vUv;varying vec3 vN;
    void main(){float a=texture2D(clouds,vUv).r;float d=dot(normalize(vN),sunDir);float li=smoothstep(-.08,.25,d);
    vec3 c=mix(vec3(.02,.025,.04),vec3(1.0,.97,.93)*(.25+.8*max(d,0.0)),li);c+=vec3(.6,.25,.05)*max(0.0,1.0-abs(d-.03)*10.0)*.5;
    gl_FragColor=vec4(c,a*.92);}` }));
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(ER * 1.025, 128, 64), new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.BackSide,
    vertexShader: VS_W,
    fragmentShader: `uniform vec3 sunDir;varying vec3 vN;varying vec3 vP;
    void main(){vec3 v=normalize(cameraPosition-vP);float f=pow(1.0-abs(dot(normalize(vN),v)),2.0);
    float li=smoothstep(-.25,.35,dot(normalize(vN),sunDir));
    vec3 c=mix(vec3(.9,.4,.1),vec3(.3,.6,1.0),smoothstep(.0,.4,dot(normalize(vN),sunDir)));
    gl_FragColor=vec4(c*f*li*1.6,f*li);}` }));
  const spin = new THREE.Group(); spin.add(earth, clouds); spin.rotation.z = .41; scene.add(spin, atmo);
  const sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex([[0, 'rgba(255,255,250,1)'], [.08, 'rgba(255,245,220,1)'], [.25, 'rgba(255,210,140,.35)'], [1, 'rgba(255,160,60,0)']]), blending: THREE.AdditiveBlending, depthWrite: false }));
  sun.scale.set(900, 900, 1); scene.add(sun);
  const S8 = SSS;
  loadImage([S8 + '8k_earth_daymap.jpg', S8 + '2k_earth_daymap.jpg'], im => { U.day.value = imgTex(im); });
  loadImage([S8 + '8k_earth_nightmap.jpg', S8 + '2k_earth_nightmap.jpg'], im => { U.night.value = imgTex(im); });
  loadImage([S8 + '8k_earth_clouds.jpg', S8 + '2k_earth_clouds.jpg'], im => { U.clouds.value = imgTex(im); });
  return { scene, cam, bg, sun, sunDir, spin, clouds };
}
// Breite/Länge -> Punkt auf der Erdkugel (passend zur Textur)
const ll2v = (lat, lon, out = new THREE.Vector3()) => { const p = (lon + 180) * D2R, th = lat * D2R; return out.set(-Math.cos(p) * Math.cos(th), Math.sin(th), Math.sin(p) * Math.cos(th)); };
function earthScene(mode) {
  if (!EARTH) EARTH = buildEarth();
  const far = mode === 1, iss = mode === 2;
  const { scene, cam, bg, sun, sunDir, spin, clouds } = EARTH;
  let t = 0, th = rnd(0, 6.28), shown = -1;
  if (iss) return issScene(EARTH);
  spin.rotation.set(0, spin.rotation.y, .41); sunDir.set(1, .25, .35).normalize();
  if (EARTH.issMark) EARTH.issMark.visible = false;
  if (!far) setTimeout(() => funk(`${kap()}, wir umkreisen jetzt die Erde. Schau mal aus dem Fenster!`), 6000);
  const inc = .9, e1 = new THREE.Vector3(1, 0, 0), e2 = new THREE.Vector3(0, Math.sin(inc), Math.cos(inc));
  const pos = new THREE.Vector3(), vel = new THREE.Vector3(), up = new THREE.Vector3(), tgt = new THREE.Vector3();
  const TIPS = ['Sonnenaufgang im All – 16-mal am Tag sieht die Raumstation die Sonne aufgehen.', 'Unter uns: Ozeane, Wolken und Kontinente.', 'Die Nachtseite – die Lichter sind Städte, in denen Menschen schlafen.', 'Die dünne blaue Linie ist unsere Lufthülle.'];
  return {
    gl: true, meteors: false, cam,
    begin() { caption(far ? 'Die Erde von weitem' : 'Erdumrundung', far ? 'Unser blauer Planet, wie ihn Astronauten sehen' : 'Blick aus dem Fenster der Raumstation', 10000); hint('OK = Eis-Zauber · Zurück = Menü'); },
    update(dt) {
      t += dt; spin.rotation.y += dt * (far ? .012 : .004); clouds.rotation.y += dt * .0015;
      if (far) {
        const a = t * .02 + 2.2, rr = ER * (3.1 + Math.sin(t * .02) * .25);
        pos.set(Math.cos(a) * rr, Math.sin(t * .013) * ER * .7, Math.sin(a) * rr); cam.position.copy(pos);
        cam.up.set(0, 1, 0); cam.lookAt(0, 0, 0);
      } else {
        th += dt * (2 * Math.PI / 330); // eine Erdumrundung in 5½ Minuten
        const rr = ER * 1.065;
        pos.copy(e1).multiplyScalar(Math.cos(th)).addScaledVector(e2, Math.sin(th)).multiplyScalar(rr);
        vel.copy(e1).multiplyScalar(-Math.sin(th)).addScaledVector(e2, Math.cos(th));
        up.copy(pos).normalize();
        vel.applyAxisAngle(up, Math.sin(t * .021) * .55); // mal nach links, mal nach rechts schauen
        const down = .3 + Math.sin(t * .017) * .12;
        tgt.copy(pos).addScaledVector(vel, Math.cos(down)).addScaledVector(up, -Math.sin(down));
        cam.position.copy(pos); cam.up.copy(up); cam.lookAt(tgt);
        const k = Math.floor(t / 70) % TIPS.length; if (k !== shown && t > 20) { shown = k; caption('Erdumrundung', TIPS[k], 12000); }
      }
      sun.position.copy(cam.position).addScaledVector(sunDir, 3000); bg.position.copy(cam.position);
      R().render(scene, cam);
    }
  };
}

/* ---------- Szene: Wo ist die ISS gerade? (echte Live-Position, echter Tag/Nacht-Verlauf) ---------- */
function issScene(E) {
  const { scene, cam, bg, sun, sunDir, spin, clouds } = E;
  const L = makeLabels();
  if (!E.issMark) {
    E.issMark = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex([[0, 'rgba(255,255,255,1)'], [.12, 'rgba(255,240,180,1)'], [.35, 'rgba(255,120,60,.45)'], [1, 'rgba(255,80,40,0)']]), blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }));
    E.issMark.scale.set(4, 4, 1); spin.add(E.issMark);
  }
  const mark = E.issMark; mark.visible = false;
  let t = 0, cur = null, want = null, info = null, timer = null, told = false;
  const camDir = new THREE.Vector3(1, .3, 0).normalize(), tmp = new THREE.Vector3();
  async function poll() {
    try {
      const d = await fetch('https://api.wheretheiss.at/v1/satellites/25544', { cache: 'no-store' }).then(r => r.json());
      want = { lat: d.latitude, lon: d.longitude }; info = d; if (!cur) cur = { ...want };
      if (!told) { told = true; caption('Die Raumstation ISS – genau jetzt!', `Sie fliegt ${Math.round(d.velocity).toLocaleString('de-DE')} km/h schnell, etwa ${Math.round(d.altitude)} km über der Erde, und umrundet die Erde in 90 Minuten.`, 15000);
        setTimeout(() => funk(`${kap()}, da oben wohnen gerade Astronauten! ${d.visibility === 'daylight' ? 'Bei ihnen ist gerade Tag.' : 'Bei ihnen ist gerade Nacht.'}`), 9000); }
    } catch (e) { if (!told) caption('Keine Verbindung', 'Die Position der ISS konnte nicht geladen werden.'); }
  }
  return {
    gl: true, meteors: false, cam,
    begin() { spin.rotation.set(0, 0, 0); clouds.rotation.y = 0; poll(); timer = setInterval(poll, 5000); hint('OK = Eis-Zauber · Zurück = Menü'); },
    update(dt) {
      t += dt;
      const jd = jdOf(new Date()), sp = sunPos(jd);
      ll2v(sp.dec, ((sp.ra - gmstDeg(jd)) % 360 + 540) % 360 - 180, sunDir); // Punkt, an dem die Sonne gerade senkrecht steht
      if (cur && want) {
        let dl = want.lon - cur.lon; if (dl > 180) dl -= 360; if (dl < -180) dl += 360;
        cur.lat += (want.lat - cur.lat) * Math.min(1, dt * .8); cur.lon += dl * Math.min(1, dt * .8);
        ll2v(cur.lat, cur.lon, tmp); mark.position.copy(tmp).multiplyScalar(ER * 1.07); mark.visible = true;
        mark.scale.setScalar(3.5 + Math.sin(t * 3) * .8);
        camDir.lerp(tmp.clone().add(new THREE.Vector3(Math.sin(t * .05) * .15, .1, Math.cos(t * .05) * .15)).normalize(), Math.min(1, dt * .5)).normalize();
        L.set('iss', '🛰 ISS', tmp.copy(mark.position).add(new THREE.Vector3(0, 3.2, 0)), cam, 'pl');
      }
      cam.position.copy(camDir).multiplyScalar(ER * 2.6); cam.up.set(0, 1, 0); cam.lookAt(mark.visible ? mark.position.clone().multiplyScalar(.5) : new THREE.Vector3());
      sun.position.copy(cam.position).addScaledVector(sunDir, 3000); bg.position.copy(cam.position);
      R().render(scene, cam);
    },
    end() { clearInterval(timer); L.clear(); mark.visible = false; }
  };
}

/* ---------- Szene: echte Zeitraffer-Videos ---------- */
const vid = $('vid');
function videoScene(list, start) {
  let i = start, t = 0;
  const play = () => {
    const it = list[i]; vid.loop = list.length === 1; vid.muted = true; vid.src = it.url;
    const p = vid.play(); if (p) p.catch(() => { });
    caption(it.name, it.sub + ' · ' + it.credit, 10000);
  };
  const go = s => { i = (i + s + list.length) % list.length; play(); };
  return {
    gl: false, video: true, meteors: false,
    begin() { vid.onended = () => go(1); vid.onerror = () => { caption('Video konnte nicht geladen werden', 'Bitte Internetverbindung prüfen.'); setTimeout(() => go(1), 5000); }; play(); if (list.length > 1) hint('◀ ▶ nächstes Video · OK = Eis-Zauber · Zurück = Menü'); },
    next() { go(1); }, prev() { go(-1); },
    update(dt) { t += dt; vid.style.transform = `scale(${1.06 + Math.sin(t * .025) * .04}) translate(${Math.sin(t * .019) * 1.2}%,${Math.cos(t * .015) * .8}%)`; },
    end() { vid.onended = vid.onerror = null; vid.pause(); vid.removeAttribute('src'); vid.load(); }
  };
}

/* ---------- Szene: Reise durch das Sonnensystem ---------- */
let SOL = null;
function buildSolar() {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, .1, 12000);
  const bg = dome(MILKY, 5000); scene.add(bg);
  scene.add(new THREE.AmbientLight(0x8899bb, .12));
  const light = new THREE.PointLight(0xfff4e8, 3.2, 0, 0); scene.add(light);
  const bodies = {};
  // Sonne
  const sun = new THREE.Mesh(new THREE.SphereGeometry(SUN.r, 96, 48), new THREE.MeshBasicMaterial({ map: tex(SSS + SUN.tex) }));
  scene.add(sun);
  const glow1 = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex([[0, 'rgba(255,240,200,1)'], [.2, 'rgba(255,200,90,.55)'], [.5, 'rgba(255,140,40,.12)'], [1, 'rgba(255,100,0,0)']]), blending: THREE.AdditiveBlending, depthWrite: false }));
  glow1.scale.set(70, 70, 1); scene.add(glow1);
  const glow2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex([[0, 'rgba(255,220,160,.5)'], [.3, 'rgba(255,170,80,.12)'], [1, 'rgba(255,120,0,0)']]), blending: THREE.AdditiveBlending, depthWrite: false }));
  glow2.scale.set(160, 160, 1); scene.add(glow2);
  bodies.sonne = { def: SUN, holder: sun, r: SUN.r };
  // Planeten
  for (const p of PLANETS) {
    const pivot = new THREE.Group(); pivot.rotation.y = rnd(0, Math.PI * 2); scene.add(pivot);
    const holder = new THREE.Group(); holder.position.x = p.d; pivot.add(holder);
    const tilt = new THREE.Group(); tilt.rotation.z = p.tilt; holder.add(tilt);
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(p.r, 96, 48), new THREE.MeshPhongMaterial({ map: tex(SSS + p.tex), shininess: p.key === 'erde' ? 12 : 3, specular: 0x222222 }));
    tilt.add(mesh);
    let clouds = null;
    if (p.clouds) { clouds = new THREE.Mesh(new THREE.SphereGeometry(p.r * 1.012, 96, 48), new THREE.MeshLambertMaterial({ color: 0xffffff, alphaMap: tex(SSS + p.clouds, false), transparent: true, depthWrite: false })); tilt.add(clouds); }
    if (p.atmo) tilt.add(atmosphere(p.r, p.atmo[0], p.atmo[1]));
    if (p.ring) {
      const [a, b] = p.ring, rg = new THREE.RingGeometry(a, b, 160, 1), pos = rg.attributes.position, uv = rg.attributes.uv, v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); uv.setXY(i, (v.length() - a) / (b - a), .5); }
      const ring = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ map: tex(SSS + '2k_saturn_ring_alpha.png'), transparent: true, side: THREE.DoubleSide, depthWrite: false, opacity: .95 }));
      ring.rotation.x = -Math.PI / 2; tilt.add(ring);
    }
    let moonPivot = null;
    if (p.moon) {
      moonPivot = new THREE.Group(); holder.add(moonPivot);
      const moon = new THREE.Mesh(new THREE.SphereGeometry(.5, 64, 32), new THREE.MeshPhongMaterial({ map: tex(SSS + '2k_moon.jpg'), shininess: 1 }));
      moon.position.x = 4.6; moonPivot.add(moon);
    }
    // feine Umlaufbahn
    const pts = []; for (let i = 0; i <= 256; i++) { const a = i / 256 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * p.d, 0, Math.sin(a) * p.d)); }
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x6f8fd0, transparent: true, opacity: .1 })));
    bodies[p.key] = { def: p, pivot, holder, mesh, clouds, moonPivot, r: p.r, speed: .6 / Math.pow(p.d, 1.5) };
  }
  // Asteroidengürtel
  const N = 3000, ap = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const a = rnd(0, 7), d = rnd(76, 90); ap[i * 3] = Math.cos(a) * d; ap[i * 3 + 1] = rnd(-1.2, 1.2); ap[i * 3 + 2] = Math.sin(a) * d; }
  const ag = new THREE.BufferGeometry(); ag.setAttribute('position', new THREE.BufferAttribute(ap, 3));
  const belt = new THREE.Points(ag, new THREE.PointsMaterial({ color: 0xa89a88, size: .28, sizeAttenuation: true })); scene.add(belt);
  return { scene, cam, bg, sun, glow1, glow2, bodies, belt };
}

const fadeEl = $('fade');
function solarScene(stops, loop, flyby = false) {
  const FLY = 26; let capShown = false;
  if (!SOL) SOL = buildSolar();
  const { scene, cam, bg, sun, glow1, glow2, bodies, belt } = SOL;
  let t = 0, i = -1, phase = 'fly', pt = 0, dur = 0;
  const start = new THREE.Vector3(), startLook = new THREE.Vector3(), look = new THREE.Vector3(), P = new THREE.Vector3(), tmp = new THREE.Vector3(), ctrl = new THREE.Vector3();
  cam.position.set(60, 140, 420); look.set(0, 0, 0); cam.lookAt(look);
  const overview = { key: 'blick', name: 'Unser Sonnensystem', fact: 'Acht Planeten kreisen um die Sonne – und wir fliegen gleich weiter.' };
  function targetOf(stop) {
    if (stop === 'blick') { P.set(0, 0, 0); return { pos: P.clone(), view: new THREE.Vector3(80, 170, 400), r: 0 }; }
    const b = bodies[stop]; b.holder.getWorldPosition(P);
    const r = b.r, distF = stop === 'sonne' ? 4 : stop === 'saturn' ? 4.6 : stop === 'erde' ? 6 : 3.8;
    const toSun = stop === 'sonne' ? new THREE.Vector3(0, 0, 1) : P.clone().multiplyScalar(-1).normalize();
    const sway = .9 + Math.sin(t * .045) * .45;
    toSun.applyAxisAngle(new THREE.Vector3(0, 1, 0), sway);
    const view = toSun.multiplyScalar(r * distF * (1 + Math.sin(t * .03) * .08)).add(new THREE.Vector3(0, r * distF * .28, 0)).add(P);
    return { pos: P.clone(), view, r };
  }
  function nextStop(step = 1) {
    i += step;
    if (i >= stops.length) { if (!loop) { i = stops.length - 1; phase = 'orbit'; return; } i = 0; }
    if (i < 0) i = stops.length - 1;
    start.copy(cam.position); startLook.copy(look);
    const tg = targetOf(stops[i]); dur = Math.min(32, Math.max(13, 10 + start.distanceTo(tg.view) / 14));
    phase = 'fly'; pt = 0;
  }
  function info(stop) {
    const d = stop === 'blick' ? overview : bodies[stop].def; caption(d.name, d.fact, 14000);
    if (stop !== 'blick') {
      const DAT = { sonne: 'an der Sonne', venus: 'an der Venus', erde: 'an der Erde' }, AKK = { sonne: 'die Sonne', venus: 'die Venus', erde: 'die Erde' };
      setTimeout(() => funk(flyby ? `${kap()}, wir fliegen ganz nah ${DAT[stop] || 'am ' + d.name} vorbei!` : `${kap()}, wir haben ${AKK[stop] || 'den ' + d.name} erreicht!`), 2500);
      voice(stop);
    }
  }
  return {
    gl: true, meteors: false,
    cam,
    begin() { if (flyby) { i = 0; pt = 0; } else nextStop(); hint(stops.length > 1 ? '◀ ▶ nächster Halt · OK = Eis-Zauber · Zurück = Menü' : 'OK = Eis-Zauber · Zurück = Menü'); },
    next() { if (flyby) { i = (i + 1) % stops.length; pt = 0; capShown = false; } else if (stops.length > 1) nextStop(1); },
    prev() { if (flyby) { i = (i - 1 + stops.length) % stops.length; pt = 0; capShown = false; } else if (stops.length > 1) nextStop(-1); },
    end() { fadeEl.style.opacity = 0; },
    update(dt) {
      t += dt; pt += dt;
      for (const k in bodies) {
        const b = bodies[k]; if (!b.pivot) continue;
        b.pivot.rotation.y += b.speed * dt * .25; b.mesh.rotation.y += b.def.spin * dt;
        if (b.clouds) b.clouds.rotation.y += b.def.spin * dt * 1.25;
        if (b.moonPivot) b.moonPivot.rotation.y += dt * .05;
      }
      sun.rotation.y += dt * .01; belt.rotation.y += dt * .002;
      const pulse = 1 + Math.sin(t * .5) * .03; glow1.scale.set(70 * pulse, 70 * pulse, 1); glow2.scale.set(160 / pulse, 160 / pulse, 1);
      const stop = stops[i];
      if (flyby) {
        // Vorbeiflug: auf der Sonnenseite dicht am Planeten vorbei, dann Überblendung zum nächsten
        const b = bodies[stop]; b.holder.getWorldPosition(P); const r = b.r;
        const n = stop === 'sonne' ? new THREE.Vector3(0, 0, 1) : P.clone().negate().normalize();
        const side = new THREE.Vector3().crossVectors(n, new THREE.Vector3(0, 1, 0)).normalize();
        const k = stop === 'saturn' ? 3.3 : stop === 'sonne' ? 2.6 : stop === 'jupiter' ? 2.1 : 2.4, L = stop === 'sonne' ? 7 : 11;
        const u = Math.min(1, pt / FLY), along = lerp(-L, L, u) * r;
        cam.position.copy(P).addScaledVector(n, r * k).addScaledVector(side, along).add(new THREE.Vector3(0, r * (.35 + .2 * Math.sin(u * 3)), 0));
        look.copy(P).addScaledVector(side, along * .3);
        fadeEl.style.opacity = Math.max(0, 1 - Math.min(pt / 1.8, (FLY - pt) / 1.8));
        if (pt > 2.5 && !capShown) { capShown = true; info(stop); }
        if (pt >= FLY) { i = (i + 1) % stops.length; pt = 0; capShown = false; }
        cam.lookAt(look); bg.position.copy(cam.position);
        R().render(scene, cam); return;
      }
      const tg = targetOf(stop);
      if (phase === 'fly') {
        const u = Math.min(1, pt / dur), e = ease(u);
        ctrl.copy(start).add(tg.view).multiplyScalar(.5); ctrl.y += start.distanceTo(tg.view) * .22;
        // quadratische Bézierkurve
        tmp.copy(start).multiplyScalar((1 - e) * (1 - e)).addScaledVector(ctrl, 2 * (1 - e) * e).addScaledVector(tg.view, e * e);
        cam.position.copy(tmp);
        look.copy(startLook).lerp(tg.pos, ease(Math.min(1, u * 1.35)));
        if (u >= 1) { phase = 'orbit'; pt = 0; info(stop); }
      } else {
        cam.position.lerp(tg.view, Math.min(1, dt * 1.5)); look.lerp(tg.pos, Math.min(1, dt * 2));
        const stay = stop === 'blick' ? 22 : stop === 'sonne' ? 26 : 34;
        if (loop && pt > stay) nextStop();
      }
      cam.lookAt(look); bg.position.copy(cam.position);
      R().render(scene, cam);
    }
  };
}

/* ---------- Astronomie: echte Positionen von Sternen, Mond, Sonne und Planeten ---------- */
const D2R = Math.PI / 180;
const jdOf = date => date.getTime() / 86400000 + 2440587.5;
const gmstDeg = jd => ((280.46061837 + 360.98564736629 * (jd - 2451545)) % 360 + 360) % 360;
function eclToEq(lon, lat) {
  const e = 23.4393 * D2R, l = lon * D2R, b = lat * D2R;
  return { ra: Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l)) / D2R, dec: Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l)) / D2R };
}
function sunPos(jd) { const d = jd - 2451545, g = (357.529 + .98560028 * d) * D2R; return eclToEq(280.459 + .98564736 * d + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g), 0); }
function moonPos(jd) {
  const d = jd - 2451545, M = (134.963 + 13.064993 * d) * D2R, F = (93.272 + 13.22935 * d) * D2R, D = (297.85 + 12.190749 * d) * D2R, Ms = (357.529 + .98560028 * d) * D2R;
  return eclToEq(218.316 + 13.176396 * d + 6.289 * Math.sin(M) + 1.274 * Math.sin(2 * D - M) + .658 * Math.sin(2 * D) - .186 * Math.sin(Ms), 5.128 * Math.sin(F));
}
const KEPLER = { // JPL-Bahnelemente (gültig 1800–2050)
  Merkur: [.38709927, .00000037, .20563593, .00001906, 7.00497902, -.00594749, 252.2503235, 149472.67411175, 77.45779628, .16047689, 48.33076593, -.12534081],
  Venus: [.72333566, .0000039, .00677672, -.00004107, 3.39467605, -.0007889, 181.9790995, 58517.81538729, 131.60246718, .00268329, 76.67984255, -.27769418],
  Erde: [1.00000261, .00000562, .01671123, -.00004392, -.00001531, -.01294668, 100.46457166, 35999.37244981, 102.93768193, .32327364, 0, 0],
  Mars: [1.52371034, .00001847, .0933941, .00007882, 1.84969142, -.00813131, -4.55343205, 19140.30268499, -23.94362959, .44441088, 49.55953891, -.29257343],
  Jupiter: [5.202887, -.00011607, .04838624, -.00013253, 1.30439695, -.00183714, 34.39644051, 3034.74612775, 14.72847983, .21252668, 100.47390909, .20469106],
  Saturn: [9.53667594, -.0012506, .05386179, -.00050991, 2.48599187, .00193609, 49.95424423, 1222.49362201, 92.59887831, -.41897216, 113.66242448, -.28867794],
};
function helio(k, T) {
  const p = KEPLER[k], a = p[0] + p[1] * T, e = p[2] + p[3] * T, I = (p[4] + p[5] * T) * D2R, L = p[6] + p[7] * T, w = p[8] + p[9] * T, O = p[10] + p[11] * T;
  const M = ((L - w) % 360) * D2R; let E = M + e * Math.sin(M);
  for (let i = 0; i < 8; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const xp = a * (Math.cos(E) - e), yp = a * Math.sqrt(1 - e * e) * Math.sin(E), om = (w - O) * D2R, Om = O * D2R;
  const co = Math.cos(om), so = Math.sin(om), cO = Math.cos(Om), sO = Math.sin(Om), cI = Math.cos(I), sI = Math.sin(I);
  return [(co * cO - so * sO * cI) * xp + (-so * cO - co * sO * cI) * yp, (co * sO + so * cO * cI) * xp + (-so * sO + co * cO * cI) * yp, so * sI * xp + co * sI * yp];
}
function planetPos(k, jd) {
  const T = (jd - 2451545) / 36525, p = helio(k, T), e = helio('Erde', T), ep = 23.4393 * D2R;
  const x = p[0] - e[0], y = p[1] - e[1], z = p[2] - e[2], ye = y * Math.cos(ep) - z * Math.sin(ep), ze = y * Math.sin(ep) + z * Math.cos(ep);
  return { ra: Math.atan2(ye, x) / D2R, dec: Math.atan2(ze, Math.hypot(x, ye)) / D2R };
}
// Himmelskoordinaten -> Richtung für den Beobachter (y = oben, -z = Norden, x = Osten)
function horiz(ra, dec, lst, lat, out) {
  const h = (lst - ra) * D2R, d = dec * D2R, f = lat * D2R, ch = Math.cos(h), cd = Math.cos(d), sd = Math.sin(d), cf = Math.cos(f), sf = Math.sin(f);
  return out.set(-cd * Math.sin(h), sd * sf + cd * ch * cf, -(sd * cf - cd * ch * sf));
}
const azAlt = (az, alt, out = new THREE.Vector3()) => out.set(Math.cos(alt * D2R) * Math.sin(az * D2R), Math.sin(alt * D2R), -Math.cos(alt * D2R) * Math.cos(az * D2R));

/* ---------- Beschriftungen, die an Himmelsobjekten "kleben" ---------- */
const labelsEl = $('labels');
function makeLabels() {
  const pool = new Map(), v = new THREE.Vector3();
  return {
    set(key, text, pos, cam, cls = '', op = 1) {
      let el = pool.get(key); if (!el) { el = document.createElement('div'); labelsEl.appendChild(el); pool.set(key, el); }
      if (el.textContent !== text) el.textContent = text; el.className = cls;
      v.copy(pos).project(cam);
      const vis = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1;
      el.style.opacity = vis ? op : 0;
      if (vis) { el.style.left = ((v.x + 1) / 2 * innerWidth) + 'px'; el.style.top = ((1 - v.y) / 2 * innerHeight) + 'px'; }
    },
    hide(key) { const el = pool.get(key); if (el) el.style.opacity = 0; },
    clear() { labelsEl.innerHTML = ''; pool.clear(); }
  };
}

/* ---------- Szene: Sternenhimmel über dem Geburtsort (Geburtstagshimmel / Sternbilder entdecken) ---------- */
const CON_INFO = {
  UMa: 'Der Große Wagen – sieben helle Sterne bilden einen Wagen mit Deichsel. Er gehört zum Großen Bären.',
  UMi: 'Der Kleine Bär – an seiner Schwanzspitze sitzt der Polarstern. Er zeigt immer nach Norden.',
  Cas: 'Kassiopeia – sie sieht aus wie ein großes W am Himmel. Sie war eine Königin.',
  Cep: 'Kepheus – der König und Mann der Königin Kassiopeia.',
  Ori: 'Orion, der Himmelsjäger – an seinem Gürtel funkeln drei Sterne in einer Reihe.',
  Cyg: 'Der Schwan – er fliegt mit ausgebreiteten Flügeln die Milchstraße entlang.',
  Lyr: 'Die Leier – ein kleines Musikinstrument mit dem hellen Stern Wega.',
  Aql: 'Der Adler – sein hellster Stern Atair ist ein naher Nachbar unserer Sonne.',
  Leo: 'Der Löwe – mit einer Mähne aus Sternen, die wie ein Fragezeichen aussieht.',
  Tau: 'Der Stier – mit dem rötlichen Auge Aldebaran und dem Sternhaufen der Plejaden.',
  Gem: 'Die Zwillinge – zwei Brüder, Kastor und Pollux, die Hand in Hand gehen.',
  Peg: 'Pegasus, das fliegende Pferd – vier Sterne bilden ein großes Quadrat.',
  And: 'Andromeda – hier versteckt sich unsere Nachbargalaxie.',
  Per: 'Perseus, der Held – aus seiner Richtung kommen im August viele Sternschnuppen.',
  Aur: 'Der Fuhrmann – mit dem hellen, gelben Stern Kapella.',
  Boo: 'Der Bärenhüter – er passt auf die Bären auf. Sein Stern Arktur leuchtet orange.',
  CMa: 'Der Große Hund – hier leuchtet Sirius, der hellste Stern am ganzen Nachthimmel.',
  Sco: 'Der Skorpion – mit dem roten Riesenstern Antares in seinem Herzen.',
  Dra: 'Der Drache – er schlängelt sich zwischen den beiden Bären hindurch.',
  Ari: 'Der Widder – ein kleines Sternbild mit zwei hellen Hörnern.',
  Lib: 'Die Waage – vor diesem Sternbild stand die Sonne, als du geboren wurdest.',
};
const PLANET_DE = ['Merkur', 'Venus', 'Mars', 'Jupiter', 'Saturn'];
function bvColor(bv) {
  const t = Math.max(-.4, Math.min(2, bv));
  if (t < .4) { const k = (t + .4) / .8; return [lerp(.62, 1, k), lerp(.74, .98, k), 1]; }
  const k = Math.min(1, (t - .4) / 1.4); return [1, lerp(.98, .72, k), lerp(1, .48, k)];
}
const fmtTime = d => d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Berlin' });
const fmtDate = d => d.toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' });
function berlinDate(day, time) { // Ortszeit Deutschland -> Date (MEZ/MESZ)
  const guess = new Date(`${day}T${time}:00Z`);
  const off = (new Date(guess.toLocaleString('en-US', { timeZone: 'Europe/Berlin' })) - new Date(guess.toLocaleString('en-US', { timeZone: 'UTC' })));
  return new Date(guess.getTime() - off);
}
function skyScene(mode) { // mode: 'geb' = Geburtstagshimmel, 'live' = heute Nacht
  const lat = +PERS.breitengrad || 51, lon = +PERS.laengengrad || 10, ort = PERS.geburtsort || 'dir';
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, .1, 1000);
  const SK = window.SKY || { stars: [], cons: [] }, N = SK.stars.length / 4;
  const L = makeLabels(); const tmp = new THREE.Vector3();
  // Sterne
  const sg = new THREE.BufferGeometry(), spos = new Float32Array(N * 3), scol = new Float32Array(N * 3), ssz = new Float32Array(N), sph = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const mag = SK.stars[i * 4 + 2], c = bvColor(SK.stars[i * 4 + 3]), it = Math.min(1.8, Math.max(.4, 1.5 - mag * .2));
    scol.set([c[0] * it, c[1] * it, c[2] * it], i * 3); ssz[i] = Math.max(2.6, (7.2 - mag) * 2.8); sph[i] = Math.random();
  }
  sg.setAttribute('position', new THREE.BufferAttribute(spos, 3)); sg.setAttribute('scol', new THREE.BufferAttribute(scol, 3));
  sg.setAttribute('size', new THREE.BufferAttribute(ssz, 1)); sg.setAttribute('ph', new THREE.BufferAttribute(sph, 1));
  const SU = { uT: { value: 0 }, uS: { value: 1 }, uB: { value: 1 } };
  const stars = new THREE.Points(sg, new THREE.ShaderMaterial({
    uniforms: SU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float size;attribute float ph;attribute vec3 scol;uniform float uT,uS;varying vec3 vC;
    void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*mv;
    float h=clamp(normalize(position).y,0.0,1.0);float amp=mix(.45,.12,smoothstep(0.0,.4,h));
    float tw=1.0+amp*sin(uT*(1.5+ph*4.0)+ph*60.0);
    gl_PointSize=size*uS*tw;vC=scol*tw*(.3+.7*smoothstep(0.0,.3,h));}`,
    fragmentShader: `uniform float uB;varying vec3 vC;void main(){vec2 p=gl_PointCoord-.5;float d=length(p)*2.0;float a=exp(-d*d*3.0)+.6*exp(-d*d*14.0);if(a<.02)discard;gl_FragColor=vec4(vC*a*uB*1.3,1.0);}`
  }));
  stars.frustumCulled = false; scene.add(stars);
  // Sternbild-Linien
  const segs = [], conRange = {};
  SK.cons.forEach((c, ci) => {
    const s0 = segs.length / 4;
    for (const pl of c.l) for (let k = 0; k + 3 < pl.length; k += 2) segs.push(pl[k], pl[k + 1], pl[k + 2], pl[k + 3]);
    conRange[c.id] = [s0, segs.length / 4, ci];
  });
  const NS = segs.length / 4, lg = new THREE.BufferGeometry(), lpos = new Float32Array(NS * 6), lcol = new Float32Array(NS * 6);
  lg.setAttribute('position', new THREE.BufferAttribute(lpos, 3)); lg.setAttribute('color', new THREE.BufferAttribute(lcol, 3));
  const lines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  lines.frustumCulled = false; scene.add(lines);
  // Himmelshintergrund mit Dämmerung und leichtem Lichtschein der Stadt
  const skyU = { sunDir: { value: new THREE.Vector3() }, twi: { value: 0 } };
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(400, 64, 32), new THREE.ShaderMaterial({
    uniforms: skyU, side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: `uniform vec3 sunDir;uniform float twi;varying vec3 vD;void main(){float y=max(vD.y,0.0);
    vec3 c=mix(vec3(.035,.045,.075),vec3(.004,.006,.014),pow(y,.45))+vec3(.05,.03,.012)*pow(1.0-y,6.0);
    float s=max(dot(vD,normalize(sunDir)),0.0);
    c+=twi*(mix(vec3(.12,.2,.42),vec3(.02,.05,.14),pow(y,.5))+vec3(.75,.32,.1)*pow(s,4.0)*pow(1.0-y,3.0));
    gl_FragColor=vec4(c,1.0);}` })));
  // Echte Milchstraße (ESO-Panorama, galaktische Koordinaten) – richtig am Himmel ausgerichtet wie im Planetarium
  const mwU = { map: { value: BLACK }, h2g: { value: new THREE.Matrix3() }, op: { value: .55 } };
  loadImage([MILKY], im => { mwU.map.value = imgTex(im, 1400); }); // bewusst weich: nur das Leuchten, die Sterne kommen aus dem Katalog
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(390, 64, 32), new THREE.ShaderMaterial({
    uniforms: mwU, side: THREE.BackSide, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: `uniform sampler2D map;uniform mat3 h2g;uniform float op;varying vec3 vD;void main(){vec3 g=normalize(h2g*vD);
    float l=atan(g.y,g.x),b=asin(clamp(g.z,-1.0,1.0));vec3 c=texture2D(map,vec2(.5-l/6.2831853,.5+b/3.1415927)).rgb;
    c=max(c-vec3(.035),0.0)*1.5;float hz=smoothstep(-.02,.25,vD.y);gl_FragColor=vec4(c*op*hz,1.0);}` })));
  const EQ2GAL = new THREE.Matrix3().set(-.0548755604, -.8734370902, -.4838350155, .4941094279, -.4448296300, .7469822445, -.8676661490, -.1980763734, .4559837762);
  const eqM = new THREE.Matrix3(), bx = new THREE.Vector3(), by = new THREE.Vector3(), bz = new THREE.Vector3();
  // Planetariums-Ebene: goldene Sternbild-Linien, Sternkreise und zarte Figuren
  const pc = document.createElement('canvas'); pc.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:2;pointer-events:none';
  document.body.insertBefore(pc, labelsEl); const px = pc.getContext('2d');
  const FIG = { UMa: '🐻', UMi: '🧸', Cas: '👑', Cep: '🤴', Ori: '🏹', Cyg: '🦢', Lyr: '🎵', Aql: '🦅', Leo: '🦁', Tau: '🐂', Gem: '👫', Peg: '🐎', And: '👸', Per: '🛡️', Aur: '🐐', Boo: '🧙', CMa: '🐕', Sco: '🦂', Dra: '🐉', Ari: '🐏', Lib: '⚖️' };
  const FIX = mode === 'sonne' ? 'Lib' : mode === 'tau' ? 'Tau' : null;
  // Tauriden: langsame, helle Sternschnuppen aus dem Sternbild Stier (jedes Jahr Anfang November)
  const tauM = []; let tauNext = 2;
  function drawTaurids(dt) {
    const W = pc.width, H = pc.height; pv.copy(horiz(52, 14, lst0(), lat, new THREE.Vector3())).multiplyScalar(200).project(cam);
    const rx = (pv.x + 1) / 2 * W, ry = (1 - pv.y) / 2 * H;
    if ((tauNext -= dt) < 0) {
      tauNext = rnd(1.5, 4.5); const a = rnd(0, 6.283), d = rnd(.08, .4) * H;
      tauM.push({ x: rx + Math.cos(a) * d, y: ry + Math.sin(a) * d, dx: Math.cos(a), dy: Math.sin(a), age: 0, life: rnd(1.4, 2.4), b: rnd(.6, 1) });
    }
    px.save(); px.lineCap = 'round';
    for (let i = tauM.length - 1; i >= 0; i--) {
      const m = tauM[i]; m.age += dt; if (m.age > m.life) { tauM.splice(i, 1); continue; }
      const sp = H * .16, hx = m.x + m.dx * sp * m.age, hy = m.y + m.dy * sp * m.age, tl = Math.min(m.age * sp, H * .18);
      const f = Math.sin(Math.PI * m.age / m.life) * m.b, g = px.createLinearGradient(hx, hy, hx - m.dx * tl, hy - m.dy * tl);
      g.addColorStop(0, `rgba(255,240,210,${f})`); g.addColorStop(1, 'rgba(255,170,90,0)');
      px.strokeStyle = g; px.lineWidth = H * .004; px.shadowColor = 'rgba(255,200,120,.9)'; px.shadowBlur = H * .01;
      px.beginPath(); px.moveTo(hx, hy); px.lineTo(hx - m.dx * tl, hy - m.dy * tl); px.stroke();
      px.fillStyle = `rgba(255,250,235,${f})`; px.beginPath(); px.arc(hx, hy, H * .004, 0, 6.283); px.fill();
    }
    px.restore();
  }
  const pv = new THREE.Vector3();
  function drawPlanetarium(key, rev, op) {
    const W = pc.width = innerWidth * Math.min(devicePixelRatio || 1, 2), H = pc.height = innerHeight * Math.min(devicePixelRatio || 1, 2);
    if (!key || op <= 0) return;
    const [a, b] = conRange[key], pts = [];
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let s = a; s < b; s++) for (const o of [0, 3]) {
      pv.set(lpos[s * 6 + o], lpos[s * 6 + o + 1], lpos[s * 6 + o + 2]).project(cam);
      if (pv.z > 1) return; const x = (pv.x + 1) / 2 * W, y = (1 - pv.y) / 2 * H; pts.push(x, y);
      x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
    }
    // Figur
    if (FIG[key]) {
      const sz = Math.max(x1 - x0, y1 - y0) * 1.05;
      px.save(); px.globalAlpha = .1 * op * Math.min(1, rev * 1.3); px.filter = `grayscale(1) sepia(1) saturate(2.5) hue-rotate(-12deg) brightness(1.25) blur(${H * .0012}px)`;
      px.font = `${sz}px serif`; px.textAlign = 'center'; px.textBaseline = 'middle'; px.fillText(FIG[key], (x0 + x1) / 2, (y0 + y1) / 2); px.restore();
    }
    // goldene Linien
    const n = pts.length / 4, upto = rev * n;
    px.save(); px.lineCap = 'round'; px.strokeStyle = `rgba(255,214,140,${.85 * op})`; px.shadowColor = 'rgba(255,190,90,.9)'; px.shadowBlur = H * .012; px.lineWidth = H * .0022;
    px.beginPath();
    for (let i = 0; i < n && i < upto; i++) { const f = Math.min(1, upto - i), j = i * 4; px.moveTo(pts[j], pts[j + 1]); px.lineTo(pts[j] + (pts[j + 2] - pts[j]) * f, pts[j + 1] + (pts[j + 3] - pts[j + 1]) * f); }
    px.stroke();
    // Sternkreise
    px.lineWidth = H * .0012; px.shadowBlur = H * .006; px.strokeStyle = `rgba(255,230,180,${.7 * op})`;
    for (let i = 0; i < pts.length && i / 2 < upto * 2; i += 2) { px.beginPath(); px.arc(pts[i], pts[i + 1], H * .009, 0, 6.2832); px.stroke(); }
    px.restore();
  }
  // Horizont: Schwarzwald-Hügel mit Tannen-Silhouette
  const GN = 1440, gp = [], gi = [];
  const hash = i => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
  for (let i = 0; i <= GN; i++) {
    const az = i / GN * 360, a = az * D2R;
    let h = 1.6 + 1.3 * Math.sin(a * 2 + 1) + .9 * Math.sin(a * 5 + .3) + .5 * Math.sin(a * 13 + 2);
    const tree = Math.floor(i / 4), f = (i % 4) / 4, tw = hash(tree) > .25 ? (1 - Math.abs(2 * f - 1)) * (.7 + hash(tree + .5) * 1.6) : 0;
    h = Math.max(.6, h) + tw;
    const top = azAlt(az, h).multiplyScalar(150), bot = azAlt(az, -60).multiplyScalar(150);
    gp.push(top.x, top.y, top.z, bot.x, bot.y, bot.z);
    if (i < GN) { const b = i * 2; gi.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
  }
  const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3)); gg.setIndex(gi);
  const ground = new THREE.Mesh(gg, new THREE.MeshBasicMaterial({ color: 0x020306, side: THREE.DoubleSide })); scene.add(ground);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(150, 64), new THREE.MeshBasicMaterial({ color: 0x020306, side: THREE.DoubleSide }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -60; scene.add(floor);
  // Mond (echte Phase durch Sonnenlicht) und Planeten
  const sunLight = new THREE.DirectionalLight(0xffffff, 3); scene.add(sunLight, sunLight.target);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(4.2, 64, 32), new THREE.MeshLambertMaterial({ map: tex(SSS + '2k_moon.jpg') }));
  const moonGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex([[0, 'rgba(255,250,235,.45)'], [.3, 'rgba(220,230,255,.12)'], [1, 'rgba(200,210,255,0)']]), blending: THREE.AdditiveBlending, depthWrite: false }));
  moonGlow.scale.set(40, 40, 1); scene.add(moon, moonGlow);
  let sunSp = null;
  if (mode === 'sonne') { sunSp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex([[0, 'rgba(255,255,245,1)'], [.08, 'rgba(255,245,210,1)'], [.2, 'rgba(255,210,120,.35)'], [1, 'rgba(255,160,60,0)']]), blending: THREE.AdditiveBlending, depthWrite: false })); sunSp.scale.set(70, 70, 1); scene.add(sunSp); }
  const plSprites = PLANET_DE.map(n => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex([[0, 'rgba(255,250,230,1)'], [.15, 'rgba(255,240,200,.7)'], [.5, 'rgba(255,220,160,.08)'], [1, 'rgba(255,200,120,0)']]), blending: THREE.AdditiveBlending, depthWrite: false })); s.scale.set(n === 'Jupiter' || n === 'Venus' ? 7 : 5, n === 'Jupiter' || n === 'Venus' ? 7 : 5, 1); scene.add(s); return s; });
  // Zeit
  const birth = PERS.geburtstag ? berlinDate(PERS.geburtstag, PERS.geburtszeit || '20:00') : new Date();
  let simStart, speed, birthShown = false;
  if (mode === 'geb') { simStart = birth.getTime() - 25 * 60e3; speed = 20; } // kurz vor der Geburt beginnen, dann in die Nacht hinein
  else if (mode === 'sonne') { simStart = berlinDate(PERS.geburtstag || '2020-11-01', '13:00').getTime(); speed = 0; }
  else if (mode === 'tau') { simStart = berlinDate(PERS.geburtstag || '2020-11-01', '21:30').getTime(); speed = 25; }
  else {
    simStart = Date.now(); speed = 30;
    const hb = +new Date().toLocaleString('en-US', { timeZone: 'Europe/Berlin', hour: 'numeric', hour12: false });
    if (hb >= 7 && hb < 20) simStart = berlinDate(new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' }), '20:30').getTime(); // tagsüber: heute Abend zeigen
  }
  const simEnd = simStart + 13 * 3600e3;
  let sim = simStart, t = 0, lastAstro = -1;
  const look = new THREE.Vector3(0, .4, -1).normalize(), want = new THREE.Vector3();
  const ORDER = Object.keys(CON_INFO).filter(k => conRange[k]);
  let hiIdx = -1, hiKey = null, hiT = 0, oi = 0;
  const conDir = {};
  function pickNext() {
    for (let n = 0; n < ORDER.length; n++) {
      const k = ORDER[(oi++) % ORDER.length], d = conDir[k];
      if (d && d.y > Math.sin(18 * D2R)) { hiKey = k; hiT = 0; const c = SK.cons[conRange[k][2]]; caption(c.de, CON_INFO[k], 15000); return; }
    }
    hiKey = null;
  }
  const lst0 = () => gmstDeg(jdOf(new Date(sim))) + lon;
  function update(dt) {
    t += dt; SU.uT.value = t; SU.uS.value = Math.min(devicePixelRatio || 1, 1.5) * innerHeight / 1080;
    if (mode === 'geb') speed = sim < birth.getTime() + 8 * 60e3 ? 20 : 140; // zur Geburtszeit langsam, danach schneller in die Nacht
    sim += dt * 1000 * speed; if (sim > simEnd) { sim = simStart; birthShown = false; }
    const date = new Date(sim), jd = jdOf(date), lst = gmstDeg(jd) + lon;
    for (let i = 0; i < N; i++) { horiz(SK.stars[i * 4], SK.stars[i * 4 + 1], lst, lat, tmp).multiplyScalar(200); spos[i * 3] = tmp.x; spos[i * 3 + 1] = tmp.y; spos[i * 3 + 2] = tmp.z; }
    sg.attributes.position.needsUpdate = true;
    for (let s = 0; s < NS; s++) {
      horiz(segs[s * 4], segs[s * 4 + 1], lst, lat, tmp).multiplyScalar(199); lpos.set([tmp.x, tmp.y, tmp.z], s * 6);
      horiz(segs[s * 4 + 2], segs[s * 4 + 3], lst, lat, tmp).multiplyScalar(199); lpos.set([tmp.x, tmp.y, tmp.z], s * 6 + 3);
    }
    lg.attributes.position.needsUpdate = true;
    for (const c of SK.cons) conDir[c.id] = horiz(c.ra, c.dec, lst, lat, conDir[c.id] || new THREE.Vector3());
    horiz(0, 0, lst, lat, bx); horiz(90, 0, lst, lat, by); horiz(0, 90, lst, lat, bz);
    eqM.set(bx.x, bx.y, bx.z, by.x, by.y, by.z, bz.x, bz.y, bz.z); // Horizont -> Äquator
    mwU.h2g.value.multiplyMatrices(EQ2GAL, eqM);
    // Sonne, Dämmerung, Mond, Planeten
    const sp = sunPos(jd), sd = horiz(sp.ra, sp.dec, lst, lat, new THREE.Vector3()), sunAlt = Math.asin(sd.y) / D2R;
    // Am Tag (Sonne, Geburt um die Mittagszeit) wird der Himmel "durchsichtig": man sieht die Sterne, die sonst die Sonne überstrahlt
    const twi = mode === 'sonne' ? 0 : THREE.MathUtils.smoothstep(sunAlt, -18, -3) * (mode === 'geb' ? .3 : 1);
    if (sunSp) { sunSp.position.copy(sd).multiplyScalar(185); L.set('sonne', 'Sonne', tmp.copy(sd).multiplyScalar(185).add(new THREE.Vector3(0, -14, 0)), cam, 'pl'); } skyU.twi.value = twi; skyU.sunDir.value.copy(sd); SU.uB.value = 1 - twi * .92;
    const mp = moonPos(jd), md = horiz(mp.ra, mp.dec, lst, lat, new THREE.Vector3());
    moon.position.copy(md).multiplyScalar(180); moonGlow.position.copy(moon.position); moon.lookAt(0, 0, 0);
    sunLight.position.copy(moon.position).addScaledVector(sd, 100); sunLight.target.position.copy(moon.position);
    moon.visible = moonGlow.visible = md.y > -.05;
    if (moon.visible) L.set('mond', 'Mond', tmp.copy(moon.position).add(new THREE.Vector3(0, -9, 0)), cam, 'pl', 1 - twi * .5); else L.hide('mond');
    PLANET_DE.forEach((n, k) => {
      const pp = planetPos(n, jd), pd = horiz(pp.ra, pp.dec, lst, lat, new THREE.Vector3());
      plSprites[k].position.copy(pd).multiplyScalar(195); plSprites[k].visible = pd.y > 0;
      if (pd.y > .02) L.set('p' + n, n, tmp.copy(pd).multiplyScalar(195).add(new THREE.Vector3(0, -5, 0)), cam, 'pl', .85 - twi * .6); else L.hide('p' + n);
    });
    // Sternbilder: eins nach dem anderen hervorheben
    hiT += dt;
    if (FIX) { if (t > 3) { hiKey = FIX; hiT = Math.min(hiT, 14); } }
    else if (!hiKey || hiT > 24) { if (t > (mode === 'geb' ? 14 : 4)) pickNext(); }
    const base = .018;
    for (const k in conRange) {
      const [a, b] = conRange[k]; const isHi = k === hiKey;
      const rev = isHi ? Math.min(1, hiT / 5) : 0, fadeOut = isHi ? Math.min(1, (24 - hiT) / 3) : 1;
      for (let s = a; s < b; s++) {
        const on = base;
        const r = .55 * on, g = .72 * on, bl = 1 * on; lcol.set([r, g, bl, r, g, bl], s * 6);
      }
      if (isHi && conDir[k]) L.set('c' + k, SK.cons[conRange[k][2]].de, tmp.copy(conDir[k]).multiplyScalar(190), cam, 'con', Math.min(1, hiT / 3) * fadeOut); else L.hide('c' + k);
    }
    mwU.op.value = .55 * (1 - twi);
    lg.attributes.color.needsUpdate = true;
    // Kamera: ruhig schweifen bzw. zum hervorgehobenen Sternbild schauen
    if (mode === 'sonne') { want.copy(sd); want.y = Math.max(want.y, .32); }
    else if (hiKey && conDir[hiKey]) { want.copy(conDir[hiKey]); want.y = Math.max(want.y, .3); }
    else azAlt(160 + Math.sin(t * .02) * 70, 32 + Math.sin(t * .015) * 10, want);
    look.lerp(want.normalize(), Math.min(1, dt * .25)).normalize();
    cam.lookAt(look);
    R().render(scene, cam);
    drawPlanetarium(hiKey, Math.min(1, hiT / 6), hiKey ? Math.min(1, hiT / 2, (24 - hiT) / 3) : 0);
    if (mode === 'tau') drawTaurids(dt);
    // Uhr und Geburtsmoment
    $('clock').textContent = `${fmtDate(date)} · ${fmtTime(date)} Uhr · ${ort}`;
    if (mode === 'geb' && !birthShown && Math.abs(sim - birth.getTime()) < speed * 1000 * .6) {
      birthShown = true; caption(`${fmtTime(birth)} Uhr – ${PERS.name || 'du'} ist geboren!`, `So standen die Sterne über ${ort} in diesem Moment – versteckt hinter dem hellen Mittagshimmel.`, 16000);
      if (PERS.name) funk(`${PERS.name}, genau in diesem Augenblick bist du auf die Welt gekommen. Die Sterne haben für dich geleuchtet!`, 15000);
      Music.melody([[79, 1], [83, 1], [86, 2], [88, 1], [86, 3]], .5); voice('himmel');
    }
  }
  return {
    gl: true, meteors: mode !== 'tau', cam,
    begin() {
      $('clock').style.opacity = 1;
      if (mode === 'geb') { caption(`Der Himmel über ${ort}`, `Am ${fmtDate(birth)} – dem Tag, an dem ${PERS.name || 'du'} geboren wurde. Am Tag sieht man die Sterne nicht, aber sie sind trotzdem da!`, 13000); }
      else if (mode === 'sonne') {
        caption('Deine Sonne stand in der Waage', `Am ${fmtDate(birth)} stand die Sonne vor dem Sternbild Waage. Tagsüber sieht man die Sterne nur nicht – die Sonne ist viel zu hell.`, 16000);
        setTimeout(() => funk(`${kap()}, so sähe der Himmel an deinem Geburtstag mittags aus – ganz ohne blauen Himmel!`), 7000);
      } else if (mode === 'tau') {
        caption('Geburtstags-Sternschnuppen', 'Die Tauriden: Jedes Jahr um deinen Geburtstag fliegt die Erde durch den Staub des Kometen Encke. Die Sternschnuppen kommen aus dem Sternbild Stier.', 16000);
        setTimeout(() => funk(`${kap()}, diese Sternschnuppen kommen jedes Jahr zu deinem Geburtstag. Wünsch dir was!`), 9000);
      }
      else { caption('Sternbilder entdecken', `Der echte Himmel heute Nacht über ${ort}`, 10000); funk(`${kap()}, schau mal nach oben! Welche Sternbilder findest du?`); }
      hint('◀ ▶ nächstes Sternbild · OK = Eis-Zauber · Zurück = Menü');
    },
    next() { pickNext(); }, prev() { oi = Math.max(0, oi - 2); pickNext(); },
    update, end() { L.clear(); pc.remove(); $('clock').style.opacity = 0; }, _dbg: () => ({ proj: (ra, dec) => { const d = new Date(sim), v = horiz(ra, dec, gmstDeg(jdOf(d)) + lon, lat, new THREE.Vector3()).multiplyScalar(200).project(cam); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight, v.z]; }, SU, sp: Array.from(spos.slice(0, 9)), sz: Array.from(ssz.slice(0, 3)), sc: Array.from(scol.slice(0, 6)) })
  };
}

/* ---------- Deine Sterne: alles rund um den Geburtstag ---------- */
const BIRTH = () => PERS.geburtstag ? berlinDate(PERS.geburtstag, PERS.geburtszeit || '20:00') : new Date(Date.now() - 4 * 365.25 * 864e5);
const yearsSinceBirth = () => (Date.now() - BIRTH().getTime()) / (365.25 * 864e5);
// NASA "What did Hubble see on your birthday?": der Pferdekopfnebel (Infrarot)
const BDAY_PIC = { id: 'heic1307a', base: HUB, name: 'Pferdekopfnebel', sub: 'Dein Hubble-Geburtstagsbild', credit: 'NASA, ESA, Hubble Heritage Team (STScI/AURA)', funk: 'Dieses Bild hat das Hubble-Teleskop für deinen Geburtstag ausgesucht: den Pferdekopfnebel!' };
const dirRaDec = (ra, dec, out = new THREE.Vector3()) => out.set(Math.cos(dec * D2R) * Math.cos(ra * D2R), Math.sin(dec * D2R), -Math.cos(dec * D2R) * Math.sin(ra * D2R));
function overlayText(cls) { const d = document.createElement('div'); d.className = 'overlay ' + cls; document.body.insertBefore(d, labelsEl); return d; }

// Lichtblase: das Licht vom Geburtstag fliegt seitdem ins All
const NEAR = [['Proxima Centauri', 4.24, 217.4, -62.7], ['Barnards Pfeilstern', 5.96, 269.5, 4.7], ['Wolf 359', 7.9, 164.1, 7], ['Lalande 21185', 8.3, 165.8, 36],
  ['Sirius', 8.6, 101.3, -16.7], ['Luyten 726-8', 8.7, 24.8, -18], ['Ross 154', 9.7, 282.5, -23.8], ['Epsilon Eridani', 10.5, 53.2, -9.5], ['Lacaille 9352', 10.7, 346.5, -35.9], ['Ross 128', 11, 176.9, .8],
  ['61 Cygni', 11.4, 316.7, 38.7], ['Prokyon', 11.5, 114.8, 5.2], ['Tau Ceti', 11.9, 26, -15.9], ['Epsilon Indi', 11.9, 330.8, -56.8], ['Atair', 16.7, 297.7, 8.9], ['Wega', 25, 279.2, 38.8], ['Fomalhaut', 25.1, 344.4, -29.6]];
function lightScene() {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, .1, 2000), L = makeLabels(), SC = 4;
  const bg = dustPoints(3000, 0xffffff, .9), bp = bg.geometry.attributes.position.array;
  for (let i = 0; i < bp.length; i += 3) { const v = dirRaDec(rnd(0, 360), Math.asin(rnd(-1, 1)) / D2R).multiplyScalar(rnd(500, 900)); bp[i] = v.x; bp[i + 1] = v.y; bp[i + 2] = v.z; }
  scene.add(bg);
  const glow = (c, s) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex([[0, 'rgba(255,255,255,1)'], [.12, c], [1, 'rgba(0,0,0,0)']]), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); sp.scale.set(s, s, 1); scene.add(sp); return sp; };
  glow('rgba(255,220,140,.6)', 9); L.set('sun', 'Sonne & Erde', new THREE.Vector3(0, -3, 0), cam, 'pl');
  const stars = NEAR.map(([n, ly, ra, dec]) => ({ n, ly, pos: dirRaDec(ra, dec).multiplyScalar(ly * SC), sp: glow('rgba(170,200,255,.5)', 4), hit: false }));
  stars.forEach(s => s.sp.position.copy(s.pos));
  const bu = { r: { value: .1 }, t: { value: 0 } };
  const bubble = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 48), new THREE.ShaderMaterial({
    uniforms: bu, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'varying vec3 vN,vV,vP;void main(){vP=position;vec4 mv=modelViewMatrix*vec4(position,1.0);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
    fragmentShader: `uniform float t;varying vec3 vN,vV,vP;void main(){float f=pow(1.0-abs(dot(vN,vV)),2.5);
      float w=.5+.5*sin(vP.y*18.0-t*2.0+sin(vP.x*9.0+t)*1.5);vec3 c=mix(vec3(1.0,.75,.35),vec3(.55,.8,1.0),w);gl_FragColor=vec4(c*(f*.85+.03),1.0);}` }));
  scene.add(bubble);
  const age = yearsSinceBirth(), nx = NEAR.find(s => s[1] > age);
  const next = nx && { n: nx[0], when: new Date(BIRTH().getTime() + nx[1] * 365.25 * 864e5).toLocaleDateString('de-DE', { month: 'long', year: 'numeric' }) };
  let t = 0;
  return {
    gl: true, meteors: false, cam,
    begin() {
      caption(`${PERS.name || 'Deine'}s Lichtblase`.replace('Deines', 'Deine'), 'Das Licht der Erde von deinem Geburtstag fliegt seitdem durchs All – jedes Jahr ein Lichtjahr weiter.', 14000);
      hint('OK = Eis-Zauber · Zurück = Menü');
    },
    update(dt) {
      t += dt; bu.t.value = t;
      const k = Math.min(1, t / 28), ease = 1 - Math.pow(1 - k, 2), yrs = age * ease, r = Math.max(.1, yrs * SC) * (1 + .01 * Math.sin(t * 2));
      bubble.scale.setScalar(r);
      for (const s of stars) {
        const inside = s.ly <= yrs;
        if (inside && !s.hit) { s.hit = true; s.sp.material.color.setRGB(1, .82, .45); s.sp.scale.set(7, 7, 1); if (t > 2) funk(`Dein Geburtstagslicht ist bei ${s.n} angekommen!`, 6000); }
        L.set(s.n, s.n + (inside ? ' ✓' : ''), tmp.copy(s.pos).add(new THREE.Vector3(0, -2.6, 0)), cam, inside ? 'pl' : '', inside ? 1 : .55);
      }
      if (k >= 1 && !this.done) {
        this.done = true;
        caption(`${Math.floor(age)} Jahre – ${(age * 9.46).toFixed(1).replace('.', ',')} Billionen Kilometer`, next ? `Im ${next.when} erreicht dein Geburtstagslicht ${next.n} – den nächsten Stern nach der Sonne!`.replace(' – den nächsten Stern nach der Sonne', next.n === 'Proxima Centauri' ? ' – den nächsten Stern nach der Sonne' : '') : 'Dein Licht ist schon an all diesen Sternen vorbei!', 20000);
      }
      const d = Math.max(45, age * SC * 2.6 + 30), a = t * .04;
      cam.position.set(Math.sin(a) * d, d * .35 + Math.sin(t * .03) * 8, Math.cos(a) * d); cam.lookAt(0, 0, 0);
      R().render(scene, cam);
    },
    end() { L.clear(); }
  };
}
const tmp = new THREE.Vector3();

// Reise-Zähler: so weit ist das Kind mit der Erde schon um die Sonne gereist
function travelScene() {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, .1, 3000), L = makeLabels(), RO = 40;
  const bg = dustPoints(2500, 0xffffff, 1.1), bp = bg.geometry.attributes.position.array;
  for (let i = 0; i < bp.length; i += 3) { const v = dirRaDec(rnd(0, 360), Math.asin(rnd(-1, 1)) / D2R).multiplyScalar(rnd(800, 1200)); bp[i] = v.x; bp[i + 1] = v.y; bp[i + 2] = v.z; }
  scene.add(bg);
  const sun = new THREE.Mesh(new THREE.SphereGeometry(6, 48, 24), new THREE.MeshBasicMaterial({ map: tex(SSS + SUN.tex) })); scene.add(sun);
  const sg = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex([[0, 'rgba(255,230,160,.9)'], [.25, 'rgba(255,170,60,.3)'], [1, 'rgba(255,120,0,0)']]), blending: THREE.AdditiveBlending, depthWrite: false })); sg.scale.set(40, 40, 1); scene.add(sg);
  scene.add(new THREE.PointLight(0xffffff, 3, 0, 0), new THREE.AmbientLight(0xffffff, .06));
  const earth = new THREE.Mesh(new THREE.SphereGeometry(2.4, 48, 24), new THREE.MeshLambertMaterial({ map: tex(SSS + '2k_earth_daymap.jpg') })); scene.add(earth);
  const age = yearsSinceBirth(), LAP = 7, NP = 2400;
  const trail = new THREE.BufferGeometry(), tp = new Float32Array(NP * 3); trail.setAttribute('position', new THREE.BufferAttribute(tp, 3)); trail.setDrawRange(0, 0);
  scene.add(new THREE.Line(trail, new THREE.LineBasicMaterial({ color: 0xffd28a, transparent: true, opacity: .85, blending: THREE.AdditiveBlending })));
  const a0 = (sunPos(jdOf(BIRTH())).ra + 180) * D2R, posAt = (y, out) => out.set(Math.cos(a0 + y * 6.2832) * RO, y * LAP - age * LAP / 2, -Math.sin(a0 + y * 6.2832) * RO);
  const ov = overlayText('counter'); let t = 0;
  const fmt = n => Math.round(n).toLocaleString('de-DE');
  return {
    gl: true, meteors: false, cam,
    begin() { caption('Deine Reise um die Sonne', `Seit deiner Geburt fliegst du mit der Erde um die Sonne – jede Runde ist ein Geburtstag.`, 14000); setTimeout(() => funk(`${kap()}, du bist schon eine richtige Weltraumreisende!`), 16000); hint('OK = Eis-Zauber · Zurück = Menü'); },
    update(dt) {
      t += dt;
      const k = Math.min(1, t / 26), y = k < 1 ? age * (1 - Math.pow(1 - k, 2)) : yearsSinceBirth();
      const n = Math.min(NP, Math.ceil(y / age * (NP - 1)) + 1);
      for (let i = 0; i < n; i++) { posAt(y * i / Math.max(1, n - 1), tmp); tp.set([tmp.x, tmp.y, tmp.z], i * 3); }
      trail.attributes.position.needsUpdate = true; trail.setDrawRange(0, n);
      posAt(y, earth.position); earth.rotation.y += dt * 2;
      for (let b = 1; b <= Math.floor(y); b++) L.set('b' + b, `🎂 ${b}. Geburtstag`, posAt(b, new THREE.Vector3()).add(new THREE.Vector3(0, 3.5, 0)), cam, 'con', .9);
      L.set('e', 'Du bist hier!', tmp.copy(earth.position).add(new THREE.Vector3(0, -4.5, 0)), cam, 'pl');
      ov.innerHTML = `<b>${fmt(y * 940e6)} km</b><span>durchs All gereist · ${Math.floor(y)} Runden um die Sonne</span>`;
      const ca = t * .05 + 1, d = 120;
      cam.position.set(Math.sin(ca) * d, 55 + Math.sin(t * .04) * 15, Math.cos(ca) * d); cam.lookAt(0, 0, 0);
      R().render(scene, cam);
    },
    _sun: sun, _earth: earth, end() { L.clear(); ov.remove(); }
  };
}

// Mond bei der Geburt – und drei Tage später der Blutmond (totale Mondfinsternis)
function moonScene() {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, .1, 2000);
  const bg = dustPoints(2000, 0xffffff, 1), bp = bg.geometry.attributes.position.array;
  for (let i = 0; i < bp.length; i += 3) { const v = dirRaDec(rnd(0, 360), Math.asin(rnd(-1, 1)) / D2R).multiplyScalar(rnd(500, 900)); bp[i] = v.x; bp[i + 1] = v.y; bp[i + 2] = v.z; }
  scene.add(bg);
  const jd = jdOf(BIRTH()), s = sunPos(jd), m = moonPos(jd);
  const el = Math.acos(Math.sin(s.dec * D2R) * Math.sin(m.dec * D2R) + Math.cos(s.dec * D2R) * Math.cos(m.dec * D2R) * Math.cos((m.ra - s.ra) * D2R)), ph0 = Math.PI - el;
  const pct = Math.round((1 + Math.cos(ph0)) / 2 * 100);
  const U = { map: { value: tex(SSS + '2k_moon.jpg') }, ld: { value: new THREE.Vector3() }, sh: { value: new THREE.Vector3(-9, .3, 0) } };
  const moon = new THREE.Mesh(new THREE.SphereGeometry(10, 96, 48), new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: 'varying vec3 vN;varying vec2 vUv,vQ;void main(){vUv=uv;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.0);vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);vQ=(mv.xy-c.xy)/10.0;gl_Position=projectionMatrix*mv;}',
    fragmentShader: `uniform sampler2D map;uniform vec3 ld,sh;varying vec3 vN;varying vec2 vUv,vQ;void main(){vec3 tx=texture2D(map,vUv).rgb;
      float lam=smoothstep(-.05,.25,dot(vN,normalize(ld)));vec3 c=tx*lam*1.25+tx*.015;
      float d=length(vQ-sh.xy),um=(1.0-smoothstep(2.5,2.75,d))*sh.z,pen=(1.0-smoothstep(2.7,4.8,d))*sh.z;
      c*=1.0-.4*pen;vec3 red=tx*vec3(1.25,.38,.14)*(.75+.6*smoothstep(0.0,2.6,d));c=mix(c,red,um);gl_FragColor=vec4(c,1.0);}` }));
  scene.add(moon); cam.position.set(0, 0, 38);
  let t = 0, stage = -1;
  const S1 = () => caption('Der Mond bei deiner Geburt', `${pct} % beleuchtet – fast schon Vollmond. So hat er in deiner ersten Nacht geleuchtet.`, 14000);
  return {
    gl: true, meteors: false, cam,
    begin() { hint('OK = Eis-Zauber · Zurück = Menü'); },
    update(dt) {
      t += dt; const T = t % 72;
      const st = T < 16 ? 0 : T < 24 ? 1 : 2;
      if (st !== stage) {
        stage = st;
        if (st === 0) S1();
        if (st === 1) caption('Drei Tage später: Vollmond', `Am ${fmtDate(new Date(BIRTH().getTime() + 3 * 864e5))} stand die Erde genau zwischen Sonne und Mond …`, 9000);
        if (st === 2) { caption('Totale Mondfinsternis – der Blutmond', 'Der Schatten der Erde wandert über den Mond und färbt ihn rot.', 16000); setTimeout(() => funk(`${kap()}, der Mond wird rot, weil alle Sonnenauf- und -untergänge der Erde ihn gleichzeitig anleuchten!`, 11000), 14000); }
      }
      const ph = st === 0 ? ph0 : st === 1 ? ph0 * (1 - THREE.MathUtils.smoothstep(T, 16, 23)) : 0;
      U.ld.value.set(Math.sin(ph), .05, Math.cos(ph));
      if (st === 2) { const k = (T - 24) / 42; U.sh.value.set(-9 + 18 * Math.min(1, k), .3, Math.min(1, (T - 24) / 2, (72 - T) / 3)); } else U.sh.value.z = 0;
      moon.rotation.y = -1.6 + Math.sin(t * .02) * .1; cam.position.x = Math.sin(t * .05) * 1.5;
      cam.lookAt(0, 0, 0); R().render(scene, cam);
    },
    _U: U, _t: () => t,
    end() { }
  };
}

/* ---------- Szene: Geburtstags-Show ---------- */
const HAPPY = [[67, .75], [67, .25], [69, 1], [67, 1], [72, 1], [71, 2], [67, .75], [67, .25], [69, 1], [67, 1], [74, 1], [72, 2],
  [67, .75], [67, .25], [79, 1], [76, 1], [72, 1], [71, 1], [69, 2], [77, .75], [77, .25], [76, 1], [72, 1], [74, 1], [72, 3]];
function ageNow() {
  if (!PERS.geburtstag) return 0; const b = new Date(PERS.geburtstag + 'T00:00:00'), n = new Date();
  return n.getFullYear() - b.getFullYear() - ((n.getMonth() < b.getMonth() || (n.getMonth() === b.getMonth() && n.getDate() < b.getDate())) ? 1 : 0);
}
function textPoints(lines, n) {
  const W = 1600, H = 640, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
  const fs = lines.length === 1 ? 330 : 190;
  lines.forEach((l, i) => {
    let f = fs; const font = s => `700 ${s}px "Segoe UI", Roboto, Arial, sans-serif`; x.font = font(f);
    while (x.measureText(l).width > W * .94 && f > 40) { f -= 10; x.font = font(f); }
    x.fillText(l, W / 2, H / 2 + (i - (lines.length - 1) / 2) * fs * 1.12);
  });
  const d = x.getImageData(0, 0, W, H).data, pts = [];
  for (let y = 0; y < H; y += 3) for (let xx = 0; xx < W; xx += 3) if (d[(y * W + xx) * 4 + 3] > 128) pts.push(xx, y);
  const out = new Float32Array(n * 3), SW = Math.min(54, 2 * 42 * Math.tan(27.5 * D2R) * innerWidth / innerHeight * .88);
  for (let i = 0; i < n; i++) {
    const k = pts.length ? Math.floor(Math.random() * pts.length / 2) * 2 : 0;
    out[i * 3] = pts.length ? (pts[k] - W / 2) / W * SW + rnd(-.1, .1) : rnd(-30, 30);
    out[i * 3 + 1] = pts.length ? -(pts[k + 1] - H / 2) / W * SW + rnd(-.1, .1) : rnd(-15, 15);
    out[i * 3 + 2] = rnd(-.5, .5);
  }
  return out;
}
function birthdayScene(auto) {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, .1, 2000);
  cam.position.set(0, 0, 42);
  const bg = dome(MILKY, 900); bg.material.color.setScalar(.55); scene.add(bg);
  const N = 5000, g = new THREE.BufferGeometry(), pos = new Float32Array(N * 3), col = new Float32Array(N * 3), sz = new Float32Array(N), ph = new Float32Array(N), vel = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    pos.set([rnd(-70, 70), rnd(-40, 40), rnd(-600, 30)], i * 3); vel[i] = rnd(.6, 1.4);
    const gold = Math.random() < .65; col.set(gold ? [1, rnd(.78, .9), rnd(.45, .65)] : [rnd(.6, .8), rnd(.78, .9), 1], i * 3);
    sz[i] = rnd(3, 7.5); ph[i] = Math.random();
  }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('scol', new THREE.BufferAttribute(col, 3));
  g.setAttribute('size', new THREE.BufferAttribute(sz, 1)); g.setAttribute('ph', new THREE.BufferAttribute(ph, 1));
  const U = { uT: { value: 0 }, uS: { value: 1 } };
  const pts = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float size;attribute float ph;attribute vec3 scol;uniform float uT,uS;varying vec3 vC;
    void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*mv;float tw=1.0+.35*sin(uT*(2.0+ph*5.0)+ph*50.0);
    gl_PointSize=size*uS*tw*min(2.5,40.0/max(1.0,-mv.z));vC=scol*tw;}`,
    fragmentShader: `varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.0;float a=exp(-d*d*4.0);if(a<.02)discard;gl_FragColor=vec4(vC*a,1.0);}`
  }));
  pts.frustumCulled = false; scene.add(pts);
  const age = ageNow(), name = PERS.name || '';
  const stages = [
    { at: 7, tgt: textPoints([name || '★'], N), cap: null },
    { at: 19, tgt: textPoints(['Alles Gute', 'zum Geburtstag!'], N) },
    age > 0 ? { at: 30, tgt: textPoints([`${age} Jahre`], N) } : null,
    { at: age > 0 ? 40 : 31, swirl: true },
  ].filter(Boolean);
  const END = (age > 0 ? 40 : 31) + 26;
  let t = 0, st = -1, tgt = null, swirl = false, oldMet = S.meteors, melodyPlayed = false;
  const big = $('big');
  return {
    gl: true, meteors: true, cam,
    begin() { S.meteors = 2; Music.start(); },
    update(dt) {
      t += dt; U.uT.value = t; U.uS.value = Math.min(devicePixelRatio || 1, 1.5) * innerHeight / 1080;
      while (st + 1 < stages.length && t >= stages[st + 1].at) {
        st++; const s = stages[st]; swirl = !!s.swirl; tgt = s.tgt || null;
        if (swirl) {
          big.innerHTML = (SHOW_BILD ? `<img src="${SHOW_BILD}" alt="">` : '') + `<div class="t">${esc(JAHR.gruss || PERS.widmung || PERS.geburtstagsgruss)}</div>`;
          big.classList.add('show'); voice('geburtstag');
        }
      }
      if (!melodyPlayed && t > 7.5) { melodyPlayed = true; Music.melody(HAPPY, .44); }
      const k = 1 - Math.exp(-dt * 1.7);
      for (let i = 0; i < N; i++) {
        const j = i * 3;
        if (st < 0) { // Warp-Flug durch die Sterne
          pos[j + 2] += dt * vel[i] * lerp(180, 20, Math.min(1, t / 7));
          if (pos[j + 2] > 40) { pos[j] = rnd(-70, 70); pos[j + 1] = rnd(-40, 40); pos[j + 2] = -600; }
        } else if (swirl) { // Sterne kreisen um das Foto
          const x = pos[j], y = pos[j + 1], a = dt * (.08 + vel[i] * .06), r = Math.hypot(x, y), tr = 30 + vel[i] * 14;
          const ca = Math.cos(a), sa = Math.sin(a), nx = x * ca - y * sa, ny = x * sa + y * ca, f = lerp(1, tr / Math.max(r, .01), k * .5);
          pos[j] = nx * f; pos[j + 1] = ny * f; pos[j + 2] += (rnd(-1, 1) - pos[j + 2]) * k;
        } else {
          const w = .02 * Math.sin(t * 2 + i);
          pos[j] += (tgt[j] - pos[j]) * k * vel[i] + w * .05; pos[j + 1] += (tgt[j + 1] - pos[j + 1]) * k * vel[i]; pos[j + 2] += (tgt[j + 2] - pos[j + 2]) * k * vel[i];
        }
      }
      g.attributes.position.needsUpdate = true;
      bg.rotation.y += dt * .01; cam.position.x = Math.sin(t * .1) * 2; cam.lookAt(0, 0, 0);
      R().render(scene, cam);
      if (t > END) { if (auto) { finishIntro(); } else { t = 0; st = -1; melodyPlayed = false; big.classList.remove('show'); for (let i = 0; i < N; i++) pos[i * 3 + 2] = rnd(-600, 30); } }
    },
    end() { S.meteors = oldMet; big.classList.remove('show'); }
  };
}
function finishIntro() { playing = false; setScene(bgScene()); openMenu(); }
const bgScene = () => Object.assign(domeScene(DOMES[0]), { begin() { } });

/* ---------- Ablaufsteuerung ---------- */
let active = null, playing = false, sleepEnd = 0, asleep = false, last = performance.now();
function setScene(s) {
  if (active && active.end) active.end();
  active = s; glCanvas.style.display = s.gl ? 'block' : 'none'; vid.style.display = s.video ? 'block' : 'none';
  if (s.cam) { s.cam.aspect = innerWidth / innerHeight; s.cam.updateProjectionMatrix(); }
  s.begin && s.begin();
}
/* Gute-Nacht-Reise: eine Szene nach der anderen, immer ruhiger – nach 20 Minuten wird es dunkel */
const NIGHT_MIN = 20;
let tour = null;
function startNight() {
  const list = [
    { min: 4, make: () => domeScene(DOMES[0]) },
    { min: 3, make: () => snowflakeScene() },
    { min: 4, make: () => { const s = videoScene(VID.boden, 0); s.snow = 1; return s; } },
    { min: 3, make: () => nebulaScene(ICE, 0, true) },
    { min: 99, make: () => skyScene('live') },
  ];
  play(list[0].make());
  tour = { list, i: 0, t: 0 }; sleepEnd = performance.now() + NIGHT_MIN * 60000;
  setTimeout(() => { caption('Gute-Nacht-Reise', 'Lehn dich zurück – das Raumschiff fliegt ganz von allein. Gleich wird es leise und dunkel.', 12000); funk(`${kap()}, mach es dir gemütlich. Wir fliegen jetzt ganz langsam durch die Nacht.`, 10000); }, 1500);
}
window.__tour = () => tour; // nur für Tests
function tourStep(dt) {
  if (!tour || !playing) return;
  tour.t += dt;
  const cur = tour.list[tour.i];
  if (tour.t > cur.min * 60 && tour.i < tour.list.length - 1) {
    tour.i++; tour.t = 0; const f = $('fade');
    f.style.transition = 'opacity 2s'; f.style.opacity = 1;
    setTimeout(() => { if (tour) setScene(tour.list[tour.i].make()); f.style.opacity = 0; }, 2000);
  }
}
function play(s) {
  tour = null;
  closeMenu(); playing = true; setScene(s);
  if (S.music) Music.start(); else Music.stop();
  sleepEnd = S.sleep ? performance.now() + S.sleep * 60000 : 0; Music.setFade(1); applyDim(0);
  redEl.style.opacity = 0; nightSaid = false;
  wake();
}
const redEl = $('red'); let nightSaid = false;
function applyDim(extra) { dimEl.style.opacity = Math.min(1, (1 - S.bright) + extra); }
function wake() { if (asleep) { asleep = false; Music.setFade(1); } try { window.Android && Android.wake(); } catch (e) { } }

function frame(now) {
  const dt = Math.min(.1, (now - last) / 1000); last = now;
  if (!asleep) {
    if (sleepEnd && playing) {
      const left = (sleepEnd - now) / 1000;
      // Rotlicht: in der letzten Phase wird alles warm und rötlich (stört den Schlaf weniger)
      const redSpan = Math.min(600, (tour ? NIGHT_MIN : S.sleep) * 30);
      redEl.style.opacity = S.red && left < redSpan ? Math.min(.85, (1 - left / redSpan) * .85) : 0;
      if (left < 150) { const f = Math.max(0, left / 150); Music.setFade(f); applyDim(1 - f); }
      if (left < 170 && !nightSaid) { nightSaid = true; voice('gutenacht'); if (PERS.name) funk(`Gute Nacht, ${PERS.name}. Schlaf gut und träum von den Sternen.`, 14000); }
      if (left <= 0) { asleep = true; Music.stop(); dimEl.style.opacity = 1; try { window.Android && Android.sleepDone(); } catch (e) { } }
    }
    tourStep(dt);
    if (active) active.update(dt);
    drawMeteors(dt, active && active.meteors);
  }
  requestAnimationFrame(frame);
}
window.__dbg = () => ({ cam: active && active.cam && active.cam.position.toArray().map(Math.round), sol: SOL && Object.fromEntries(Object.entries(SOL.bodies).map(([k, b]) => [k, b.holder.getWorldPosition(new THREE.Vector3()).toArray().map(Math.round)])) });
window.__active = () => active;
window.__step = sec => { for (let i = 0; i < sec * 30; i++) active && active.update(1 / 30); }; // nur für Tests

/* ---------- Menü ---------- */
const sleepLabel = () => S.sleep ? `Schlaf-Timer: ${S.sleep} Min` : 'Schlaf-Timer: Aus';
function tile(cls, bg, inner, name, sub, act) {
  return `<button class="tile ${cls}" data-act="${act}">${bg ? `<div class="bg" style="background-image:url('${bg}')"></div>` : ''}${inner || ''}<div class="lbl">${name}${sub ? `<small>${sub}</small>` : ''}</div></button>`;
}
const planetBall = (texName, cls = '') => `<div class="planet ${cls}" style="background-image:url('${net(SSS + texName)}')"></div>`;
let subMenu = null;
function buildSub(nm) {
  const gd = PERS.geburtstag ? fmtDate(berlinDate(PERS.geburtstag, '12:00')) : '';
  let h = `<h1>${nm ? esc(nm.toUpperCase()) + 'S STERNE' : 'DEINE STERNE'}</h1><div class="tag">Alles, was der Himmel zu deinem Geburtstag zeigt${gd ? ' · ' + gd : ''}</div>`;
  h += `<h2>🎂 Geburtstag</h2><div class="row">`;
  h += tile('bday', HAS_START ? CFG.start : '', HAS_START ? '' : '<div class="emo">🎂</div>', 'Geburtstags-Show', nm ? `${nm} in den Sternen` : 'Mit Sternen-Feuerwerk', 'bday');
  if (PERS.geburtstag) h += tile('space', net(DOMES[0].thumb), '', 'Himmel deiner Geburt', `${PERS.geburtszeit} Uhr bis in die Nacht · über ${esc(PERS.geburtsort || '')}`, 'sky:geb');
  h += tile('space', net(picThumb(BDAY_PIC)), '', 'Dein Hubble-Bild', 'Der Pferdekopfnebel – NASA-Bild zu deinem Geburtstag', 'hbday');
  h += `</div><h2>✨ Was der Himmel dir schenkt</h2><div class="row">`;
  h += tile('space', '', '<div class="emo">💫</div>', 'Deine Lichtblase', 'Wie weit dein Geburtstagslicht schon geflogen ist', 'light');
  h += tile('space', '', planetBall('2k_earth_daymap.jpg'), 'Deine Reise um die Sonne', 'So viele Kilometer bist du schon gereist', 'travel');
  h += tile('space', '', planetBall('2k_moon.jpg'), 'Dein Mond & der Blutmond', 'Der Mond bei deiner Geburt – und die Mondfinsternis', 'moonb');
  h += tile('space sun', '', planetBall(SUN.tex), 'Deine Sonne in der Waage', 'Wo die Sonne bei deiner Geburt stand', 'sky:sonne');
  h += tile('space', '', '<div class="emo">🌠</div>', 'Geburtstags-Sternschnuppen', 'Die Tauriden – jedes Jahr zu deinem Geburtstag', 'sky:tau');
  h += tile('space', '', planetBall('2k_jupiter.jpg'), 'Deine Geburtstags-Planeten', 'Jupiter, Saturn & Mars am Abend deiner Geburt', 'gebpl');
  h += `</div><div class="set"><button class="btn" data-act="subback">◀ Zurück zum Hauptmenü</button></div>`;
  return h;
}
function buildMenu() {
  const nm = esc(PERS.name || '');
  let h = `<h1>${esc(CFG.name.toUpperCase())}</h1><div class="tag">${esc(CFG.sub)}</div>`;
  if (subMenu === 'geb') h = buildSub(nm); else {
  h += `<h2>🎂 ${nm ? 'Für ' + nm : 'Geburtstag'}</h2><div class="row">`;
  h += tile('space night', '', '<div class="emo">🌙</div>', 'Gute-Nacht-Reise', `${NIGHT_MIN} Minuten Sterne, Schnee & Polarlichter – dann wird es leise dunkel`, 'night');
  h += tile('bday', HAS_START ? CFG.start : '', HAS_START ? '' : '<div class="emo">🎂</div>', 'Geburtstags-Show', nm ? `${nm} in den Sternen` : 'Mit Sternen-Feuerwerk', 'bday');
  h += tile('space bday', '', '<div class="emo">🌟</div>', nm ? `${nm}s Sterne` : 'Deine Sterne', 'Lichtblase, Blutmond, Sternschnuppen & mehr', 'sub:geb');
  h += tile('space', '', '<div class="emo">✨</div>', 'Sternbilder entdecken', `Der echte Himmel heute Nacht${PERS.geburtsort ? ' über ' + esc(PERS.geburtsort) : ''}`, 'sky:live');
  h += `</div><h2>❄ Eiswelt</h2><div class="row">`;
  h += tile('space ice', net(BENTLEY[0]), '', 'Schneeflocken-Tanz', 'Echte Schneeflocken-Fotos', 'flakes');
  h += tile('space ice', net(picThumb(ICE[0])), '', 'Reise zu den Eiswelten', 'Eismonde, Ringe & Kometen', 'iceshow');
  h += tile('aurora ice', '', '<div class="emo">❄</div>', 'Winternacht', 'Polarlichter mit Schneefall', 'winter');
  ICE.forEach((p, i) => h += tile('ice', net(picThumb(p)), '', p.name, p.sub, 'ice:' + i));
  h += `</div><h2>✦ Sternenhimmel</h2><div class="row">`;
  DOMES.forEach((d, i) => h += tile('', net(d.thumb), '', d.name, 'mit Sternschnuppen', 'dome:' + i));
  h += tile('space', net(DOMES[0].thumb), '', 'Sternenhimmel-Zeitraffer', 'Echter Zeitraffer', 'vid:himmel');
  h += `</div><h2>❋ Polarlichter (echte Zeitraffer)</h2><div class="row">`;
  h += tile('aurora', '', '', 'Polarlichter am Himmel', 'Vom Boden aus gefilmt', 'vid:boden');
  h += tile('aurora space', '', '', 'Polarlichter aus dem All', 'Gefilmt von der Raumstation ISS', 'vid:all');
  h += tile('aurora', '', '', 'Alle Polarlichter', 'Boden und All im Wechsel', 'vid:alle');
  h += `</div><h2>🌍 Rund um die Erde</h2><div class="row">`;
  h += tile('space', '', planetBall('2k_earth_daymap.jpg'), 'Erdumrundung', 'Blick aus der Raumstation, Tag & Nacht', 'earth:0');
  h += tile('space', '', planetBall('2k_earth_nightmap.jpg'), 'Die Erde von weitem', 'Unser Planet im All', 'earth:1');
  h += tile('space', '', planetBall('2k_earth_daymap.jpg') + '<div class="emo" style="top:30%;left:62%;font-size:5vh">🛰</div>', 'Wo ist die ISS gerade?', 'Echte Position – live', 'earth:2');
  h += `</div><h2>🚀 Raketen & Mars</h2><div class="row">`;
  h += tile('space', '', '<div class="emo">🚀</div>', 'Raketenstarts', 'Echte Starts ins All', 'vid:raketen');
  h += tile('space', '', planetBall('2k_mars.jpg'), 'Auf dem Mars', 'Echte Bilder der Mars-Rover', 'vid:mars');
  h += `</div><h2>✧ Flug zu Nebeln & Galaxien</h2><div class="row">`;
  h += tile('space', net(picThumb(PICS[0])), '', 'Weltraum-Reise', 'Von Nebel zu Nebel fliegen', 'show');
  PICS.forEach((p, i) => h += tile('', net(picThumb(p)), '', p.name, p.sub, 'pic:' + i));
  h += `</div><h2>☉ Reise durch das Sonnensystem</h2><div class="row">`;
  h += tile('space', '', planetBall('2k_saturn.jpg'), 'Große Rundreise', 'Von der Sonne bis zum Neptun', 'tour');
  h += tile('space', '', planetBall('2k_jupiter.jpg'), 'Vorbeiflug an allen Planeten', 'Ganz nah vorbei – einer nach dem anderen', 'flyby');
  h += tile('space sun', '', planetBall(SUN.tex), 'Zur Sonne', '', 'fly:sonne');
  PLANETS.forEach(p => h += tile('space', '', planetBall(p.tex), (p.key === 'erde' ? 'Zur Erde & zum Mond' : 'Zum ' + p.name).replace('Zum Venus', 'Zur Venus'), '', 'fly:' + p.key));
  h += `</div><h2>☾ Einstellungen</h2><div class="set">
    <button class="btn" data-act="music">Musik: ${S.music ? 'An' : 'Aus'}</button>
    <button class="btn" data-act="vol-">Leiser −</button><button class="btn" data-act="vol+">Lauter + (${S.vol})</button>
    <button class="btn" data-act="sleep">${sleepLabel()}</button>
    <button class="btn" data-act="bright">Helligkeit: ${Math.round(S.bright * 100)} %</button>
    <button class="btn" data-act="met">Sternschnuppen: ${METEORS[S.meteors]}</button>
    <button class="btn" data-act="ship">Raumschiff-Fenster: ${S.ship ? 'An' : 'Aus'}</button>
    <button class="btn" data-act="red">Rotlicht zum Einschlafen: ${S.red ? 'An' : 'Aus'}</button>
    <button class="btn" data-act="read">Vorlesen: ${S.read ? 'An 🔊' : 'Aus'}</button>
    <button class="btn" data-act="theme">Design: ${S.theme === 'eis' ? 'Eis ❄' : 'Weltall'}</button>
    <button class="btn" data-act="snow">Schneefall: ${['Aus', 'Leicht', 'Viel'][S.snow]}</button>
    <button class="btn" data-act="credits">Bildnachweis</button></div>`;
  }
  const focusAct = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.act : null;
  menuEl.innerHTML = h;
  const f = focusAct && menuEl.querySelector(`[data-act="${focusAct}"]`);
  (f || menuEl.querySelector('button')).focus({ preventScroll: true });
}
function openMenu() { buildMenu(); menuEl.classList.add('open'); }
function closeMenu() { menuEl.classList.remove('open'); }
const isMenu = () => menuEl.classList.contains('open');

const TOUR = ['sonne', ...PLANETS.map(p => p.key), 'blick'];
menuEl.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; Music.unlock();
  const [a, v] = b.dataset.act.split(':');
  if (a === 'dome') play(domeScene(DOMES[+v]));
  else if (a === 'pic') play(nebulaScene(PICS, +v, false));
  else if (a === 'show') play(nebulaScene(PICS, Math.floor(Math.random() * PICS.length), true));
  else if (a === 'vid') { const l = v === 'alle' ? VID.boden.flatMap((x, k) => VID.all[k] ? [x, VID.all[k]] : [x]) : VID[v]; play(videoScene(l, 0)); }
  else if (a === 'earth') play(earthScene(+v));
  else if (a === 'bday') play(birthdayScene(false));
  else if (a === 'sky') play(skyScene(v));
  else if (a === 'flyby') play(solarScene(['merkur', 'venus', 'erde', 'mars', 'jupiter', 'saturn', 'uranus', 'neptun', 'sonne'], true, true));
  else if (a === 'tour') play(solarScene(TOUR, true));
  else if (a === 'fly') play(solarScene([v], false));
  else if (a === 'sub') { subMenu = v; buildMenu(); menuEl.scrollTop = 0; }
  else if (a === 'subback') { subMenu = null; buildMenu(); menuEl.scrollTop = 0; }
  else if (a === 'hbday') play(nebulaScene([BDAY_PIC], 0, false));
  else if (a === 'night') startNight();
  else if (a === 'light') play(lightScene());
  else if (a === 'travel') play(travelScene());
  else if (a === 'moonb') play(moonScene());
  else if (a === 'gebpl') {
    const sc = solarScene(['jupiter', 'saturn', 'mars'], true, true), b = sc.begin;
    sc.begin = function () { b && b.apply(this, arguments); setTimeout(() => caption('Deine Geburtstags-Planeten', `Am Abend deiner Geburt leuchteten Jupiter und Saturn über ${PERS.geburtsort || 'dir'} – und der rote Mars ging gerade auf.`, 14000), 1500); };
    play(sc);
  }
  else if (a === 'flakes') play(snowflakeScene());
  else if (a === 'iceshow') play(nebulaScene(ICE, 0, true));
  else if (a === 'ice') play(nebulaScene(ICE, +v, false));
  else if (a === 'winter') { const sc = videoScene([...VID.boden, ...VID.himmel], 0); sc.snow = 2; play(sc); }
  else {
    if (a === 'music') { S.music = !S.music; S.music && playing ? Music.start() : Music.stop(); }
    if (a === 'vol-') S.vol = Math.max(0, S.vol - 1);
    if (a === 'vol+') S.vol = Math.min(10, S.vol + 1);
    if (a === 'sleep') { S.sleep = SLEEPS[(SLEEPS.indexOf(S.sleep) + 1) % SLEEPS.length]; }
    if (a === 'bright') { S.bright = BRIGHTS[(BRIGHTS.indexOf(S.bright) + 1) % BRIGHTS.length]; applyDim(0); }
    if (a === 'met') S.meteors = (S.meteors + 1) % 3;
    if (a === 'ship') { S.ship = !S.ship; document.body.classList.toggle('ship', S.ship); }
    if (a === 'red') S.red = !S.red;
    if (a === 'theme') { S.theme = S.theme === 'eis' ? 'all' : 'eis'; document.body.classList.toggle('ice', S.theme === 'eis'); }
    if (a === 'snow') S.snow = (S.snow + 1) % 3;
    if (a === 'read') { S.read = !S.read; if (S.read) { save(); say(`Hallo ${PERS.name || ''}. Ab jetzt lese ich dir alles vor.`); } else stopSay(); }
    if (a === 'credits') return showCredits();
    Music.level(); save(); buildMenu();
  }
});

function showCredits() {
  const c = $('credits'); c.hidden = false;
  c.innerHTML = `<h2>Bildnachweis</h2><p>Alle Bilder sind echte Aufnahmen bzw. aus echten Messdaten erstellt.</p><ul>
  <li>Milchstraßen-Panorama: ESO/S. Brunier (CC BY 4.0)</li>
  ${PICS.map(p => `<li>${p.name}: ${p.credit} (${p.base === ESO ? 'ESO' : p.base === WEBB ? 'ESA/Webb' : 'ESA/Hubble'}, CC BY 4.0)</li>`).join('')}
  <li>Planeten-, Erd-, Sonnen- und Sternenkarten: Solar System Scope (CC BY 4.0), basierend auf NASA-Daten</li>
  <li>Sternkatalog und Sternbilder: Yale Bright Star Catalogue / Hipparcos über d3-celestial (O. Frohn, BSD-Lizenz); Mond- und Planetenpositionen berechnet nach JPL-Bahnelementen</li>
  <li>ISS-Position: wheretheiss.at (live)</li>
  ${[...VID.himmel, ...VID.boden, ...VID.all, ...VID.raketen, ...VID.mars].map(x => `<li>Video „${x.name}“: ${x.credit} (über Wikimedia Commons)</li>`).join('')}
  <li>${BDAY_PIC.name}: ${BDAY_PIC.credit} (ESA/Hubble, CC BY 4.0) – ausgewählt über NASA „What did Hubble see on your birthday?“</li>
  <li>Mond-Textur: Solar System Scope (CC BY 4.0); Mondfinsternis und Sternpositionen berechnet</li>
  <li>Schneeflocken-Fotos: Wilson A. Bentley, um 1890–1931 (gemeinfrei, über Wikimedia Commons)</li>
  ${ICE.map(p => `<li>${p.name}: ${p.credit}</li>`).join('')}</ul>
  <p>Musik: wird live in der App erzeugt.</p><button class="btn" id="cBack">Zurück</button>`;
  $('cBack').onclick = closeCredits; $('cBack').focus();
}
function closeCredits() { $('credits').hidden = true; buildMenu(); }

/* ---------- Fernbedienung / Tastatur / Touch ---------- */
function moveFocus(dir) {
  const els = [...document.querySelectorAll($('credits').hidden ? '#menu button' : '#credits button')], cur = document.activeElement;
  if (!els.includes(cur)) { els[0] && els[0].focus(); return; }
  const a = cur.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2;
  let best = null, bs = 1e9;
  for (const e of els) {
    if (e === cur) continue;
    const b = e.getBoundingClientRect(), dx = b.left + b.width / 2 - ax, dy = b.top + b.height / 2 - ay;
    let main, cross;
    if (dir === 'ArrowLeft') { if (dx > -4) continue; main = -dx; cross = Math.abs(dy); }
    else if (dir === 'ArrowRight') { if (dx < 4) continue; main = dx; cross = Math.abs(dy); }
    else if (dir === 'ArrowUp') { if (dy > -4) continue; main = -dy; cross = Math.abs(dx); }
    else { if (dy < 4) continue; main = dy; cross = Math.abs(dx); }
    const sc = main + cross * 3; if (sc < bs) { bs = sc; best = e; }
  }
  if (best) { best.focus({ preventScroll: true }); best.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
}
function back() {
  if (!$('credits').hidden) { closeCredits(); return true; }
  if (asleep) { wake(); applyDim(0); openMenu(); return true; }
  if (!isMenu()) { openMenu(); return true; }
  if (subMenu) { subMenu = null; buildMenu(); menuEl.scrollTop = 0; return true; }
  if (playing) { closeMenu(); return true; }
  return false;
}
window.appBack = back;
addEventListener('keydown', e => {
  Music.unlock(); const k = e.key;
  if (splashOpen) { hideSplash(); e.preventDefault(); return; }
  if (asleep) { wake(); applyDim(0); openMenu(); e.preventDefault(); return; }
  if (isMenu() || !$('credits').hidden) {
    if (k.startsWith('Arrow')) { moveFocus(k); e.preventDefault(); }
    else if (k === 'Escape' || k === 'Backspace' || k === 'GoBack') { back(); e.preventDefault(); }
    return;
  }
  if (k === 'ArrowRight' || k === 'MediaTrackNext') active && active.next && active.next();
  else if (k === 'ArrowLeft' || k === 'MediaTrackPrevious') active && active.prev && active.prev();
  else if (k === 'ArrowUp') { S.vol = Math.min(10, S.vol + 1); Music.level(); save(); hint('Lautstärke ' + S.vol); }
  else if (k === 'ArrowDown') { S.vol = Math.max(0, S.vol - 1); Music.level(); save(); hint('Lautstärke ' + S.vol); }
  else if (k === 'Enter' || k === ' ' || k === 'MediaPlayPause') iceMagic(); // OK-Taste = Eis-Zauber
  else openMenu();
  e.preventDefault();
});
// Tippen = Eis-Zauber, Doppeltippen = Menü
let lastTap = 0;
for (const el of [glCanvas, $('vid')]) el.addEventListener('click', () => {
  if (asleep) { wake(); applyDim(0); openMenu(); return; }
  const n = performance.now(); if (n - lastTap < 400) openMenu(); else iceMagic(); lastTap = n;
});
dimEl.style.pointerEvents = 'none';
document.addEventListener('pointerdown', () => { Music.unlock(); if (asleep) { wake(); applyDim(0); openMenu(); } });

addEventListener('resize', () => {
  fxResize(); if (renderer) renderer.setSize(innerWidth, innerHeight, false);
  if (active && active.cam) { active.cam.aspect = innerWidth / innerHeight; active.cam.updateProjectionMatrix(); }
});

/* ---------- Startbild ---------- */
let splashOpen = true;
function hideSplash() {
  if (!splashOpen) return; splashOpen = false;
  const sp = $('splash'); sp.classList.add('hide'); setTimeout(() => sp.remove(), 2200);
  // Geburtstags-Show: ab jedem Geburtstag bei den ersten 3 Starten, danach erst wieder im nächsten Jahr (Anzahl: "show_anzahl")
  const m = PERS.geburtstags_show, max = PERS.show_anzahl ?? 3, runde = 'alter-' + ageNow();
  let z = {}; try { z = JSON.parse(localStorage.getItem('showZaehler') || '{}'); } catch (e) { }
  const n = z.runde === runde ? z.n : 0;
  if (m === 'immer' || (m !== 'nie' && PERS.geburtstag && n < max)) {
    try { localStorage.setItem('showZaehler', JSON.stringify({ runde, n: n + 1 })); } catch (e) { }
    play(birthdayScene(true));
  }
}
(() => {
  const sp = $('splash');
  sp.querySelector('.name').textContent = HAS_START && PERS.startbild_text ? PERS.startbild_text : CFG.name;
  sp.querySelector('.wid').textContent = HAS_START ? CFG.name : '';
  if (HAS_START) { sp.classList.add('hasphoto'); sp.querySelector('.photo').style.backgroundImage = `url('${CFG.start}')`; }
  sp.addEventListener('click', hideSplash);
  setTimeout(hideSplash, HAS_START ? 7000 : 3000);
})();
document.title = CFG.name;

/* ---------- Start: Milchstraße hinter dem Menü ---------- */
fxResize(); applyDim(0); document.body.classList.toggle('ship', !!S.ship); document.body.classList.toggle('ice', S.theme === 'eis');
setScene(bgScene());
buildMenu();
requestAnimationFrame(frame);
