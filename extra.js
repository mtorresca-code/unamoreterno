/* ===== EDITA AQUÍ ===== */
const NOMBRE = 'Blanquita';
const FECHA = new Date(2023, 8, 30); // finales de septiembre de 2023 (mes 8 = septiembre). Cambia el día exacto.
const FOTOS = [ // pon tus fotos en la carpeta "fotos". Si una no existe, solo se muestra la frase.
  {src:'fotos/1.jpg', txt:'Uno de mis recuerdos favoritos contigo'},
  {src:'fotos/2.jpg', txt:'Contigo todo se ve más bonito'},
  {src:'fotos/3.jpg', txt:'Un día que guardo en el corazón'},
  {src:'fotos/4.jpg', txt:'Tú y yo'},
  {src:'fotos/5.jpg', txt:'Mi lugar favorito es a tu lado'}
];
const FRASE_ORO = 'Eres el amor de mi vida, ' + NOMBRE + '. Hoy, mañana y siempre.';
const CARTA = `Mi amor:

Desde finales de septiembre de 2023 mi vida tiene tu nombre. Te robé tu primer beso y, sin saberlo, tú me robaste el corazón para siempre.

Contigo aprendí que el amor se cuida cada día, con paciencia, con abrazos y con ganas de quedarse. Eres mi risa favorita, mi calma y mi lugar seguro.

Hice este lirio con miles de "te amo" porque no hay una sola palabra que alcance. Cada flor es algo que siento por ti.

Te amo 3 millones, preciosa. No tenemos caminos separados porque tú eres mi camino, y siempre vas a ser mi camino.

Tuyo, siempre.`;
/* ======================= */

(() => {
const $ = id => document.getElementById(id);
const dias = Math.max(0, Math.floor((Date.now() - FECHA) / 864e5));
const LS = 'lirio_leidas';
let saved = new Set(); try { saved = new Set(JSON.parse(localStorage.getItem(LS) || '[]')); } catch (e) {}
const guardar = () => { try { localStorage.setItem(LS, JSON.stringify([...saved])); } catch (e) {} };

// ---------- estilos y HTML ----------
document.head.insertAdjacentHTML('beforeend', `<style>
#cita{display:none!important}
.ov{inset:0;z-index:30;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;box-sizing:border-box;overflow:auto;text-align:center;background:rgba(10,3,12,.94);font-family:Georgia,serif;color:#ffe3ee}
.ov.on{display:flex}
.ov h1{margin:0;font-size:34px;text-shadow:0 0 14px #ff4f94}
.ov p{margin:0;max-width:540px;line-height:1.6;font-size:18px;white-space:pre-line}
.ov ul{max-width:560px;text-align:left;font-size:16px;line-height:1.5;padding-left:20px}
.ov button{position:static;font-size:16px;margin:4px}
#fin{background:rgba(10,3,12,.6)}
.cae{position:absolute;top:-30px;color:#ff6fa5;pointer-events:none;animation:cae linear forwards}
@keyframes cae{to{transform:translateY(115vh) rotate(40deg)}}
.ui2{right:14px;z-index:10;padding:8px 12px;font-size:15px}
body.cine #hud,body.cine #ver,body.cine #pista,body.cine #pausa,body.cine #son,body.cine #rep,body.cine .ui2:not(#cineb){opacity:0;pointer-events:none}
#cineb{opacity:.9}body.cine #cineb{opacity:.2}
#hud{font-size:14px}#pista{font-size:15px}
</style>`);
document.body.insertAdjacentHTML('beforeend', `
<div id="intro" class="ov on"><h1>El lenguaje del amor</h1><p>Para ${NOMBRE}</p><p>${dias.toLocaleString('es-PE')} días desde que empezó nuestra historia</p><button id="entrar">Entrar ♥</button></div>
<div id="cartaov" class="ov"><p id="cartatxt"></p><button id="cerrarc">Cerrar</button></div>
<div id="diario" class="ov"><h1 id="dtit"></h1><ul id="dlist"></ul><button id="cerrard">Cerrar</button></div>
<div id="fin" class="ov"><h1>Descubriste todas las flores</h1><p>Te amo 3 millones, ${NOMBRE}.</p><p>¿Seguimos escribiendo nuestra historia?</p><span><button id="si1">Sí, siempre ♥</button><button id="si2">Aún más ♥</button></span><p id="resp" style="font-size:22px"></p><span><button id="vercarta">Leer mi carta ✉</button><button id="cerrarf">Volver a la flor</button></span></div>
<button id="cartab" class="ui2" style="bottom:56px">✉ Carta</button>
<button id="diariob" class="ui2" style="bottom:98px">♥ Frases</button>
<button id="giro" class="ui2" style="bottom:140px;opacity:.6">⟲ Giro</button>
<button id="cineb" class="ui2" style="bottom:182px">▢ Cine</button>`);
$('cartatxt').textContent = CARTA;
const abrir = id => $(id).classList.add('on'), cerrar = id => $(id).classList.remove('on');

// ---------- audio: acepta cancion.mp3 o cancion.mp3.mp3 ----------
mus.removeAttribute('src');
mus.innerHTML = '<source src="cancion.mp3"><source src="cancion.mp3.mp3">';
mus.load();
$('entrar').onclick = () => { cerrar('intro'); t0 = performance.now(); mus.play().catch(() => {}); };

// ---------- sonido al tocar ----------
function chime() {
  try {
    const a = chime.c || (chime.c = new AudioContext());
    [880, 1320].forEach((f, i) => {
      const o = a.createOscillator(), g = a.createGain(), s = a.currentTime + i * .09;
      o.frequency.value = f; g.gain.setValueAtTime(.0001, s);
      g.gain.exponentialRampToValueAtTime(.08, s + .02); g.gain.exponentialRampToValueAtTime(.0001, s + .7);
      o.connect(g).connect(a.destination); o.start(s); o.stop(s + .8);
    });
  } catch (e) {}
}

// ---------- flores: progreso guardado, fotos y flor dorada ----------
const base = sembrar;
function asignar() {
  const libres = flores.filter(f => !f.userData.muriendo).sort(() => Math.random() - .5);
  const oro = libres.find(f => f.userData.tipo === 'lirio' && !saved.has(FRASE_ORO));
  if (oro) { const d = oro.userData; d.frase = FRASE_ORO; d.oro = true; d.t *= 1.8; oro.material.color.set(0xffd54a); }
  libres.filter(f => f !== oro).slice(0, FOTOS.length).forEach((f, i) => f.userData.foto = FOTOS[i]);
}
sembrar = function () {
  base();
  for (let i = flores.length - 1; i >= 0; i--) {
    if (saved.has(flores[i].userData.frase)) { scene.remove(flores[i]); flores.splice(i, 1); }
  }
  asignar();
  if (saved.size) pista.textContent = flores.length ? '♥ Quedan ' + flores.length + ' flores por descubrir' : '♥ Descubriste todas las frases';
};
const rep0 = $('rep').onclick;
$('rep').onclick = e => { saved.clear(); guardar(); finMostrado = false; rep0(e); };
let finMostrado = false;

el.addEventListener('click', () => {
  for (const f of flores) {
    const d = f.userData;
    if (!d.muriendo || d.proc) continue;
    d.proc = true; chime(); saved.add(d.frase); guardar();
    if (d.foto) {
      caja.innerHTML = '<img src="' + d.foto.src + '" style="max-width:100%;max-height:32vh;border-radius:10px;display:block;margin:0 auto 10px" onerror="this.remove()"><small style="font-size:14px;color:#ffc4dc">' + d.foto.txt + '</small><br>';
      caja.append(document.createTextNode(d.frase));
    }
    clearTimeout(ocultar);
    ocultar = setTimeout(() => (caja.classList.remove('on'), document.body.classList.remove('fon')), d.oro || d.foto ? 12000 : 9000);
    if (!flores.some(x => !x.userData.muriendo) && !finMostrado) { finMostrado = true; setTimeout(final, 7000); }
  }
});

// ---------- final ----------
function final() {
  abreFijo = 1; quieta = true; bq.textContent = '▶ Mover flor';
  $('resp').textContent = '';
  const fin = $('fin');
  for (let i = 0; i < 40; i++) {
    const h = document.createElement('span'); h.className = 'cae'; h.textContent = '♥';
    h.style.cssText = 'left:' + Math.random() * 100 + '%;font-size:' + (14 + Math.random() * 22) + 'px;animation-duration:' + (5 + Math.random() * 6) + 's;animation-delay:' + Math.random() * 4 + 's';
    fin.append(h); setTimeout(() => h.remove(), 12000);
  }
  abrir('fin');
}
const resp = () => { $('resp').textContent = 'Te amo 3 millones, ' + NOMBRE + ' ♥'; chime(); };
$('si1').onclick = $('si2').onclick = resp;
$('cerrarf').onclick = () => cerrar('fin');
$('vercarta').onclick = () => { cerrar('fin'); abrir('cartaov'); };

// ---------- carta y diario ----------
$('cartab').onclick = () => abrir('cartaov');
$('cerrarc').onclick = () => cerrar('cartaov');
$('diariob').onclick = () => {
  $('dtit').textContent = '♥ Frases que descubriste (' + saved.size + ')';
  $('dlist').innerHTML = '';
  [...saved].forEach(s => { const li = document.createElement('li'); li.textContent = s; $('dlist').append(li); });
  abrir('diario');
};
$('cerrard').onclick = () => cerrar('diario');

// ---------- modo cine y giroscopio ----------
$('cineb').onclick = () => document.body.classList.toggle('cine');
let giro = false, g0 = null;
$('giro').onclick = async () => {
  if (giro) { giro = false; $('giro').style.opacity = .6; return; }
  try {
    if (window.DeviceOrientationEvent && DeviceOrientationEvent.requestPermission &&
        await DeviceOrientationEvent.requestPermission() !== 'granted') return;
  } catch (e) { return; }
  giro = true; g0 = null; tomar(); $('giro').style.opacity = 1;
};
addEventListener('deviceorientation', e => {
  if (!giro || e.gamma == null) return;
  if (g0) { th -= (e.gamma - g0[0]) * .012; ph = Math.min(3.1, Math.max(.04, ph - (e.beta - g0[1]) * .012)); }
  g0 = [e.gamma, e.beta];
});

sembrar(); // aplica progreso guardado, fotos y flor dorada a las flores ya creadas
})();
