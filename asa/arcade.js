// (22/12) Bloques Argentos, Trivia y tablero flotante de records. Usa post(), getTok() y apiBase de la pagina.
(function () {
  const sec = document.querySelector('#juegos .wrap'); if (!sec) return;
  const e = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tok = () => { try { return getTok(); } catch { return null; } };
  const css = document.createElement('style');
  css.textContent = `
#arcade{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;margin:0 0 18px}
#arcade .card{text-align:center}
#blCv{background:#0b1020;border:3px solid #74acdf;border-radius:10px;width:200px;height:400px;touch-action:none}
#blPad{display:flex;justify-content:center;gap:6px;margin-top:8px}#blPad button{font-size:22px;min-width:52px;padding:10px}
#trBox button.op{display:block;width:100%;margin:6px 0;text-align:left}
#recBtn{position:fixed;left:14px;bottom:14px;z-index:70;border-radius:30px;padding:12px 18px;font-weight:800;background:#f1c40f;color:#201700;border:0;box-shadow:0 4px 18px rgba(0,0,0,.5);cursor:pointer}
#recBox{position:fixed;left:14px;bottom:70px;z-index:70;width:min(330px,calc(100vw - 28px));max-height:65vh;overflow:auto;background:#141a18;border:2px solid #f1c40f;border-radius:14px;padding:12px;display:none;color:#fff}
#recBox .f{display:flex;justify-content:space-between;gap:8px;padding:7px 0;border-bottom:1px solid #ffffff1a;font-size:14px}
#recBox .f b{color:#ffd76a}`;
  document.head.appendChild(css);

  const box = document.createElement('div'); box.id = 'arcade';
  box.innerHTML = `<div class="card"><h3>🧱 Bloques Argentos</h3><p class="small mut">Armá líneas completas. Flechas para mover, ↑ para girar, espacio para tirar. Tu mejor puntaje va al tablero de récords.</p>
  <canvas id="blCv" width="200" height="400"></canvas><div id="blInfo" class="small" style="margin:6px 0">Puntos 0 · Líneas 0</div><button id="blGo">▶ Jugar</button>
  <div id="blPad"><button data-k="izq">◀</button><button data-k="gira">⟳</button><button data-k="der">▶</button><button data-k="baja">▼</button><button data-k="tira">⤓</button></div></div>
  <div class="card"><h3>🧠 Trivia Argenta</h3><p class="small mut">10 preguntas por día, 25 segundos cada una. Cuanto más sabés, más ganás: cada acierto paga más que el anterior (10 de 10 = 500 AC).</p><div id="trBox"><button id="trGo">▶ Empezar la trivia</button></div></div>`;
  sec.insertBefore(box, document.getElementById('casaCont'));

  // ---------- Bloques ----------
  const cv = box.querySelector('#blCv'), g = cv.getContext('2d'), T = 20, W = 10, H = 20;
  const FORMAS = [[[1, 1, 1, 1]], [[1, 1], [1, 1]], [[0, 1, 0], [1, 1, 1]], [[1, 0, 0], [1, 1, 1]], [[0, 0, 1], [1, 1, 1]], [[0, 1, 1], [1, 1, 0]], [[1, 1, 0], [0, 1, 1]]];
  const COL = ['', '#74acdf', '#ffd23f', '#c86bff', '#4f7cff', '#ff9a3c', '#46c46a', '#ff5468'];
  let tab, p, puntos, lineas, timer = null;
  const info = t => box.querySelector('#blInfo').textContent = t || `Puntos ${puntos} · Líneas ${lineas}`;
  const choca = (m, x, y) => m.some((f, j) => f.some((v, i) => v && (x + i < 0 || x + i >= W || y + j >= H || (y + j >= 0 && tab[y + j][x + i]))));
  function dibujar() {
    g.clearRect(0, 0, cv.width, cv.height);
    const c = (x, y, n) => { g.fillStyle = COL[n]; g.fillRect(x * T + 1, y * T + 1, T - 2, T - 2); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(x * T + 3, y * T + 3, T - 6, 3); };
    tab.forEach((f, y) => f.forEach((n, x) => n && c(x, y, n)));
    if (p) p.m.forEach((f, j) => f.forEach((v, i) => v && c(p.x + i, p.y + j, p.n)));
  }
  function nueva() {
    const n = Math.floor(Math.random() * FORMAS.length);
    p = { m: FORMAS[n], n: n + 1, x: 3, y: 0 };
    if (choca(p.m, p.x, p.y)) fin();
  }
  function fijar() {
    p.m.forEach((f, j) => f.forEach((v, i) => { if (v && p.y + j >= 0) tab[p.y + j][p.x + i] = p.n; }));
    const quedan = tab.filter(f => f.some(v => !v)), n = H - quedan.length;
    while (quedan.length < H) quedan.unshift(Array(W).fill(0));
    tab = quedan;
    if (n) { puntos += [0, 100, 300, 500, 800][n] * (1 + Math.floor(lineas / 10)); lineas += n; ritmo(); }
    info(); nueva();
  }
  function baja() { if (!choca(p.m, p.x, p.y + 1)) p.y++; else fijar(); }
  function ritmo() { clearInterval(timer); timer = setInterval(() => { if (cv.offsetParent === null) return; baja(); dibujar(); }, Math.max(90, 620 - Math.floor(lineas / 10) * 60)); }
  async function fin() {
    clearInterval(timer); timer = null; p = null; box.querySelector('#blGo').textContent = '▶ Jugar de nuevo';
    const base = `Fin del juego: ${puntos} puntos, ${lineas} líneas.`;
    info(base);
    if (!puntos) return;
    if (!tok()) return info(base + ' Entrá a Mi cuenta para quedar en el récord.');
    try { const r = await post('arcade', { token: tok(), action: 'bloques', puntos, lineas }); info(base + (r.record ? ' ¡Tu mejor marca! 🏆' : '')); records(); } catch { }
  }
  function tecla(k) {
    if (!timer || !p) return;
    if (k === 'izq' && !choca(p.m, p.x - 1, p.y)) p.x--;
    if (k === 'der' && !choca(p.m, p.x + 1, p.y)) p.x++;
    if (k === 'gira') { const m = p.m[0].map((_, i) => p.m.map(f => f[i]).reverse()); for (const d of [0, -1, 1, -2]) if (!choca(m, p.x + d, p.y)) { p.m = m; p.x += d; break; } }
    if (k === 'baja') baja();
    if (k === 'tira') { while (!choca(p.m, p.x, p.y + 1)) p.y++; fijar(); }
    dibujar();
  }
  box.querySelector('#blGo').onclick = ev => { tab = Array.from({ length: H }, () => Array(W).fill(0)); puntos = 0; lineas = 0; info(); ev.target.textContent = '↻ Reiniciar'; ritmo(); nueva(); dibujar(); ev.target.blur(); };
  box.querySelector('#blPad').onclick = ev => { const k = ev.target.dataset.k; if (k) tecla(k); };
  addEventListener('keydown', ev => {
    const k = { ArrowLeft: 'izq', ArrowRight: 'der', ArrowUp: 'gira', ArrowDown: 'baja', ' ': 'tira' }[ev.key];
    if (!k || !timer || cv.offsetParent === null || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    ev.preventDefault(); tecla(k);
  });

  // ---------- Trivia ----------
  const tr = box.querySelector('#trBox'); let reloj = null, ocupado = false;
  async function pedir(data) {
    if (!tok()) { tr.innerHTML = '<p>Para jugar la trivia entrá primero a <a href="#cuenta">Mi cuenta</a>.</p>'; return null; }
    try { return await post('arcade', { token: tok(), ...data }); } catch { tr.innerHTML = '<p>No se pudo conectar. Recargá la página.</p>'; return null; }
  }
  function mostrar(q, aviso) {
    clearInterval(reloj);
    tr.innerHTML = `${aviso || ''}<p class="small mut">Pregunta ${q.n}/${q.total} · ${q.aciertos} bien · ${q.ganado} AC · ⏱ <b id="trSeg">${q.segundos}</b></p><p><b>${e(q.texto)}</b></p>` +
      q.opciones.map((o, i) => `<button class="op" data-i="${i}">${e(o)}</button>`).join('');
    let s = q.segundos;
    reloj = setInterval(() => { s--; const el = tr.querySelector('#trSeg'); if (el) el.textContent = Math.max(0, s); if (s <= 0) responder(q.n, -1); }, 1000);
    tr.querySelectorAll('.op').forEach(b => b.onclick = () => responder(q.n, +b.dataset.i));
  }
  async function responder(n, op) {
    if (ocupado) return; ocupado = true; clearInterval(reloj);
    const r = await pedir({ action: 'responder', n, op }); ocupado = false;
    if (!r) return;
    if (r.error) { tr.innerHTML = `<p>${e(r.error)}</p>`; return; }
    const aviso = r.correcta === undefined ? '' : `<p style="color:${r.bien ? '#46c46a' : '#ff6b6b'}">${r.bien ? `✅ ¡Bien! +${r.gano} AC` : `❌ ${r.tarde ? 'Se acabó el tiempo. ' : ''}Era: ${e(r.correcta)}`}</p>`;
    if (r.pregunta) return mostrar(r.pregunta, aviso);
    tr.innerHTML = `${aviso}<p><b>Terminaste: ${r.aciertos}/10 y ganaste ${r.ganado} AC.</b></p><p class="small mut">Mañana hay otra ronda.</p>`; records();
  }
  tr.querySelector('#trGo').onclick = async () => {
    const r = await pedir({ action: 'empezar' }); if (!r) return;
    if (r.pregunta) mostrar(r.pregunta); else tr.innerHTML = `<p>${e(r.error)}</p><p class="small mut">Hoy: ${r.aciertos}/10, ${r.ganado} AC.</p>`;
  };

  // ---------- tablero flotante de records ----------
  const btn = document.createElement('button'); btn.id = 'recBtn'; btn.textContent = '🏆 Récords';
  const rb = document.createElement('div'); rb.id = 'recBox'; document.body.append(rb, btn);
  async function records() {
    if (rb.style.display !== 'block') return;
    let d; try { d = await (await fetch(apiBase ? apiBase + '/api/records' : 'api/records', { cache: 'no-store' })).json(); } catch { rb.innerHTML = 'No se pudo conectar.'; return; }
    rb.innerHTML = '<b style="font-size:17px">🏆 Quién va ganando</b>' + d.records.map(r => `<div class="f"><span>${r.ico} ${e(r.juego)}</span><span style="text-align:right">${r.quien ? `<b>${e(r.quien)}</b><br><span class="small mut">${e(r.valor)}</span>` : '<span class="mut">¡Sé el primero!</span>'}</span></div>`).join('');
  }
  btn.onclick = async () => {
    const abrir = rb.style.display !== 'block'; rb.style.display = abrir ? 'block' : 'none';
    if (abrir) { rb.innerHTML = 'Cargando...'; try { if (apiBase === null) await getStatus(); } catch { } records(); }
  };
  setInterval(records, 30000);
})();
