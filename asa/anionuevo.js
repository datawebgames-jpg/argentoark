// (31/12) Anio Nuevo 2027: a las 00:00 de Argentina, popup con fuegos artificiales y boton "Quiero mi regalo" (vale el 1/1).
(function () {
  const DESDE = Date.parse('2027-01-01T00:00:00-03:00'), HASTA = Date.parse('2027-01-02T00:00:00-03:00');
  const prueba = /[?&]ver2027/.test(location.search);
  const visto = () => { try { return !!localStorage.getItem('asa_2027'); } catch { return false; } };
  function abrir() {
    if (document.getElementById('an27') || (!prueba && (Date.now() >= HASTA || visto()))) return;
    const viejo = document.getElementById('videoNavidad');
    if (viejo) { try { viejo.querySelector('video').pause(); } catch { } viejo.remove(); }
    const m = document.createElement('div'); m.id = 'an27';
    m.innerHTML = `<style>
#an27{position:fixed;inset:0;z-index:2147483000;background:radial-gradient(ellipse at 50% 30%,#14204d,#030511 75%);display:flex;align-items:center;justify-content:center;text-align:center;padding:16px;overflow:auto;color:#fff;font-family:system-ui,sans-serif}
#an27 canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
#an27 .c{position:relative;margin:auto;max-width:900px}
#an27 .n{font-weight:900;font-size:min(34vw,230px);line-height:1;background:linear-gradient(180deg,#fff6c8,#ffd23f 45%,#d98a00);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 26px rgba(255,200,60,.8));animation:an27l 1.4s ease-in-out infinite alternate}
#an27 .t{font-weight:900;font-size:min(10vw,70px);line-height:1.05;text-shadow:0 0 18px #74c0ff,0 4px 0 #0b2a55}
#an27 p{font-size:min(5vw,21px);margin:20px auto 16px;max-width:520px;background:rgba(0,0,0,.5);padding:12px 16px;border-radius:14px}
#an27 button{font:900 min(6vw,26px) system-ui,sans-serif;border:0;border-radius:40px;padding:15px 34px;cursor:pointer;background:linear-gradient(135deg,#ffd23f,#ff8a00);color:#2a1600;box-shadow:0 0 30px rgba(255,190,50,.9)}
#an27 .x{display:block;margin:14px auto 0;background:none;box-shadow:none;color:#cfd8ff;font:600 15px system-ui,sans-serif;text-decoration:underline;padding:6px}
#an27r{min-height:24px;margin-top:14px;font-weight:700;font-size:18px}
@keyframes an27l{from{transform:scale(.96)}to{transform:scale(1.04)}}
</style><canvas></canvas><div class="c">
<div class="n">2027</div><div class="t">ARK ARGENTO PRO</div>
<p>🎁 Si vinculás tu cuenta del juego con la página, <b>hoy por Año Nuevo ganás un regalo</b>.</p>
<button id="an27q">🎁 Quiero mi regalo</button>
<div id="an27r"></div>
<button class="x" id="an27x">Entrar a la página</button></div>`;
    document.body.appendChild(m);
    const cerrar = () => { if (!prueba) try { localStorage.setItem('asa_2027', '1'); } catch { } m.remove(); };
    m.querySelector('#an27x').onclick = cerrar;
    const out = m.querySelector('#an27r'), btn = m.querySelector('#an27q');
    const vincular = () => {
      out.innerHTML = 'Primero vinculá tu cuenta: en el juego escribí <b>/vincular</b> y poné el código en <b>Mi cuenta</b>. Después volvé y tocá "Quiero mi regalo".<br><button id="an27v" style="margin-top:10px;font-size:18px">🔗 Vincular mi cuenta</button>';
      out.querySelector('#an27v').onclick = () => { m.remove(); location.hash = '#cuenta'; boton(); };
    };
    btn.onclick = async () => {
      btn.disabled = true; out.textContent = 'Buscando tu cuenta...';
      try {
        if (!getTok()) await tryAuto();
        if (!getTok()) vincular();
        else {
          const r = await post('anionuevo', { token: getTok() });
          if (r.vincular) vincular();
          else { out.textContent = r.text || r.error || 'No pude, probá de nuevo.'; if (r.ok) { cerrarBoton(); try { localStorage.setItem('asa_2027', '1'); } catch { } } }
        }
      } catch (e) { out.textContent = (e && e.message) || 'No pude conectar con el server, probá de nuevo.'; }
      btn.disabled = false;
    };
    fuegos(m.querySelector('canvas'), m);
  }
  // si cerro el popup sin cobrar, queda un boton flotante para volver a abrirlo (hasta las 00 del 2/1)
  function cerrarBoton() { const b = document.getElementById('an27b'); if (b) b.remove(); try { localStorage.setItem('asa_2027_ok', '1'); } catch { } }
  function boton() {
    let ok = false; try { ok = !!localStorage.getItem('asa_2027_ok'); } catch { }
    if (ok || Date.now() < DESDE || Date.now() >= HASTA || document.getElementById('an27b')) return;
    const b = document.createElement('button'); b.id = 'an27b'; b.textContent = '🎁 Regalo 2027';
    b.style.cssText = 'position:fixed;left:14px;bottom:18px;z-index:2147482000;border:0;border-radius:30px;padding:12px 18px;font:900 15px system-ui,sans-serif;background:linear-gradient(135deg,#ffd23f,#ff8a00);color:#2a1600;box-shadow:0 4px 16px rgba(0,0,0,.6);cursor:pointer';
    b.onclick = () => { try { localStorage.removeItem('asa_2027'); } catch { } abrir(); };
    document.body.appendChild(b);
  }
  function fuegos(cv, m) {
    const g = cv.getContext('2d'); let W, H, chispas = [], prox = 0;
    const medir = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; }; medir(); addEventListener('resize', medir);
    const COL = ['#ffd23f', '#ff5b5b', '#74c0ff', '#ffffff', '#5dff9b', '#ff7ee2'];
    (function paso(t = 0) {
      if (!m.isConnected) return;
      g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = 'lighter';
      if (t > prox) {
        prox = t + 320 + Math.random() * 420;
        const x = W * (.1 + Math.random() * .8), y = H * (.08 + Math.random() * .5), c = COL[Math.random() * COL.length | 0];
        for (let i = 0; i < 80; i++) { const a = Math.random() * 6.283, v = 1 + Math.random() * 4.6; chispas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, c }); }
      }
      chispas = chispas.filter(p => p.vida > 0);
      for (const p of chispas) { p.x += p.vx; p.y += p.vy; p.vy += .045; p.vx *= .98; p.vy *= .98; p.vida -= .014; g.globalAlpha = Math.max(0, p.vida); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, 2.4, 0, 7); g.fill(); }
      g.globalAlpha = 1; requestAnimationFrame(paso);
    })();
  }
  function empezar() { abrir(); boton(); }
  if (prueba || Date.now() >= DESDE) setTimeout(empezar, 600);
  else if (DESDE - Date.now() < 2e9) setTimeout(empezar, DESDE - Date.now() + 500);
  // el celu duerme los relojes: al volver a la pestania se revisa de nuevo
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() >= DESDE) empezar(); });
})();
