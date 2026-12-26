// Mesa de dados: se dibuja en cada <section class="dados" data-raiz="ruta/">.
// Con data-abierta arranca desplegada. El historial dura mientras la pestaña esté abierta.
(() => {
  const mesa = document.querySelector('.dados');
  if (!mesa) return;
  const ui = (mesa.dataset.raiz || '') + 'assets/ui/';
  const icono = (n, t) => `<img src="${ui}${n}.svg" width="${t}" height="${t}" alt="">`;
  const TIPOS = [4, 6, 8, 10, 12, 20, 100];
  const CLAVE = 'comite-tiradas';
  let caras = 20, cantidad = 1, modificador = 0, historial = [];
  try { historial = JSON.parse(sessionStorage.getItem(CLAVE)) || []; } catch {}

  const paso = (id, nombre) => `
    <div><p class="rotulo">${nombre}</p>
      <div class="paso">
        <button type="button" data-paso="${id}" data-delta="-1" aria-label="Bajar ${nombre.toLowerCase()}">${icono('minus', 13)}</button>
        <output id="d-${id}"></output>
        <button type="button" data-paso="${id}" data-delta="1" aria-label="Subir ${nombre.toLowerCase()}">${icono('plus', 13)}</button>
      </div></div>`;

  mesa.innerHTML = `
    <button type="button" class="dados-cabeza" aria-controls="dados-cuerpo">
      <span class="dados-emblema">${icono('die-mesa', 25)}</span>
      <span class="dados-titulo"><strong>Mesa de dados</strong>
        <small class="si-cerrada">ABRIR MESA</small><small class="si-abierta">HERRAMIENTA DE JUEGO</small></span>
      <span class="dados-icono"><span class="si-cerrada">${icono('chev', 17)}</span><span class="si-abierta">${icono('close', 16)}</span></span>
    </button>
    <div class="dados-cuerpo" id="dados-cuerpo">
      <div><p class="rotulo">Tipo de dado</p>
        <div class="tipos">${TIPOS.map(t => `<button type="button" data-caras="${t}">d${t}</button>`).join('')}</div></div>
      <div class="ajustes">${paso('cantidad', 'Cantidad')}${paso('modificador', 'Modificador')}</div>
      <div class="resultado" aria-live="polite">
        <div class="resultado-dado">${icono('die-resultado', 80)}<strong>–</strong></div>
        <p class="rotulo">Resultado</p><p class="resultado-detalle">Todavía no tiraste</p>
      </div>
      <button type="button" class="boton" data-tirar><span></span>${icono('die-boton', 16)}</button>
      <div class="ultimas"><p class="rotulo">Últimas tiradas</p><ul class="historial"></ul></div>
    </div>`;

  const $ = s => mesa.querySelector(s);
  const signo = n => (n < 0 ? '−' : '+') + Math.abs(n);
  const formula = () => `${cantidad}d${caras} ${modificador < 0 ? '−' : '+'} ${Math.abs(modificador)}`;

  // Azar parejo: descarta los valores que sesgarían el resto de la división.
  const dado = n => {
    const tope = Math.floor(2 ** 32 / n) * n, b = new Uint32Array(1);
    do crypto.getRandomValues(b); while (b[0] >= tope);
    return b[0] % n + 1;
  };

  function abrir(si) {
    mesa.classList.toggle('abierta', si);
    $('.dados-cabeza').setAttribute('aria-expanded', si);
  }
  function pintar() {
    mesa.querySelectorAll('[data-caras]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.caras === caras));
    $('#d-cantidad').textContent = cantidad;
    $('#d-modificador').textContent = signo(modificador);
    $('[data-tirar] span').textContent = `Tirar ${cantidad}d${caras}`;
    $('.ultimas').hidden = !historial.length;
    $('.historial').innerHTML = '';
    for (const t of historial) {
      const li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('b');
      a.textContent = t.f; b.textContent = t.total;
      li.append(a, b); $('.historial').append(li);
    }
  }
  function tirar() {
    const caen = Array.from({ length: cantidad }, () => dado(caras));
    const total = caen.reduce((a, b) => a + b, 0) + modificador;
    const numero = $('.resultado-dado strong');
    numero.textContent = String(total).replace('-', '−');
    numero.style.fontSize = String(total).length > 3 ? '27px' : String(total).length > 2 ? '34px' : '';
    $('.resultado-detalle').textContent = `${formula()}  ·  [${caen.join(', ')}]`;
    const caja = $('.resultado-dado');
    caja.classList.remove('girando'); void caja.offsetWidth; caja.classList.add('girando');
    historial = [{ f: formula(), total: numero.textContent }, ...historial].slice(0, 5);
    try { sessionStorage.setItem(CLAVE, JSON.stringify(historial)); } catch {}
    pintar();
  }

  mesa.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.matches('.dados-cabeza')) return abrir(!mesa.classList.contains('abierta'));
    if (b.dataset.caras) caras = +b.dataset.caras;
    if (b.dataset.paso === 'cantidad') cantidad = Math.min(20, Math.max(1, cantidad + +b.dataset.delta));
    if (b.dataset.paso === 'modificador') modificador = Math.min(20, Math.max(-20, modificador + +b.dataset.delta));
    if ('tirar' in b.dataset) return tirar();
    pintar();
  });

  abrir('abierta' in mesa.dataset);
  pintar();
})();
