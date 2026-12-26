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
│   ├── pj1.jpg … pj5.jpg → retratos
│   ├── map.png           → mapa
│   ├── fonts/            → tipografías
│   └── ui/               → íconos
└── personajes/           → ficha completa de cada personaje
```

## Editar contenido

- **Aventura:** en `index.html` faltan el gancho de la partida y la fecha (marcados con `EDITAR`). El nombre de quien dirige está en el pie de todas las páginas.
- **Personajes:** los cinco son de nivel 3, con reglas de D&D 5e (2014): conjunto estándar de características y PG promedio. Si cambiás un nombre o un dato, actualizalo en su ficha, en su tarjeta de `personajes.html` y en el tablón de `index.html`.

## Reemplazar los retratos

Subí la imagen nueva como `assets/pjN.jpg` y se actualiza en la tarjeta y en la ficha. Conviene mantener el tamaño actual (800×1200 px, vertical 2:3), con la cara en el tercio de arriba.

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
