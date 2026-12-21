# Mundo U’wa — PEC 6 · Proyecto con IA

Landing editorial e inmersiva para el libro *Mundo U’wa*, un relato gráfico que parte de la mitología del pueblo U’wa (tunebo) de la Sierra Nevada del Cocuy. Es la versión **hecha con IA** del proyecto (el proyecto final es el manual) y una pieza de portafolio.

- **Web publicada:** https://julianrueda.github.io/mundo-uwa-ia/
- **Repositorio:** https://github.com/JulianRueda/mundo-uwa-ia
- **Diseño de referencia (PEC 3, Figma):** https://www.figma.com/design/britvO6RZilPforhmcZdlu/Pagina-Libro-Mundo-U-wa-Manual?node-id=11-2011
- Capturas del Figma usadas como objetivo visual: `docs/figma/`
- Archivos de trabajo con IA: [`PLAN.md`](PLAN.md) · [`TASK.md`](TASK.md) · [`AGENTS.md`](AGENTS.md) · [`SKILLS.md`](SKILLS.md) · [`GIT.md`](GIT.md)

## Cómo verlo

El mapa 3D necesita un servidor. Si abres `index.html` con doble clic, el navegador bloquea su script y en su lugar verás un mapa 2D con las zonas reales:

```powershell
python -m http.server 5500
```

y abre http://localhost:5500/. También está publicado en https://julianrueda.github.io/mundo-uwa-ia/

## Qué hay en la landing

Una sola página con anclas, en el orden del Figma (01–04):

| Ancla | Sección | Interacciones |
|---|---|---|
| `#inicio` | Hero: «Mundo *U’wa*» y el libro, que con el scroll va al centro, se abre y da paso a la historia (referencia: dwell.au) | Cargador «de la oscuridad a la luz» (primera visita), portada que se inclina con el puntero, botones magnéticos |
| `#historia` | Banda de título + el relato del origen del universo U’wa sobre el grabado en linóleo «Mundo U’wa sin fin», en una sola tira | **Una sola animación de scroll**: un velo de oscuridad se retira siguiendo la lectura («de la oscuridad a la luz») y los 7 textos se escriben con el scroll. **El texto actúa lo que cuenta**: cada mundo tiene su color (blanco, rojo, azul, amarillo) y su gesto («blanco arriba» cae, «rojo abajo» brota, «se rompiera» se desencaja, «cantos» ondula); **botón «Ocultar texto»** (y tecla **T** con el foco en la escena) para ver la ilustración limpia |
| `#universo` | Mapa 3D del territorio U’wa sobre relieve real, al estilo gokyo.lu, con los límites del **Resguardo Unido U’wa** y del PNN El Cocuy + Mitología + glosario | Curvas de nivel que se iluminan al entrar, halo de luz bajo el puntero, lectura de coordenadas y altitud; los tres mundos (blanco de arriba, intermedio, rojo de abajo) como marcadores que hacen volar la cámara y resaltan su franja de altitud; la lista «Mitología» abre el glosario en cada término |
| `#autor` | Epílogo: retrato y biografía del autor, cuaderno de proceso (5 fotos de bocetos), compra | Zoom suave en las fotos; ficha real del libro (tapa dura, ISBN 978-958-782-214-4), precio publicado en pesos y enlaces a Universilibros y al catálogo de Ediciones USTA |

Comunes: cabecera flotante que cambia de color sobre las escenas negras, scrollspy en la navegación, menú móvil a pantalla completa, «hilo» de progreso de lectura, cursor personalizado (solo ratón) y `prefers-reduced-motion` respetado en todo.

## Cómo cambiar o añadir ilustraciones

La tira del relato está en `assets/img/relato/` (3 tramos de 728 px de ancho, la mayor resolución que da Figma). Si tienes el grabado original en más resolución, expórtalo y sustituye esos tres archivos manteniendo los nombres: se verá más nítido en pantallas grandes.

- Las cajas del relato se colocan sobre la tira con los modificadores `relato__fragmento--afuera`, `--arriba`, `--abajo`, `--mezcla`, `--equilibrio`, `--ancestros` y `--cantos` en `css/historia.css` (custom properties `--arriba`, `--izquierda` y `--ancho`, en % de la tira).
- **Color y gesto de una palabra**: en `index.html`, `<span class="matiz matiz--rojo matiz--sube">rojo abajo</span>`. Colores: `blanco`, `rojo`, `azul`, `amarillo`, `oscuro`, `mezcla`, `intermedio`. Gestos: `baja`, `sube`, `seca`, `fluye`, `junta`, `piensa`, `apaga`, `desvanece`, `balancea`, `quiebra`, `canta`. Los tonos y la intensidad están en `css/tokens.css` (`--matiz-*` y `--gesto-*`). El color de Rurcocá, Sira y los ancestros es una decisión estética, no un significado cultural.
- **Fluidez**: `--suavizado-scroll` (más = más suave y perezosa) y `--recorrido-*` (cuántas letras se mueven a la vez) en `css/tokens.css`.
- Si cambias un CSS o un JS, sube el `?v=` de su enlace en `index.html`; si no, el navegador puede seguir usando la copia antigua.
- El velo de luz es solo CSS (una sombra pegada a media pantalla); su color y su suavizado están en `css/tokens.css` (`--color-velo-relato`, `--velo-suavizado`).
- El botón «Ocultar texto» (o la tecla T con el foco en la escena) quita las cajas para ver la ilustración limpia.

## Cómo cambiar el aspecto

Todo el diseño sale de [`css/tokens.css`](css/tokens.css): colores (también los del mapa 3D, `--mapa-*`), tipografías, escala de tipo, espacios, radios, sombras, easings, duraciones y z-index. Cada token está comentado con lo que cambia en la web.

## Estructura

```
index.html                 Landing única (HTML semántico, BEM, comentado)
css/tokens.css             Tokens de diseño
css/base.css               Reset, tipografía base, foco, utilidades
css/layout.css             Cabecera, menú, pie, botones, hilo, cursor, cargador, revelados
css/inicio.css             Hero
css/historia.css           Escenas negras y capítulos
css/universo.css           Mapa, cronología, glosario
css/autor.css              Autor, cuaderno de proceso, compra
js/texto.js                Textos y revelados ligados al scroll, con vuelta atrás al subir
js/grosor.js               Las letras de los títulos engordan al acercar el ratón (fuente variable)
js/libro.js                Hero: el libro se abre y se cierra con el scroll
js/comun.js                Comportamiento común (IIFE, 'use strict')
js/mapa.js                 Mapa 3D del Cocuy (módulo ES + Three.js, con respaldo 2D)
assets/img/                Portada (WebP/JPG 640 y 1000 px) e imagen Open Graph
assets/terreno/            Modelo de elevación del Cocuy (PNG Terrarium)
assets/favicon.svg
docs/figma/                Capturas del diseño de referencia
.github/agents/            Definición de los 5 agentes (Emma, Timmy, Pedro, Maria, Kevin)
.claude/skills/            Skills con los ajustes del proyecto (estilo, textos, mapa, publicación)
```

---

## Proceso de trabajo con IA

### Herramientas
- **Claude Code** (app de escritorio, modelos Claude Opus 5.5 y, en la última parte, Opus 5.6) como orquestador.
- **Cinco agentes propios** en `.github/agents/`, ejecutados como subagentes: Emma (análisis y coordinación), Timmy (HTML), Pedro (CSS), Maria (JS) y Kevin (revisión con la rúbrica). Detalle en [`AGENTS.md`](AGENTS.md).
- **Skills**: `/awwwards` (dirección creativa) y `figma-design-to-code`. **Conector de Figma** para leer el diseño. **Navegador integrado** para estudiar gokyo.lu y probar la web. Detalle en [`SKILLS.md`](SKILLS.md).

### Prompts principales
**Conversación completa con Claude Code:** [ver todo el proceso, con cada petición y su resultado](https://claude.ai/code/cshk_01NBW2fqjXUVQCW7mhw2BDSK6W761Lu6hoKk73WFCBQgp2). Lo que sigue es un resumen.

1. Petición inicial (resumen): *«/awwwards — con estos agentes constrúyeme el sitio de Mundo U’wa que tengo en este Figma. Quiero que todas las secciones de fondo negro permitan ocultar el texto para ver más limpias las ilustraciones que luego añadiré con código a mano. Sigue estas instrucciones de la entrega [enunciado de la PEC 6]. Para la sección del mapa haz la Sierra Nevada del Cocuy como en gokyo.lu, y busco algo así para funcionalidades, interacciones y microinteracciones del resto de la página [theboat, izanami, ivress, noomo, unseen].»*
2. *«También génerame `tokens.css` para cambiar lo que necesite; entrégame todo bien comentado.»*
3. *«No quiero que sean cuatro páginas, quiero que sea una sola landing que funcione con anclas.»*
4. Encargos de Emma a cada agente: cada uno recibe su archivo de instrucciones, el análisis y el contrato de `PLAN.md` y un alcance concreto (ver la secuencia en `AGENTS.md`).

### Partes generadas con IA
- Análisis del Figma, dirección de arte y contrato técnico (`PLAN.md`).
- Todo el HTML, CSS y JS, y sus comentarios.
- Preparación de imágenes: portada redimensionada, imagen Open Graph y modelo de elevación del Cocuy a partir de datos abiertos.
- **Textos**: el relato, la biografía y los nombres de la Mitología son los del Figma (textos del alumno). El **glosario** solo define lo que nombra el relato, con sus mismas palabras, y cita la fuente: Ann Osborn, *Las Cuatro Estaciones* (Banco de la República, 1995). Queda marcada como `TEXTO DE EJEMPLO` la introducción del mapa. Los datos de compra (precio COP $45.000 / $40.500 con descuento, tapa dura) se tomaron de la ficha pública de Universilibros el 21/12/2026; pueden cambiar.
- La colocación de los tres mundos sobre el relieve del Cocuy (blanco en la cima, intermedio en la ladera, rojo en el piedemonte) es una **interpretación por altitud**, no una ubicación geográfica del mito.
- Revisión con la rúbrica (Kevin) y sus correcciones.

### Cambios realizados manualmente
> ✍️ **Completa esta sección tú**: la rúbrica pide que quede claro qué revisaste, corregiste o decidiste. Por ejemplo: textos de ejemplo sustituidos, coordenadas de Kerá y Río Cobaría confirmadas, ilustraciones añadidas a mano en las escenas negras, foto del autor, bocetos del cuaderno, ajustes de diseño.

Decisiones del alumno durante el proceso:
- Pasar de cuatro páginas a **una landing con anclas**.
- Pedir `tokens.css` como fuente única del diseño y el código comentado.
- Exigir que todas las secciones negras puedan ocultar el texto.

### Comparación con el proyecto manual
> ✍️ **Completa con tu experiencia**: estas respuestas tienen que ser tuyas. Notas del proceso con IA para apoyarte:

- **Qué fue más rápido con IA**: pasar del Figma a una maqueta completa (medidas, colores y textos leídos del archivo), escribir CSS con las reglas de la rúbrica ya aplicadas y montar un mapa 3D con datos reales de elevación, algo poco viable a mano en el plazo.
- **Qué costó controlar**: que varios agentes trabajaran a la vez sin romperse entre sí (hizo falta un contrato de clases y estados en `PLAN.md`); el cambio de 4 páginas a una landing a mitad del trabajo; que la IA no inventara datos culturales o geográficos (se marcaron como ejemplo o estimados).
- **Qué se corrigió**: la revisión de Kevin con la rúbrica encontró fallos reales (Lighthouse móvil 66 por el WebGL al cargar, foco que se escapaba del menú móvil, `title` repetidos, `meta charset` tardío, navegación partida entre 768 y 880 px, marcadores del mapa cortados o inalcanzables en móvil). Tras las correcciones: **Lighthouse móvil 92 / 100 / 100 / 100 y escritorio 97 / 100 / 100 / 100** (medido el 21/12/2026 sobre la web publicada, con el libro del hero, el mapa y las animaciones; en móvil, mediana de cinco medidas), 97 % de medidas relativas y 100 % de selectores con especificidad < 100. Detalle en `PLAN.md` y `TASK.md`. Además, interacciones entre CSS y JS detectadas en las pruebas (p. ej. el canvas del mapa que hacía crecer su contenedor sin fin, o la secuencia del cargador).
- **Qué resultado es más fiel al Figma de la PEC 3**: …
- **Qué aprendiste**: …

---

## Créditos y datos
- Relieve: *Terrain Tiles* de AWS Open Data (Mapzen), con fuentes SRTM y otras (NASA/USGS).
- Límites del Resguardo Unido U’wa (relación 14487435) y del PNN El Cocuy (relación 912564): © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright), licencia ODbL. Son datos colaborativos, no la delimitación oficial.
- Contorno de Colombia: [Natural Earth](https://www.naturalearthdata.com) 1:50m (dominio público).
- [Three.js](https://threejs.org) 0.170 (licencia MIT), servido desde jsDelivr.
- Tipografías Newsreader y Nunito Sans (Google Fonts, SIL Open Font License).
- Portada e ilustraciones: © del autor.
