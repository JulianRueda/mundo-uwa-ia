---
name: ajustar-mapa
description: Modifica el mapa del territorio U'wa (zonas, marcadores, relieve o mapa de Colombia). Úsala para cambiar lugares, límites, colores o datos geográficos.
---

# Ajustar el mapa

| Qué | Dónde |
|---|---|
| Los tres mundos (posición, nombre, descripción) | Botones `data-mapa-marcador` de `index.html`: `data-lat`, `data-lon`, `data-titulo`, `data-descripcion` |
| Límites de las zonas | `assets/terreno/zonas-uwa.json` |
| Relieve | `assets/terreno/territorio-uwa-terrarium.png` (400 × 575 px; N 7.15, S 6.05, O −72.56, E −71.79) |
| Colores | `--mapa-*` en `css/tokens.css` |
| Cámara, luz y curvas de nivel | `js/mapa.js` |
| Mapa de Colombia y respaldo sin 3D | SVG `mapa__pais` y `mapa__respaldo` de `index.html` |

## Reglas
- **Ningún dato geográfico inventado.** Cada límite o lugar necesita fuente, y su atribución va en `mapa__credito` y en el README. OpenStreetMap exige citar la licencia ODbL.
- Los marcadores son una interpretación por altitud: blanco por encima de 4.000 m, intermedio de 1.200 a 4.000 m y rojo por debajo de 1.200 m. Si mueves uno, comprueba que sigue en su franja.
- Si cambias los límites de una zona, actualiza también el SVG de respaldo.

## Comprobar
Ábrelo con un servidor (`python -m http.server 5500`): con doble clic el navegador bloquea el 3D. Revisa a 375 y 1440 px que las etiquetas no se pisan y que el resguardo se distingue.
