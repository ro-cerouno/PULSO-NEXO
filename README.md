# PULSONEXO — sitio final (Entrega 5, Punto Ciego)

## Qué incluye
Sitio editorial en blanco y negro con acento vino (`#6B1023`), tipografía Archivo Black,
efecto de "linterna" + parallax en el Inicio, narraciones en audio por pieza, y modo oscuro/claro.

### Estructura de navegación
`Inicio · Qué hago · Mis trabajos · Sobre mí · Contacto`

### Contenido integrado
- **Autopsia textual** — `autopsia.html`
- **Nota informativa** (Zócalo) — `nota-zocalo.html`
- **Nota informativa** (Taquería) — `nota-taqueria.html`
- **Crónica** — `cronica-noche-condesa.html`
- **Entrevista** (Gerardo Bieletto) — `entrevista-bieletto.html`
- **Editorial** — `editorial-ciudad-moda.html`
- **Infografía** — `infografia-capital-cultural.html`

Cada una tiene narración en audio (botón circular discreto junto al título, se expande al hacer clic).

## Cómo publicar en GitHub Pages
1. Ve a tu repositorio en GitHub → **Add file → Upload files**.
2. Arrastra **todo el contenido** de esta carpeta (los `.html`, `styles.css`, `script.js`, `premium.js`, `audio.js`, `README.md`, y las carpetas `images/` y `audio/` completas).
3. Borra del repo cualquier archivo viejo que ya no exista aquí (por ejemplo `hero3d.js` o la carpeta `fonts/`, si los subiste en una versión anterior).
4. **Commit changes.**
5. Si GitHub Pages ya estaba activado, se actualiza solo en 1-2 minutos.

## Notas técnicas
- No hay música de fondo ni dependencias 3D — todo el sitio es HTML/CSS/JS puro, sin librerías externas.
- El efecto de "linterna" (Inicio) solo aparece en dispositivos con cursor (desktop); en móvil se ven las fotos directamente.
- Las animaciones respetan `prefers-reduced-motion`.
