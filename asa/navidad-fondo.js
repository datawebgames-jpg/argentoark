// (22/12) Fondo de Navidad de la pagina, pedido de Mauri: nieve, Papa Noel pasando con sus renos ("JO JO JO!") y efectos (hasta el 6/1),
// y en el inicio el icono del evento hasta el 25/12. No tapa los botones (pointer-events:none).
(function () {
  const d = new Date(), hoy = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  if (hoy > '2027-01-06') return;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const css = document.createElement('style');
  css.textContent = `
body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(circle at 80% 12%,rgba(255,240,200,.22),transparent 14%),radial-gradient(ellipse at 50% 115%,rgba(220,240,255,.28),transparent 55%),linear-gradient(180deg,rgba(8,20,48,.55),rgba(10,32,28,.35))}
#nvNieve{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60}
#nvSanta{position:fixed;left:0;top:9vh;width:min(520px,82vw);pointer-events:none;z-index:61;transform:translateX(-120%);filter:drop-shadow(0 0 14px rgba(255,220,140,.75))}
#nvSanta.pasa{animation:nvPasa 13s linear}
@keyframes nvPasa{0%{transform:translate(-110%,30px)}25%{transform:translate(18vw,-18px)}50%{transform:translate(42vw,16px)}75%{transform:translate(70vw,-22px)}100%{transform:translate(105vw,8px)}}
#nvSanta svg{width:100%;height:auto;display:block;animation:nvTrote .5s ease-in-out infinite alternate}
@keyframes nvTrote{from{transform:translateY(-3px)}to{transform:translateY(4px)}}
#nvJo{position:absolute;left:6%;top:-30px;background:#fff;color:#c0141c;font:900 22px/1 system-ui,sans-serif;padding:9px 16px;border-radius:18px;border:3px solid #c0141c;animation:nvJo .9s ease-in-out infinite alternate;white-space:nowrap}
@keyframes nvJo{from{transform:scale(.92) rotate(-3deg)}to{transform:scale(1.08) rotate(3deg)}}
.nvChispa{position:fixed;pointer-events:none;z-index:60;color:#ffe27a;font-size:16px;animation:nvChispa 1.4s ease-out forwards}
@keyframes nvChispa{to{opacity:0;transform:translateY(46px) rotate(160deg) scale(.3)}}
#nvIcono{display:flex;align-items:center;gap:14px;margin:0 0 16px;text-decoration:none;color:#fff;background:linear-gradient(135deg,#7a0d12,#b3161d);border:3px solid #ffd76a;border-radius:18px;padding:12px 16px;max-width:560px;animation:nvBrillo 1.6s ease-in-out infinite alternate}
#nvIcono .c{flex:none;width:74px;height:74px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:46px}
#nvIcono b{font-size:20px;display:block}
@keyframes nvBrillo{from{box-shadow:0 0 8px rgba(255,215,106,.4)}to{box-shadow:0 0 30px rgba(255,215,106,.95)}}
@media (prefers-reduced-motion:reduce){#nvSanta,#nvNieve{display:none}#nvIcono{animation:none}}`;
  document.head.appendChild(css);

  // ---------- icono del evento en el inicio (hasta el 25/12) ----------
  const hero = document.querySelector('header.hero[data-tab="inicio"]');
  if (hero && hoy <= '2026-12-25') {
    const a = document.createElement('a');
    a.id = 'nvIcono'; a.href = '#navidad';
    a.innerHTML = '<span class="c">🎅</span><span><b>🎄 EVENTO DE NAVIDAD</b><span class="small">Papá Noel en el juego, regalos, el Grinch y los renos. ¡Tocá acá!</span></span>';
    a.addEventListener('click', joJo);
    hero.insertBefore(a, hero.querySelector('h1'));
  }
  // la voz solo puede sonar si la persona toca algo: suena al tocar el icono
  function joJo() {
    try { const u = new SpeechSynthesisUtterance('Jo, jo, jo! Feliz Navidad!'); u.lang = 'es-AR'; u.pitch = 0.3; u.rate = 0.85; speechSynthesis.speak(u); } catch (e) { }
  }
  if (quieto) return;

  // ---------- nieve ----------
  const cv = document.createElement('canvas'); cv.id = 'nvNieve'; document.body.appendChild(cv);
  const g = cv.getContext('2d'); let W, H;
  const medir = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; }; addEventListener('resize', medir); medir();
  const copos = Array.from({ length: innerWidth < 700 ? 60 : 130 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.6, v: .4 + Math.random() * 1.1, f: Math.random() * 6 }));
  (function caer() {
    g.clearRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.8)';
    for (const c of copos) {
      c.y += c.v; c.f += .015; c.x += Math.sin(c.f) * .5; if (c.y > H) { c.y = -5; c.x = Math.random() * W; }
      g.beginPath(); g.arc(c.x, c.y, c.r, 0, 7); g.fill();
    }
    requestAnimationFrame(caer);
  })();

  // ---------- Papa Noel con el trineo y los renos ----------
  const reno = (x, rojo) => `<g transform="translate(${x},0)">
    <path d="M14 66l-8 24M26 68l4 24M52 68l-4 24M62 66l12 22" stroke="#6b3f1d" stroke-width="5" stroke-linecap="round" fill="none"/>
    <ellipse cx="38" cy="58" rx="30" ry="15" fill="#8a5a2b"/><path d="M58 52L72 30" stroke="#8a5a2b" stroke-width="13" stroke-linecap="round"/>
    <ellipse cx="78" cy="28" rx="14" ry="10" fill="#8a5a2b"/><circle cx="80" cy="25" r="2" fill="#111"/>
    <circle cx="91" cy="30" r="${rojo ? 5 : 3.5}" fill="${rojo ? '#ff2b2b' : '#2a1608'}"/>
    <path d="M72 20L64 2M68 11l-9-3M70 15l8-13M75 7l8 1" stroke="#e8c48a" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M9 52l-8-8" stroke="#f3e3c8" stroke-width="6" stroke-linecap="round"/><path d="M52 46l6 22" stroke="#c0141c" stroke-width="4"/></g>`;
  const santa = document.createElement('div'); santa.id = 'nvSanta';
  santa.innerHTML = `<div id="nvJo">¡JO JO JO!</div><svg viewBox="0 0 480 120">
    <path d="M118 66 Q260 82 430 52" stroke="#ffd76a" stroke-width="2.5" fill="none"/>
    <path d="M8 62q2 34 34 34h62q22 0 26-30l-20 2q-4 8-16 8H48Q30 74 30 52z" fill="#b3161d" stroke="#ffd76a" stroke-width="3"/>
    <path d="M14 108h112q14 0 14-14M38 96v12M100 96v12" stroke="#ffd76a" stroke-width="5" stroke-linecap="round" fill="none"/>
    <circle cx="34" cy="48" r="20" fill="#2e7d32"/><path d="M34 28v40M14 48h40" stroke="#ffd76a" stroke-width="4"/>
    <ellipse cx="78" cy="56" rx="22" ry="22" fill="#d4222a"/><rect x="58" y="64" width="40" height="7" fill="#222"/>
    <circle cx="82" cy="28" r="12" fill="#f4c7a1"/><path d="M70 30q2 26 16 26t14-24q-14 10-30-2z" fill="#fff"/>
    <path d="M69 22q4-22 26-16l-14 4 14 12z" fill="#d4222a"/><rect x="68" y="18" width="28" height="7" rx="3" fill="#fff"/><circle cx="96" cy="7" r="5" fill="#fff"/>
    <circle cx="86" cy="27" r="1.8" fill="#111"/><path d="M94 48q14-4 22 16" stroke="#d4222a" stroke-width="9" stroke-linecap="round" fill="none"/>
    ${reno(160, false)}${reno(268, false)}${reno(378, true)}</svg>`;
  document.body.appendChild(santa);
  // (31/12) desde las 00:00 del 2027 ya no pasa el trineo: un ptero argentino lleva el cartel de Feliz 2027
  const T27 = Date.parse('2027-01-01T00:00:00-03:00');
  const ano = () => { santa.innerHTML = `<svg viewBox="0 0 480 120">
    <path d="M306 62Q340 52 372 58" stroke="#ffd76a" stroke-width="3" fill="none"/>
    <path d="M10 34q20 8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 26 2v52q-13-6-26-2t-40 0-40 0-40 0-40 0-40 0-40 0-40 0z" fill="#74acdf" stroke="#ffd76a" stroke-width="3"/>
    <path d="M12 54q20 8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 24 1v16q-12-5-24-1t-40 0-40 0-40 0-40 0-40 0-40 0-40 0z" fill="#fff"/>
    <text x="158" y="71" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="30" fill="#0b2a55">¡FELIZ 2027!</text>
    <path d="M404 58L372 6q34 4 58 40z" fill="#c9763a"/><path d="M412 64L384 112q34-8 52-44z" fill="#a85c28"/>
    <ellipse cx="412" cy="60" rx="36" ry="13" fill="#d98a45"/><path d="M438 56l18-12 22 8-24 3-4 8z" fill="#d98a45"/>
    <path d="M454 45l-20-18 28 14z" fill="#b3161d"/><circle cx="456" cy="50" r="2.4" fill="#111"/><path d="M378 62l-22-4 20 12z" fill="#a85c28"/></svg>`; };
  if (Date.now() >= T27) ano(); else setTimeout(ano, T27 - Date.now());
  let chispas = null;
  function pasar() {
    santa.classList.remove('pasa'); void santa.offsetWidth; santa.classList.add('pasa');
    clearInterval(chispas);
    chispas = setInterval(() => {
      const r = santa.getBoundingClientRect(); if (r.left > innerWidth || r.right < 0) return;
      const s = document.createElement('span'); s.className = 'nvChispa'; s.textContent = Math.random() < .5 ? '✦' : '❄';
      s.style.left = (r.left + Math.random() * 60) + 'px'; s.style.top = (r.top + r.height * (.4 + Math.random() * .5)) + 'px';
      document.body.appendChild(s); setTimeout(() => s.remove(), 1400);
    }, 90);
    setTimeout(() => clearInterval(chispas), 13000);
  }
  setTimeout(pasar, 1200); setInterval(() => { if (!document.hidden) pasar(); }, 24000);
})();
