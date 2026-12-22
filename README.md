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
- **Figma Make**: diseño original de la web, antes de empezar a programar ([ver el proyecto y su conversación](https://www.figma.com/make/Y49b56PvH8nYA42uDD2TnI/Mundo-U%E2%80%99wa-Storytelling-Website)).
- **Cinco agentes propios** en `.github/agents/`, ejecutados como subagentes: Emma (análisis y coordinación), Timmy (HTML), Pedro (CSS), Maria (JS) y Kevin (revisión con la rúbrica). Detalle en [`AGENTS.md`](AGENTS.md).
- **Skills**: `/awwwards` (dirección creativa) y `figma-design-to-code`. **Conector de Figma** para leer el diseño. **Navegador integrado** para estudiar gokyo.lu y probar la web. Detalle en [`SKILLS.md`](SKILLS.md).

### Prompts principales
**Conversación completa con Claude Code:** [ver todo el proceso, con cada petición y su resultado](https://claude.ai/code/cshk_01NBW2fqjXUVQCW7mhw2BDSK6W761Lu6hoKk73WFCBQgp2). Lo que sigue es un resumen.

**Diseño original en Figma Make:** [ver el proyecto y su conversación](https://www.figma.com/make/Y49b56PvH8nYA42uDD2TnI/Mundo-U%E2%80%99wa-Storytelling-Website).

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

### Mi aportación y cambios sobre lo que propuso la IA

El código lo escribió la IA: no edité los archivos a mano. Mi trabajo fue el diseño, el contenido, las decisiones de interacción y de *look and feel*, y revisar y corregir cada resultado hasta que se pareció a lo que buscaba.

**Lo que puse yo**
- El diseño original de la web, que desarrollé también con ayuda de IA en [Figma Make](https://www.figma.com/make/Y49b56PvH8nYA42uDD2TnI/Mundo-U%E2%80%99wa-Storytelling-Website).
- El contenido del libro: el relato, la portada, el grabado en linóleo, los bocetos y la biografía.
- Los cinco agentes (Emma, Timmy, Pedro, Maria y Kevin) y sus reglas.
- Las referencias visuales de cada parte: gokyo.lu para el mapa, The Boat para los textos, dwell.au para el hero y eduardofierro.pro para las letras.

**Lo que corregí o decidí**

| La IA propuso | Lo que pedí | Resultado |
|---|---|---|
| Cuatro páginas | Una sola landing con anclas | Todo el recorrido en una página |
| La frase inicial encima de una ilustración | Que fuera justo debajo de la cabecera | Banda de título propia |
| Capítulos con textos de ejemplo | El relato real y un glosario sin nada inventado | Texto del libro y definiciones con su fuente |
| Textos en cajas pequeñas | Volver a los títulos grandes | Relato en Newsreader a gran tamaño |
| Precios inventados en euros | Precios reales o un enlace de compra | Ficha y tienda reales |
| Un mapa donde el resguardo no se veía | Que se distinguiera, y un mapa de Colombia de referencia | Zona destacada y localización en el país |
| Animaciones que saltaban una sola vez | Que siguieran el scroll y se pudieran devolver | Todo avanza y retrocede con el scroll |
| Hojas en blanco en el libro del hero | Todas las páginas ilustradas y en orden | El grabado completo en cuatro páginas |

El historial con todas las peticiones está en [`PLAN.md`](PLAN.md).

### Comparación con el proyecto manual

Lo comparo con [Lore TØP](https://github.com/JulianRueda/pec-4), mi proyecto manual. Son webs con temas distintos, así que comparo la forma de trabajar y no el resultado visual. En aquel también usé IA, pero solo en el hero 3D con minijuego; el resto lo hice yo.

| | Lore TØP (manual) | Mundo U’wa (IA) |
|---|---|---|
| Tiempo | Cerca de un mes: 32 commits, del 22 de noviembre al 21 de diciembre | Un día, el 21 de diciembre, con el diseño ya hecho |
| Tamaño | Varias páginas enlazadas | Una landing con muchas animaciones |
| Quién escribe el código | Yo, salvo el hero | La IA |
| Mi papel | Diseñar, maquetar y programar | Diseñar, dar referencias, decidir y revisar |

- **Qué fue más rápido con IA**: pasar del Figma a una web completa y añadir piezas que a mano me habrían llevado mucho más, como el mapa 3D con relieve real o el libro que se abre con el scroll.
- **Qué costó controlar**: que el resultado se pareciera a lo que tenía en la cabeza. Con peticiones generales la IA rellenaba los huecos por su cuenta, con textos, precios o composiciones que no quería. También hubo que coordinar a varios agentes para que no se pisaran.
- **Qué se corrigió**: la revisión de Kevin con la rúbrica encontró fallos reales (Lighthouse móvil 66 por el WebGL al cargar, foco que se escapaba del menú móvil, `title` repetidos, `meta charset` tardío, navegación partida entre 768 y 880 px, marcadores del mapa cortados o inalcanzables en móvil). Tras las correcciones: **Lighthouse móvil 92 / 100 / 100 / 100 y escritorio 97 / 100 / 100 / 100** (medido el 21/12/2026 sobre la web publicada, con el libro del hero, el mapa y las animaciones; en móvil, mediana de cinco medidas), 97 % de medidas relativas y 100 % de selectores con especificidad < 100. Detalle en `PLAN.md` y `TASK.md`. Además, interacciones entre CSS y JS detectadas en las pruebas (p. ej. el canvas del mapa que hacía crecer su contenedor sin fin, o la secuencia del cargador).
- **Qué resultado es más fiel al Figma**: depende de la parte. La IA respetó bien la base (medidas, colores, tipografías y composición), pero la web se fue alejando del diseño al añadir el mapa 3D, el grabado animado y el libro del hero. Fueron cambios que pedí yo.
- **Qué aprendí**:
  - **El contexto lo es todo.** Cuanto más contexto di, acompañado de referencias visuales, más fácil fue llegar al resultado que esperaba.
  - **Hay que saber pedir.** Ayudó mucho decir en qué sección concreta quería cada cosa, como en el mapa, en lugar de pedir mejoras generales.
  - **Hay que revisar siempre.** La IA dio por buenos resultados que fallaban al probarlos, como el resguardo que no se veía en el mapa.

---

## Créditos y datos
- Relieve: *Terrain Tiles* de AWS Open Data (Mapzen), con fuentes SRTM y otras (NASA/USGS).
- Límites del Resguardo Unido U’wa (relación 14487435) y del PNN El Cocuy (relación 912564): © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright), licencia ODbL. Son datos colaborativos, no la delimitación oficial.
- Contorno de Colombia: [Natural Earth](https://www.naturalearthdata.com) 1:50m (dominio público).
- [Three.js](https://threejs.org) 0.170 (licencia MIT), servido desde jsDelivr.
- Tipografías Newsreader y Nunito Sans (Google Fonts, SIL Open Font License).
- Portada e ilustraciones: © del autor.
