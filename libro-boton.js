// Boton flotante "Historia" + popup con el libro de aventuras (se abre con efecto de libro y pasa las hojas).
// Se usa en ase.html, index.html y asa/index.html: calcula la ruta desde donde esta este mismo script.
(function () {
  var me = document.currentScript, base = me ? me.src.replace(/libro-boton\.js.*$/, '') : '';
  var css = document.createElement('style');
  css.textContent = '#lbBtn{position:fixed;left:12px;bottom:84px;z-index:960;width:74px;height:74px;border-radius:50%;border:3px solid #c8923a;padding:0;overflow:hidden;cursor:pointer;background:#3a1d0a;box-shadow:0 6px 20px #000a,0 0 0 4px rgba(200,146,58,.25);animation:lbPulso 2.6s infinite}'
    + '#lbBtn img{width:100%;height:100%;object-fit:cover}#lbBtn span{position:absolute;left:0;right:0;bottom:0;background:rgba(40,20,5,.88);color:#f1d58a;font:700 11px Georgia,serif;padding:2px 0}'
    + '@keyframes lbPulso{50%{box-shadow:0 6px 20px #000a,0 0 0 9px rgba(200,146,58,.12)}}'
    + '#lbModal{position:fixed;inset:0;z-index:99990;background:rgba(5,3,1,.9);display:none;align-items:center;justify-content:center}'
    + '#lbModal.on{display:flex}#lbModal .marco{position:relative;width:min(96vw,900px);height:94vh;border-radius:12px;overflow:hidden;border:3px solid #c8923a;box-shadow:0 20px 80px #000}'
    + '#lbModal iframe{width:100%;height:100%;border:0;background:#120d08}'
    + '#lbModal .x{position:absolute;right:8px;top:8px;z-index:3;width:38px;height:38px;border-radius:50%;border:2px solid #c8923a;background:#2a1406;color:#f1d58a;font:700 20px Georgia;cursor:pointer}';
  document.head.appendChild(css);
  var b = document.createElement('button');
  b.id = 'lbBtn'; b.title = 'Leer la historia de ArgentoPro';
  b.innerHTML = '<img src="' + base + 'img/cuento.webp" alt=""><span>📖 Historia</span>';
  b.onclick = function () { window.abrirLibroPopup(); };
  document.body.appendChild(b);
  var m = document.createElement('div');
  m.id = 'lbModal';
  m.innerHTML = '<div class="marco"><button class="x" onclick="cerrarLibroPopup()" title="Cerrar">✕</button><iframe title="Historia de ArgentoPro"></iframe></div>';
  m.addEventListener('click', function (e) { if (e.target === m) window.cerrarLibroPopup(); });
  document.body.appendChild(m);
  window.abrirLibroPopup = function () {
    var f = m.querySelector('iframe'); if (!f.src) f.src = base + 'libro.html?popup=1';
    m.classList.add('on');
  };
  window.cerrarLibroPopup = function () { m.classList.remove('on'); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') window.cerrarLibroPopup(); });
})();
