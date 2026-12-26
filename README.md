# El Comité de Sangre Fría — Oneshot

Landing, fichas de personaje, mapa y mesa de dados para una sesión única de D&D 5e. Sitio 100% estático (HTML, CSS y un poco de JavaScript, sin build ni dependencias), listo para GitHub Pages, Netlify o Cloudflare Pages.

## Estructura

```
├── index.html            → Aventura (portada, datos de la sesión, tablón)
├── personajes.html       → tarjetas de los 5 personajes
├── mapa.html             → mapa con marcadores y lista de lugares
├── style.css             → estilos compartidos (paleta en :root)
├── dados.js              → mesa de dados, compartida por todas las páginas
├── assets/
│   ├── portada.jpg       → imagen de la portada
│   ├── pj1.png … pj5.png → retratos
│   ├── map.png           → mapa
│   ├── fonts/            → tipografías
│   └── ui/               → íconos
└── personajes/           → ficha completa de cada personaje
```

## Editar contenido

1. Abrí `index.html` y completá el gancho de la oneshot y la fecha. El nombre y la raza de cada personaje van en tres lugares: el tablón de `index.html`, su tarjeta en `personajes.html` y su ficha.
2. Abrí cada archivo en `personajes/` y reemplazá todo lo marcado como `EDITAR` o `Nombre del PJ N`: características, salvaciones, habilidades, trasfondo (rasgo/ideal/vínculo/defecto), equipo y rasgos de clase.
3. Si un personaje lanza conjuros, copiá la sección "Conjuros" de `personaje-2.html` a su ficha.
4. Borrá el aviso `<p class="aviso">…</p>` de cada ficha una vez completada.

## Reemplazar los retratos

Subí la imagen nueva como `assets/pjN.png` y se actualiza en la tarjeta y en la ficha. Conviene mantener la proporción actual (412×500 px), con la cara en la mitad de arriba.

## El mapa

La imagen es `assets/map.png`. Cada marcador es un `<button class="marcador">` de `mapa.html`: `left` y `top` son porcentajes de la imagen, y `data-lugar` lo une con el nombre de la lista. El tono rojizo lo pone `style.css` (bloque "Mapa"); la imagen original no cambia.

## Desplegar en GitHub Pages

```bash
git init
git add .
git commit -m "Sitio de la oneshot"
git branch -M main
git remote add origin <URL_DE_TU_REPO>
git push -u origin main
```

Después, en el repo de GitHub: **Settings → Pages → Source: `main` / carpeta raíz (`/`)**. El sitio queda publicado en `https://<usuario>.github.io/<repo>/`.

## Personalización rápida

Los colores, tipografías y componentes están centralizados como variables CSS al inicio de `style.css` (bloque `:root`), así que podés cambiar la paleta entera editando esos valores.
