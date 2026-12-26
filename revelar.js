// Aventureros sellados: sus datos están cifrados en ocultos/ y solo se abren con la palabra clave.
// Cada navegador recuerda a quiénes ya reveló.
const Revelar = (() => {
  const RAIZ = document.currentScript.dataset.raiz || '';
  const NUMEROS = [6, 7, 8], GUARDADO = 'comite-revelados';
  const abiertos = {};
  let guardadas = {};
  try { guardadas = JSON.parse(localStorage.getItem(GUARDADO)) || {}; } catch {}
  const guardar = () => { try { localStorage.setItem(GUARDADO, JSON.stringify(guardadas)); } catch {} };
  const norm = s => s.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g, '');
  const bytes = b => Uint8Array.from(atob(b), c => c.charCodeAt(0));

  const cargar = n => window.OCULTOS?.[n] ? Promise.resolve() : new Promise((ok, mal) => {
    const s = document.createElement('script');
    s.src = `${RAIZ}ocultos/${n}.js`; s.onload = ok; s.onerror = mal;
    document.head.append(s);
  });

  // Devuelve el personaje, o null si la palabra no es la suya.
  async function abrir(n, palabra) {
    if (abiertos[n]) return abiertos[n];
    await cargar(n);
    const o = window.OCULTOS[n];
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(palabra), 'PBKDF2', false, ['deriveKey']);
    const llave = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(o.sal), iterations: 600000 },
      base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    try {
      const claro = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(o.iv) }, llave, bytes(o.datos));
      return abiertos[n] = JSON.parse(new TextDecoder().decode(claro));
    } catch { return null; }
  }

  // Prueba la palabra con los que siguen sellados. Devuelve el número que abrió, o null.
  async function probar(texto) {
    const palabra = norm(texto);
    if (!palabra) return null;
    const faltan = NUMEROS.filter(n => !guardadas[n]);
    const res = await Promise.all(faltan.map(n => abrir(n, palabra)));
    const i = res.findIndex(Boolean);
    if (i < 0) return null;
    guardadas[faltan[i]] = palabra; guardar();
    return faltan[i];
  }

  return {
    NUMEROS, probar,
    revelado: n => guardadas[n] ? abrir(n, guardadas[n]) : Promise.resolve(null),
    hay: () => Object.keys(guardadas).length > 0,
    sellar() { guardadas = {}; guardar(); location.replace(location.pathname); }
  };
})();
