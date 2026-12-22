// Popup del libro "Cuento de nuestro amado ArgentoPro" (se abre desde la tarjeta del Inicio o desde el menu).
// Se usa en ase.html, index.html y asa/index.html: calcula la ruta desde donde esta este mismo script.
(function () {
  var me = document.currentScript, base = me ? me.src.replace(/libro-boton\.js.*$/, '') : '';
  var css = document.createElement('style');
  css.textContent = '#lbModal{position:fixed;inset:0;z-index:99990;background:rgba(5,3,1,.92);display:none;align-items:center;justify-content:center}'
    + '#lbModal.on{display:flex}#lbModal .marco{position:relative;width:min(98vw,1100px);height:96vh;border-radius:12px;overflow:hidden;border:3px solid #c8923a;box-shadow:0 20px 80px #000}'
    + '#lbModal iframe{width:100%;height:100%;border:0;background:#120d08}'
    + '#lbModal .x{position:absolute;right:8px;top:8px;z-index:3;width:38px;height:38px;border-radius:50%;border:2px solid #c8923a;background:#2a1406;color:#f1d58a;font:700 20px Georgia;cursor:pointer}'
    + '.lbCard{display:flex;gap:14px;align-items:center;margin:0 0 14px;padding:12px;border-radius:14px;border:2px solid #c8923a;background:linear-gradient(135deg,#3a1d0a,#1c0d04);color:#f1d58a;cursor:pointer;text-decoration:none;box-shadow:0 6px 20px #0008}'
    + '.lbCard img{width:96px;height:96px;object-fit:cover;border-radius:8px;border:2px solid #c8923a;flex:none}.lbCard b{display:block;font:700 21px Georgia,serif;margin-bottom:2px}.lbCard span{font:15px Georgia,serif;color:#e7d3a2}'
    + '.lbCard em{display:inline-block;margin-top:6px;padding:6px 14px;border-radius:8px;background:linear-gradient(90deg,#c8923a,#8c2f1b);color:#fff;font:700 15px Georgia,serif;font-style:normal}';
  document.head.appendChild(css);
  var m = document.createElement('div');
  m.id = 'lbModal';
  m.innerHTML = '<div class="marco"><button class="x" onclick="cerrarLibroPopup()" title="Cerrar">✕</button><iframe title="Cuento de nuestro amado ArgentoPro"></iframe></div>';
  m.addEventListener('click', function (e) { if (e.target === m) window.cerrarLibroPopup(); });
  document.body.appendChild(m);
  window.abrirLibroPopup = function () {
    var f = m.querySelector('iframe'); if (!f.src) f.src = base + 'libro.html?popup=1';
    m.classList.add('on');
  };
  window.cerrarLibroPopup = function () { m.classList.remove('on'); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') window.cerrarLibroPopup(); });
  // enlace en el menu de arriba (despues de "Inicio")
  var nav = document.querySelector('nav'); if (nav) {
    var a = document.createElement('a'); a.href = 'javascript:void 0'; a.textContent = '📖 Cuento'; a.onclick = function () { window.abrirLibroPopup(); };
    a.style.cssText = 'background:linear-gradient(135deg,#c8923a,#8c2f1b);color:#fff;border-radius:8px;font-weight:700';
    var ini = nav.querySelector('a[href="#inicio"]'); if (ini && ini.nextSibling) nav.insertBefore(a, ini.nextSibling); else nav.appendChild(a);
  }
  // tarjeta con la tapa: se pone donde haya un contenedor .lbSlot (ase.html) o al principio de la pagina
  window.lbTarjeta = function () { return '<a class="lbCard" onclick="abrirLibroPopup()"><img src="' + base + 'img/cuento.webp" alt=""><div><b>📖 Cuento de nuestro amado ArgentoPro</b><span>Un libro de aventuras que se abre y pasa las hojas: «Había una vez…». Elegí a qué personaje seguir.</span><br><em>Abrir el libro</em></div></a>'; };
  var slot = document.querySelector('.lbSlot'); if (slot) slot.innerHTML = window.lbTarjeta();
})();
