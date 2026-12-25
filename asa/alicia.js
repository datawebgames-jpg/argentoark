// (25/12) Ruleta de la Fortuna de Alicia: popup con la rueda 3D. El resultado lo decide el server.
(function () {
  // misma lista y orden que alicia.js del panel (se pisa con la del server cuando responde)
  let P = [['🧬','MUTACIÓN x2','b','#7b2ff7'],['💀','PERDÉS TODO','m','#1b1b1b'],['❤️','MUT. VIDA x2','b','#d7263d'],['💰','+100 AC','b','#e0a100'],['😐','QUEDA IGUAL','n','#6c7a89'],['⚔️','MUT. DAÑO x2','b','#e8590c'],['🏆','MONTURA ASC.','b','#0f9d58'],['💸','-50 AC','m','#3d0c11'],['💨','MUT. OXÍGENO x2','b','#0891b2'],['🦖','TAMEO x10','b','#2b8a3e'],['🧬','MUTACIÓN x1','b','#5f3dc4'],['🗡️','ARMA ASC.','b','#c2255c'],['⭐','EXP x10','b','#1c7ed6'],['🐌','TAMEO -4%','m','#2b2d42'],['🎒','MUT. PESO x2','b','#8d6e3f'],['🪑','MONTURA','b','#37806a'],['⚡','MUT. VELOC. x1','b','#f08c00'],['🔪','ARMA','b','#9c36b5'],['💪','PESO +50%','b','#006d77']].map(x => ({ e: x[0], t: x[1], tipo: x[2], c: x[3] }));
  const el = id => document.getElementById(id);
  const safe = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let elegido = '', info = null, rot = 0, girando = false, quieta = null, ac = null;

  const css = `
.al-ov{position:fixed;inset:0;z-index:2147483000;background:radial-gradient(circle at 50% 35%,#16324fee,#04070dfa);overflow:auto;padding:12px}
.al-box{max-width:1000px;margin:0 auto;text-align:center;color:#fff;position:relative}
.al-x{position:absolute;right:0;top:0;background:#c0392b;color:#fff;border:0;border-radius:50%;width:40px;height:40px;font-size:20px;cursor:pointer;z-index:5}
.al-box h2{margin:4px 40px;font-size:clamp(20px,4vw,32px);color:#ffd54a;text-shadow:0 3px 0 #7a4b00,0 0 18px #ffb300}
.al-esc{display:flex;align-items:center;justify-content:center;gap:0;flex-wrap:wrap}
.al-chica{width:235px;height:285px;flex:none;border-radius:18px;background:url(img/alicia.webp) 0 -72px/512px 512px no-repeat;-webkit-mask-image:linear-gradient(90deg,#000 82%,transparent);mask-image:linear-gradient(90deg,#000 82%,transparent);transform-origin:50% 100%;transition:transform .35s}
.al-chica.tira{animation:alTira .9s ease}
@keyframes alTira{30%{transform:translateX(-14px) rotate(-6deg)}65%{transform:translateX(34px) rotate(9deg) scale(1.05)}}
.al-3d{width:min(92vw,560px);aspect-ratio:1;position:relative;perspective:1100px;margin:6px 0 18px}
.al-disco{position:absolute;inset:0;transform:rotateX(17deg) rotateY(-9deg);transform-style:preserve-3d}
.al-capa{position:absolute;inset:0;border-radius:50%;background:linear-gradient(135deg,#8a5a2b,#3d2410)}
.al-aro{position:absolute;inset:-2.5%;border-radius:50%;background:conic-gradient(#c98a3c,#6b3f17,#e0a85a,#6b3f17,#c98a3c);box-shadow:0 30px 60px #000c,0 0 40px #4fd1ff88;animation:alBrillo 1.6s ease-in-out infinite alternate}
@keyframes alBrillo{to{box-shadow:0 30px 60px #000c,0 0 75px #4fd1ffdd}}
.al-rueda{position:absolute;inset:1.5%;border-radius:50%;transform:translateZ(2px)}
.al-rueda canvas{width:100%;height:100%;display:block;border-radius:50%}
.al-luz{position:absolute;inset:1.5%;border-radius:50%;transform:translateZ(8px);background:radial-gradient(circle at 32% 24%,#ffffff55,transparent 45%),radial-gradient(circle,transparent 62%,#0006);pointer-events:none}
.al-sol{position:absolute;left:50%;top:50%;width:17%;height:17%;margin:-8.5%;border-radius:50%;background:radial-gradient(circle,#ffe27a,#f2a900 60%,#8a5a00);border:4px solid #6ec8ff;box-shadow:0 8px 14px #000a;display:flex;align-items:center;justify-content:center;font-size:clamp(28px,6vw,52px);transform:translateZ(30px)}
.al-pua{position:absolute;left:50%;top:-4%;margin-left:-22px;width:44px;height:58px;background:linear-gradient(#ffe27a,#c47f00);clip-path:polygon(0 0,100% 0,50% 100%);transform:translateZ(45px);filter:drop-shadow(0 6px 6px #000a)}
.al-ctl{display:flex;flex-direction:column;gap:8px;align-items:center}
.al-como{max-width:640px;text-align:left;background:#0b1c2ecc;border:1px solid #ffd54a;border-radius:14px;padding:12px 16px;font-size:14px}.al-como ul{margin:6px 0 0;padding-left:18px}
.al-bebes{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:760px}
.al-bebe{width:170px;padding:10px;border-radius:14px;background:#0d1b2a;color:#fff;border:2px solid #355a7a;cursor:pointer;font-size:13px}.al-bebe .ic{font-size:34px}.al-bebe.on{border-color:#ffd54a;box-shadow:0 0 18px #ffd54a99;background:#2a2008}.al-bebe:disabled{opacity:.45;cursor:default}
.al-girar{font-size:24px;font-weight:900;padding:14px 46px;border-radius:40px;border:0;cursor:pointer;color:#2a1500;background:linear-gradient(180deg,#ffe27a,#f2a900);box-shadow:0 7px 0 #8a5a00,0 0 26px #ffb300aa}
.al-girar:active{transform:translateY(4px);box-shadow:0 3px 0 #8a5a00}
.al-girar:disabled{filter:grayscale(.8);cursor:default}
.al-res{position:fixed;inset:0;z-index:2147483100;display:flex;align-items:center;justify-content:center;background:#000b}
.al-card{animation:alZoom .7s cubic-bezier(.2,1.6,.4,1);padding:26px 34px;border-radius:24px;border:4px solid #ffd54a;text-align:center;color:#fff;max-width:88vw;box-shadow:0 0 60px #ffd54a88}
.al-card .ic{font-size:110px;line-height:1.1}.al-card b{display:block;font-size:34px;text-shadow:0 3px 8px #000}
@keyframes alZoom{from{transform:scale(.1) rotate(-25deg);opacity:0}}
.al-fx{position:fixed;inset:0;z-index:2147483200;pointer-events:none}
.al-premios{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin:12px 0;font-size:12px}
.al-premios span{padding:4px 9px;border-radius:10px;border:1px solid #fff4}`;

  function dibujar() {
    const cv = el('alCv'); if (!cv) return;
    const g = cv.getContext('2d'), R = 500, n = P.length, paso = Math.PI * 2 / n;
    g.clearRect(0, 0, 1000, 1000);
    P.forEach((p, i) => {
      const a = -Math.PI / 2 + i * paso;
      g.beginPath(); g.moveTo(R, R); g.arc(R, R, R - 4, a - paso / 2, a + paso / 2); g.closePath();
      const gr = g.createRadialGradient(R, R, 60, R, R, R);
      gr.addColorStop(0, '#000'); gr.addColorStop(.35, p.c); gr.addColorStop(1, p.c);
      g.fillStyle = gr; g.fill();
      g.strokeStyle = '#ffd54a'; g.lineWidth = 4; g.stroke();
      g.save(); g.translate(R, R); g.rotate(a);
      g.textBaseline = 'middle'; g.textAlign = 'right';
      g.font = '54px "Segoe UI Emoji",sans-serif'; g.fillStyle = '#fff'; g.fillText(p.e, R - 22, 2);
      g.font = '900 32px "Segoe UI",Arial,sans-serif'; g.lineWidth = 6; g.strokeStyle = '#000b';
      g.strokeText(p.t, R - 92, 0, 300); g.fillText(p.t, R - 92, 0, 300);
      g.restore();
      g.beginPath(); g.arc(R + Math.cos(a + paso / 2) * (R - 18), R + Math.sin(a + paso / 2) * (R - 18), 9, 0, 7); g.fillStyle = '#eaf8ff'; g.fill();
    });
  }

  function sonar(notas, tipo) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
      let t = ac.currentTime;
      for (const [f, d] of notas) {
        const o = ac.createOscillator(), v = ac.createGain();
        o.type = tipo || 'triangle'; o.frequency.value = f; v.gain.setValueAtTime(.16, t); v.gain.exponentialRampToValueAtTime(.001, t + d);
        o.connect(v); v.connect(ac.destination); o.start(t); o.stop(t + d); t += d * .85;
      }
    } catch { }
  }
  const tic = () => sonar([[1500, .03]], 'square');

  function fuegos() {
    const cv = document.createElement('canvas'); cv.className = 'al-fx'; cv.width = innerWidth; cv.height = innerHeight; document.body.appendChild(cv);
    const g = cv.getContext('2d'); let ps = [], cuadro = 0;
    const paso = () => {
      if (cuadro % 14 === 0 && cuadro < 260) {
        const x = Math.random() * cv.width, y = Math.random() * cv.height * .6, h = Math.random() * 360;
        for (let i = 0; i < 90; i++) { const a = Math.random() * 7, v = Math.random() * 7 + 1; ps.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 70, h }); }
        sonar([[180 + Math.random() * 120, .12]], 'sawtooth');
      }
      g.clearRect(0, 0, cv.width, cv.height);
      for (const p of ps) { p.x += p.vx; p.y += p.vy; p.vy += .08; p.vx *= .98; p.vida--; g.fillStyle = `hsla(${p.h},100%,65%,${Math.max(0, p.vida / 70)})`; g.beginPath(); g.arc(p.x, p.y, 3, 0, 7); g.fill(); }
      ps = ps.filter(p => p.vida > 0);
      if (++cuadro < 340) requestAnimationFrame(paso); else cv.remove();
    };
    requestAnimationFrame(paso);
  }

  // selector: en que estadistica van los puntos ganados
  const selector = pe => !pe.stats ? '<p style="color:#ffd54a">Para elegir, parate en el mapa donde está tu bebé y tocá actualizar.</p>'
    : `<b style="color:#ffd54a">Elegí dónde van ${pe.n === 2 ? 'los 2 puntos' : 'el punto'} de ${safe(pe.nombre)}</b><div class="al-bebes">${pe.stats.map(s => `<button class="al-bebe al-stat" data-stat="${s.stat}" style="width:130px"><b>${safe(s.nombre)}</b><br>${s.actual} → ${s.actual + pe.n}</button>`).join('')}</div>`;
  function activarSelector(donde, alTerminar) {
    donde.querySelectorAll('.al-stat').forEach(x => { x.onclick = async () => {
      donde.querySelectorAll('.al-stat').forEach(y => { y.disabled = true; });
      let r; try { r = await post('alicia', { token: getTok(), action: 'elegir', stat: +x.dataset.stat }); } catch { r = { error: 'No se pudo conectar con el server.' }; }
      if (r.error) { alert(r.error); donde.querySelectorAll('.al-stat').forEach(y => { y.disabled = false; }); return; }
      sonar([[784, .15], [1047, .4]]); alert('🧬 ' + r.text); alTerminar();
    }; });
  }

  function resultado(p, que, pe) {
    const d = document.createElement('div'); d.className = 'al-res';
    const titulo = p.tipo === 'b' ? '🎉 ¡GANASTE!' : p.tipo === 'm' ? '😢 Perdiste...' : 'Ni fu ni fa';
    d.innerHTML = `<div class="al-card" style="background:linear-gradient(160deg,${p.c},#05070d)"><div style="font-size:22px">${titulo}</div><div class="ic">${p.e}</div><b>${safe(p.t)}</b><p>${safe(que)}</p>${pe ? selector(pe) + '<br>' : ''}<button class="al-girar" style="font-size:18px;padding:10px 30px">Seguir</button></div>`;
    d.querySelector('button.al-girar').onclick = () => d.remove();
    activarSelector(d, () => { d.remove(); cargar(); });
    document.body.appendChild(d);
    if (p.tipo === 'b') { sonar([[523, .18], [659, .18], [784, .18], [1047, .5]]); fuegos(); }
    else if (p.tipo === 'm') sonar([[392, .35], [370, .35], [349, .35], [262, .9]], 'sawtooth');
  }

  function pintarControles(msg) {
    const c = el('alCtl'); if (!c) return;
    const permiso = info && info.permiso;
    let h = '';
    if (!isLinked()) h = '<p>Para jugar, <a href="#cuenta" onclick="aliciaCerrar()" style="color:#6ec8ff">entrá a tu cuenta</a>.</p>';
    else if (!info) h = '<p>Alicia está preparando la rueda...</p>';
    else if (info.error) h = `<p>${safe(info.error)}</p>`;
    else if (permiso && !permiso.ok) h = `<p style="color:#ffb3b3">🔒 ${safe(permiso.texto)}</p>`;
    else if (!info.conectado) h = '<p>Entrá al juego y parate cerca de tu bebé para poder jugar.</p>';
    else if (!info.listo) h = '<p>La ruleta todavía no está activa en el mapa donde estás.</p>';
    else if (!info.bebes.length) h = '<p>No veo bebés nacidos en tu tribu en este mapa (juveniles no juegan). Criá uno y volvé. 🥚</p>';
    else h = `<b>Elegí tu bebé</b><div class="al-bebes">${info.bebes.map(b => `<button class="al-bebe${b.id === elegido ? ' on' : ''}" data-id="${safe(b.id)}" ${b.espera ? 'disabled' : ''}><div class="ic">🦖</div><b>${safe(b.nombre || b.especie)}</b><br>${safe(b.especie)}<br>nv ${b.nivel} · ${b.sexo === 'H' ? 'hembra' : 'macho'} · ${b.mut} mut.${b.espera ? `<br>⏳ en ${Math.max(1, Math.ceil((b.espera - Date.now()) / 60000))} min` : ''}</button>`).join('')}</div>`;
    const libres = info && info.listo && (!permiso || permiso.ok) ? info.bebes.filter(b => !b.espera) : [];
    if (!libres.some(b => b.id === elegido)) elegido = '';
    const pe = info && info.pendiente;
    if (pe) { elegido = ''; h = selector(pe); }
    h += `<button class="al-girar" id="alBtn" ${elegido && !girando ? '' : 'disabled'}>PAGAR 50 AC Y GIRAR</button>`;
    h += `<div style="font-size:13px;opacity:.85">Cada tiro: <b>tu bebé en juego + 50 AC</b>${info && info.balance != null ? ` · tenés ${info.balance} AC` : ''} <button id="alAct" style="background:none;border:0;color:#6ec8ff;cursor:pointer">↻ actualizar</button></div>`;
    if (info && info.bonos && info.bonos.length) h += `<div style="font-size:13px;color:#ffd54a">Activos: ${info.bonos.map(b => safe(b.t) + ' (hasta ' + new Date(b.hasta).toLocaleDateString('es-AR') + ')').join(' · ')}</div>`;
    if (msg) h += `<div style="color:#ffb3b3">${safe(msg)}</div>`;
    c.innerHTML = h;
    activarSelector(c, cargar);
    c.querySelectorAll('.al-bebe[data-id]').forEach(x => { x.onclick = () => { if (!girando) { elegido = x.dataset.id; pintarControles(); } }; });
    el('alBtn').onclick = girar; el('alAct').onclick = cargar;
    const f = el('alFeed');
    if (f && info && info.feed) f.innerHTML = info.feed.length ? '<b>Últimos tiros</b>' + info.feed.map(x => `<div>${x.e} <b>${safe(x.char)}</b>: ${safe(x.t)} · ${safe(x.que)}</div>`).join('') : '';
  }

  async function cargar() {
    if (isLinked()) {
      try { info = await post('alicia', { token: getTok(), action: 'info' }); } catch { info = { error: 'No se pudo conectar con el server.' }; }
      if (info.premios) { P = info.premios; dibujar(); }
    }
    pintarControles();
  }

  async function girar() {
    const bebe = elegido; if (!bebe || girando) return;
    const x = info.bebes.find(b => b.id === bebe), nom = x.nombre || x.especie;
    if (!confirm('¿Ponés en juego a ' + nom + ' + 50 AC?\nPodés perderlo.')) return;
    girando = true; pintarControles(); sonar([[440, .1], [660, .1]]);
    let r; try { r = await post('alicia', { token: getTok(), action: 'girar', bebe }); } catch { r = { error: 'No se pudo conectar con el server.' }; }
    if (r.error) { girando = false; return pintarControles(r.error); }
    const chica = el('alChica'); chica.classList.remove('tira'); void chica.offsetWidth; chica.classList.add('tira');
    cancelAnimationFrame(quieta);
    const paso = 360 / P.length, meta = 360 - r.idx * paso + (Math.random() - .5) * paso * .7;
    const desde = rot, hasta = rot - (rot % 360) + 360 * 7 + meta, ini = performance.now() + 450, dur = 7000;
    let ultimo = 0;
    const anim = t => {
      const k = Math.min(1, Math.max(0, (t - ini) / dur)), e = 1 - Math.pow(1 - k, 4);
      rot = desde + (hasta - desde) * e;
      if (!el('alRueda')) { girando = false; return; }
      el('alRueda').style.transform = `translateZ(2px) rotate(${rot}deg)`;
      const c = Math.floor((rot + paso / 2) / paso); if (c !== ultimo) { ultimo = c; tic(); }
      if (k < 1) return requestAnimationFrame(anim);
      girando = false; resultado(P[r.idx], r.que, r.pendiente); cargar();
    };
    requestAnimationFrame(anim);
  }

  window.aliciaCerrar = () => { cancelAnimationFrame(quieta); const o = el('alOv'); if (o) o.remove(); };
  window.aliciaAbrir = () => {
    if (el('alOv')) return;
    if (!el('alCss')) { const s = document.createElement('style'); s.id = 'alCss'; s.textContent = css; document.head.appendChild(s); }
    const o = document.createElement('div'); o.className = 'al-ov'; o.id = 'alOv';
    o.innerHTML = `<div class="al-box"><button class="al-x" onclick="aliciaCerrar()">✕</button><h2>🎡 La Ruleta de la Fortuna de Alicia</h2>
      <div class="al-esc"><div class="al-chica" id="alChica"></div>
        <div class="al-3d"><div class="al-disco"><div class="al-aro" style="transform:translateZ(-26px)"></div>${[-20, -15, -10, -5].map(z => `<div class="al-capa" style="transform:translateZ(${z}px)"></div>`).join('')}
          <div class="al-rueda" id="alRueda"><canvas id="alCv" width="1000" height="1000"></canvas></div><div class="al-luz"></div><div class="al-sol">🌞</div><div class="al-pua"></div></div></div></div>
      <div class="al-ctl"><div class="al-como"><b style="color:#ffd54a;font-size:16px">📖 Cómo se juega</b><ul><li>Elegís un <b>bebé nacido en tu tribu</b> (cuando pasa a juvenil ya no juega) y pagás <b>50 AC</b>.</li><li>Alicia gira la rueda: <b>un tiro</b>. Podés ganar puntos de mutación (x2 = +2, por ejemplo vida 38 → 40; en «mutación» elegís dónde), monturas, armas, AC o bonus... o perder el bebé.</li><li>Cada bebé juega <b>una vez cada 2 horas</b>.</li><li>Tenés que ser <b>Cabo o más</b> en tu tribu (los Soldados no juegan) y estar conectado, en el mapa donde está el bebé.</li></ul></div><div class="al-ctl" id="alCtl"></div></div>
      <div class="al-premios">${P.map(p => `<span style="background:${p.c}">${p.e} ${safe(p.t)}</span>`).join('')}</div>
      <div id="alFeed" style="font-size:13px;opacity:.9;margin-bottom:30px"></div></div>`;
    document.body.appendChild(o);
    dibujar();
    let t0 = performance.now();
    const gira = t => { if (!el('alRueda') || girando) return; rot += (t - t0) * .008; t0 = t; el('alRueda').style.transform = `translateZ(2px) rotate(${rot}deg)`; quieta = requestAnimationFrame(gira); };
    quieta = requestAnimationFrame(gira);
    pintarControles(); cargar();
  };
})();
