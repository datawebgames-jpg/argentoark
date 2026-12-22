// Popup del libro "Cuento de nuestro amado ArgentoPro" (se abre desde la tarjeta del Inicio o desde el menu).
// Se usa en ase.html, index.html y asa/index.html: calcula la ruta desde donde esta este mismo script.
(function () {
  var me = document.currentScript, base = me ? me.src.replace(/libro-boton\.js.*$/, '') : '';
  var css = document.createElement('style');
  css.textContent = '#lbModal{position:fixed!important;inset:0!important;z-index:2147483647!important;background:rgba(5,3,1,.94)!important;display:none!important;align-items:center;justify-content:center;margin:0!important;padding:0!important}'
    + '#lbModal.on{display:flex!important}#lbModal .lbMarco{position:relative!important;width:min(98vw,1100px)!important;height:96vh!important;height:96dvh!important;border-radius:12px;overflow:hidden;border:3px solid #c8923a;box-shadow:0 20px 80px #000;background:#120d08!important;margin:0!important;padding:0!important}'
    + '#lbModal iframe{display:block!important;width:100%!important;height:100%!important;border:0!important;background:#120d08!important;margin:0!important;max-width:none!important}'
    + '#lbModal .lbX{all:unset;box-sizing:border-box;position:absolute!important;right:10px;top:10px;z-index:5;width:40px;height:40px;border-radius:50%;border:2px solid #c8923a;background:#2a1406;color:#f1d58a;font:700 20px/36px Georgia,serif;text-align:center;cursor:pointer}'
    + '.lbCard{display:flex;gap:14px;align-items:center;margin:0 0 14px;padding:12px;border-radius:14px;border:2px solid #c8923a;background:linear-gradient(135deg,#3a1d0a,#1c0d04);color:#f1d58a;cursor:pointer;text-decoration:none;box-shadow:0 6px 20px #0008}'
    + '.lbCard img{width:96px;height:96px;object-fit:cover;border-radius:8px;border:2px solid #c8923a;flex:none}.lbCard b{display:block;font:700 21px Georgia,serif;margin-bottom:2px}.lbCard span{font:15px Georgia,serif;color:#e7d3a2}'
    + '.lbCard em{display:inline-block;margin-top:6px;padding:6px 14px;border-radius:8px;background:linear-gradient(90deg,#c8923a,#8c2f1b);color:#fff;font:700 15px Georgia,serif;font-style:normal}';
  document.head.appendChild(css);
  var m = document.createElement('div');
  m.id = 'lbModal';
  m.innerHTML = '<div class="lbMarco"><button class="lbX" onclick="cerrarLibroPopup()" title="Cerrar">✕</button><iframe title="Cuento de nuestro amado ArgentoPro"></iframe></div>';
  m.addEventListener('click', function (e) { if (e.target === m) window.cerrarLibroPopup(); });
  document.body.appendChild(m);
  window.abrirLibroPopup = function () {
    var f = m.querySelector('iframe'); if (!f.src) f.src = base + 'libro.html?popup=1&v=4';
    m.classList.add('on'); document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden';
  };
  window.cerrarLibroPopup = function () { m.classList.remove('on'); document.documentElement.style.overflow = ''; document.body.style.overflow = ''; };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') window.cerrarLibroPopup(); });
  // donde dice "Historia" (menu, mosaico del Inicio, menu de ASA) se abre el libro como popup
  document.querySelectorAll('a[href="historia.html"]').forEach(function (a) {
    a.setAttribute('href', 'javascript:void 0'); a.addEventListener('click', function (e) { e.preventDefault(); window.abrirLibroPopup(); });
    a.innerHTML = a.innerHTML.replace('📚', '📖');
  });
  // tarjeta con la tapa: se pone donde haya un contenedor .lbSlot (ase.html) o al principio de la pagina
  window.lbTarjeta = function () { return '<a class="lbCard" onclick="abrirLibroPopup()"><img src="' + base + 'img/cuento.webp" alt=""><div><b>📖 Cuento de nuestro amado ArgentoPro</b><span>Un libro de aventuras que se abre y pasa las hojas: «Había una vez…». Elegí a qué personaje seguir.</span><br><em>Abrir el libro</em></div></a>'; };
  var slot = document.querySelector('.lbSlot'); if (slot) slot.innerHTML = window.lbTarjeta();
})();
