# Plan de trabajo — Mundo U'wa (PEC 6 · Proyecto con IA)

> Raíz del proyecto: `pec-5/` (las instrucciones de los agentes dicen «raíz de `dia38`»; en este proyecto es `pec-5`).
> Diseño de referencia (PEC 3): https://www.figma.com/design/britvO6RZilPforhmcZdlu/Pagina-Libro-Mundo-U-wa-Manual?node-id=11-2011
> Capturas exportadas del Figma: `docs/figma/hero.png`, `docs/figma/historia.png`, `docs/figma/universo-mapa.png`, `docs/figma/epilogo-autor.png`.

## Historial del proyecto

Registro completo, en orden: qué pidió el alumno, qué se hizo y qué se decidió. El detalle de cada etapa está más abajo, en la sección que se indica; las tareas por agente, en `TASK.md`; los cambios desde la publicación, en los commits.

| N.º | Petición o hito | Qué se hizo | Quién | Decisiones y correcciones |
|---|---|---|---|---|
| 0 | **Preparación** (17/12/2026) | Definición de los cinco agentes en `.github/agents/` y copia en `.opencode/agents/` | Alumno | Un especialista por tarea: análisis, HTML, CSS, JS y revisión |
| 1 | **Construir el sitio desde el Figma** con los agentes; ocultar texto en las secciones negras; mapa del Cocuy como gokyo.lu; microinteracciones | Lectura del Figma, dirección de arte y contrato técnico; recursos optimizados; relieve real | Emma | Clases BEM y ganchos fijados antes de programar, para trabajar en paralelo |
| 2 | **`tokens.css` y todo comentado** | Los valores de diseño pasan a un único archivo | Pedro | Ningún color fuera de `tokens.css` |
| 3 | **Una sola landing con anclas**, no cuatro páginas | Se redirige a Timmy a mitad del trabajo y se cambia el contrato | Emma, Timmy | Riesgo anotado: un enunciado de la PEC pide «al menos 4 páginas» |
| 4 | Primera versión completa | `index.html`, siete hojas de estilo, interacciones y mapa 3D con respaldo 2D | Timmy, Pedro, Maria | Corregido: el lienzo del mapa hacía crecer su contenedor sin fin |
| 5 | **Revisión con la rúbrica** | Fallos por agente, correcciones y segunda pasada | Kevin | Lighthouse móvil 66 → 95 y escritorio 96 → 97; foco del menú, títulos repetidos, navegación partida |
| 6 | **La frase inicial, justo bajo la cabecera** y no sobre una escena | Banda de título propia | Timmy, Pedro | Se elimina la escena de apertura |
| 7 | **La historia real, el glosario y las imágenes** del Figma v2, como una sola animación de scroll | Grabado «Mundo U'wa sin fin» en una tira, relato en 7 textos, Mitología, glosario, retrato y cuaderno | Emma, Timmy, Pedro, Maria | Texto copiado sin cambios; el glosario solo define lo que nombra el relato y cita a Ann Osborn (1995) |
| 8 | **Textos con el estilo de títulos grandes** | Vuelven a Newsreader grande; en móvil, uno por pantalla | Pedro | Fondo oscuro translúcido para poder leer sobre el grabado |
| 9 | **Precios reales** o enlace a la tienda | Ficha y precio publicados en Universilibros y enlaces de compra | Timmy, Pedro | Se elimina el formulario simulado, con precios inventados, y `js/compra.js` |
| 10 | **Zonas del territorio U'wa** y textos mucho más animados, como The Boat | Límites reales de OpenStreetMap, relieve ampliado, `js/texto.js` | Emma, Timmy, Maria, Pedro | Sin inventar límites: se cita la fuente y se avisa de que no es la delimitación oficial |
| 11 | **Color y animación según la historia**; «el resguardo no se ve» | Cada palabra toma el color y el gesto de su mundo; resguardo reforzado y rotulado | Todos | No se veía por tres causas: archivo abierto sin servidor, copias en caché y relleno casi invisible |
| 12 | **Transiciones más fluidas**, ligadas al scroll y **con vuelta atrás** | Motor de texto rehecho: solo se mueven las letras que entran | Emma | Con la CPU cuatro veces más lenta, el fotograma típico pasa de 174 a 27 ms |
| 13 | **Mapa de Colombia** como referencia, en escritorio | Contorno de Natural Earth con el resguardo a escala y Bogotá | Emma | Contorno terrestre: el de OpenStreetMap incluye aguas territoriales |
| 14 | **Publicar en GitHub y Pages** | Repositorio, `.gitignore`, `.gitattributes`, skills del proyecto y web pública | Emma | Lighthouse sobre la web publicada: móvil 95 / 100 / 100 / 100 y escritorio 98 / 100 / 100 / 100 (rendimiento, accesibilidad, buenas prácticas, SEO) |
| 15 | **Hero como dwell.au con el libro animado**, sin cambiar mucho el diseño | El hero se queda fijo en escritorio: el título se aparta, el libro se abre por el lomo y se entra en su página negra. Al subir se cierra. `js/libro.js` | Emma | En reposo, la composición es la misma del Figma. Las páginas interiores son recortes del grabado del relato, no páginas escaneadas. En móvil no se fija la pantalla |
| 16 | **Ilustraciones en orden** y sin páginas en blanco | El grabado completo del relato, en orden, repartido en 4 páginas | Emma | Se quitan las hojas en blanco y los recortes sueltos |
| 17 | **Publicar el hero nuevo** | Subida a Pages y medición con Lighthouse | Emma | Al publicar, móvil bajó de 95 a 79: las páginas del libro competían con la portada. Ahora se piden después: móvil 95 (mediana de 5: 88, 95, 95, 96, 94) y escritorio 99; el resto, 100 |
| 18 | **Letras que engordan con el ratón** (referencia: eduardofierro.pro), solo si no cambia la tipografía | Se usa el eje de grosor de Newsreader, que ya era variable. `js/grosor.js` | Emma | El ensanche se compensa: las líneas no se mueven (el título del hero sí se ensancha). Solo con ratón. Publicado: Lighthouse móvil 92 (mediana de 5: 92, 91, 92, 96, 95) y escritorio 97; el resto, 100. La cursiva variable pesa 82 KB más |

Todo, salvo la preparación, se hizo el 21/12/2026.

**Pendiente**
- Alumno: completar en el README «Cambios realizados manualmente» y «Comparación con el proyecto manual».
- Confirmar con el profesorado la landing única.
- Exportar el grabado a más resolución (Figma solo entrega 728 px de ancho).

> Las secciones siguientes se conservan como se escribieron en cada momento. Si dos se contradicen, vale la más reciente.

---

## Emma — Análisis del diseño y coordinación

### Alcance pedido por el usuario
1. Construir el sitio «Mundo U'wa» a partir del Figma con los agentes Emma → Timmy (HTML) → Pedro (CSS) + Maria (JS) → Kevin (revisión con rúbrica).
2. **Todas las secciones de fondo negro deben permitir ocultar el texto** para ver limpias las ilustraciones, que el usuario añadirá después a mano con código.
3. Sección del mapa: **la Sierra Nevada del Cocuy** al estilo de https://gokyo.lu (relieve oscuro con curvas de nivel que se iluminan).
4. Interacciones y microinteracciones inspiradas en: sbs.com.au/theboat (narrativa con CSS), izanami-official.com (una misma animación conecta el sitio), brand.ivress.co.jp, storytelling.noomoagency.com, 2025.unseen.co.
5. `css/tokens.css` con todos los tokens de diseño para poder cambiar el aspecto desde un solo archivo.
6. **Todo el código bien comentado** (HTML, CSS y JS), en español.
7. Requisitos PEC 6: ≥ 4 páginas navegables, header y footer, responsive, ≥ 1 interacción JS, README + `PLAN.md`, `AGENTS.md`, `SKILLS.md`, `GIT.md`, referencia al Figma.

### Lo observado en el Figma (datos medidos, lienzo de 1233 px)
- **Paleta**: crema de fondo `#fcead7` (lienzo `#fceedc`), tinta `#1d1d1b`, gris texto `#575754`, blanco roto `#f7f7f5`, gris retrato `#d5d5d1`. Texto atenuado con alfas sobre tinta (`#1d1d1b` al 45–60 %) y sobre oscuro (`#f7f7f5` al 35–65 %).
- **Portada del libro** (`assets/img/portada-*.webp|jpg`): negro, rojo teja y crema. El rojo de la portada se usa como **único acento** (estimado `#9b2f22`).
- **Tipografía**: *Newsreader* (titulares, regular e itálica, semibold en la marca) + *Nunito Sans* (texto y etiquetas). Etiquetas en mayúsculas con tracking amplio (0.2–0.3 em).
  - Hero «Mundo / *U'wa*»: 148 px, interlineado 106 px, tracking −0.07 em; la segunda línea en itálica y desplazada ~44 px a la derecha.
  - H2 capítulos: 72 px / 70.5 px. H2 Universo: 72 px (2.ª línea itálica). H2 autor: 48 px. «Cuaderno de proceso»: 60 px.
  - Cuerpo: 16 px / 32 px (oscuro), 14 px / 28 px (claro). Lead del hero: Newsreader 24 px / 33 px.
  - Etiquetas: 9–11 px en el Figma → **se suben a mínimo 11 px (0.6875rem) por legibilidad** (estimación/decisión de accesibilidad).
- **Cabecera**: flotante, centrada, máx. 1152 px, `backdrop-filter: blur(12px)`, radio 8 px, padding 12/20. Marca «Mundo U'wa» (Newsreader semibold 16 px) · nav de 4 enlaces (Nunito semibold 11 px, mayúsculas, tracking 0.18 em, gap 28 px) · píldora «Comprar» tinta con texto crema.
- **Hero** (885 px de alto): rejilla 604/484 px con gap 64. Columna izquierda: antetítulo «Novela · Territorio · Memoria», H1, bloque con borde izquierdo (lead + nota). Columna derecha: portada inclinada −2.9° sobre un marco sólido (−3°) y otro discontinuo (+3°). Abajo centrado: «Comenzar el viaje» + línea vertical de 48 px. Hay una línea vertical de 1 px en el centro de todo el lienzo (nodo 11:2240) → **será el «hilo» que conecta el sitio**.
- **Historia (scroll-telling, fondo tinta)**: banda con la frase «En el principio todo el universo / *de los U'wa era oscuridad*» (64 px, centrada, sobre caja `#181c20` al 50 %). Después un círculo de 672 px (borde blanco al 15 %) con la etiqueta «Ilustración ambiental · Parallax» = **hueco para la ilustración**. Los capítulos son artículos de 881 px de alto (≈ 100vh) con una tarjeta de 552 px que alterna izquierda/derecha: meta (Capítulo 0X · nombre), H2, párrafo; borde superior blanco al 30 %.
- **El Universo (fondo crema)**: cabecera de sección en rejilla 1/3–2/3 con borde inferior; debajo, rejilla 856 + 272 px: mapa (placeholder con 3 marcadores «Ritakuwa», «Kerá», «Río Cobaría» y ficha «Ubicación seleccionada · Ritakuwa · Montaña del origen») + barra lateral «Cronología» (01 El origen, 02 La llegada, 03 El pacto, 04 El retorno) y botón «Abrir glosario +».
- **Epílogo / autor**: tarjeta 50/50 con retrato (placeholder gris `#d5d5d1`) y texto «Sobre el autor · La mirada detrás del mundo.» + enlace «Conocer el proceso ↗». «Cuaderno de proceso» con rejilla bento 2×2 + 4 piezas («Concepto 01…05»).
- **Footer**: tinta, 108 px, «Mundo U'wa» (Newsreader 20 px) a la izquierda y «Una experiencia editorial inmersiva · 2025» a la derecha.
- Etiquetas tipo «01 · HERO / INICIO» y «PLACEHOLDER · …» son **anotaciones del Figma**, no contenido: no se publican (salvo el hueco de ilustración, que se conserva como guía visual).

### Lo que NO está en el diseño (estimaciones o contenido de ejemplo)
- El Figma es una sola página larga; se divide en **4 páginas** usando la propia navegación del diseño: El Inicio, El Universo, La Historia, Autor y Compra.
- Textos de los capítulos 04–06, descripciones de Kerá y Río Cobaría, glosario y sección de compra: **texto de ejemplo** marcado con comentario `<!-- TEXTO DE EJEMPLO: revisar -->` para que el autor lo sustituya. No se inventan datos etnográficos: solo se afirma lo verificable (los U'wa, también llamados tunebo, habitan la Sierra Nevada del Cocuy; el Ritacuba Blanco ronda los 5.330 m).
- Coordenadas de **Kerá** y **Río Cobaría** en el mapa: **estimadas** y marcadas para confirmar. La de **Ritakuwa** es la cima real del modelo de elevación (6.4947 N, −72.2981 O, 5.330 m = Ritacuba Blanco).
- Responsive: el Figma solo tiene escritorio. Se adapta móvil-primero (ver más abajo).

### Dirección de arte (skill /awwwards)
- **Emoción**: recogimiento y asombro; pasar «de la oscuridad a la luz», como el mito de origen que abre la historia.
- **Arquetipo**: *Warm Editorial* (crema + tinta) que se abre a *Dark Immersive* en las escenas negras.
- **Concepto de movimiento — «el hilo»**: una línea vertical de 1 px (la del Figma) recorre todo el sitio. Es la barra de progreso de lectura, nace del «Comenzar el viaje» del hero, cruza las transiciones entre páginas (View Transitions) y se convierte en la luz que sube por las curvas de nivel del Cocuy. Referencia: izanami (una animación conecta todo).
- Easing por defecto `cubic-bezier(0.16, 1, 0.3, 1)`; dramático `cubic-bezier(0.76, 0, 0.24, 1)`. Duraciones 150/250/400/600/900 ms. Revelados `translateY(1.875rem)` máx., una vez.
- `prefers-reduced-motion: reduce` = experiencia completa sin desplazamientos (solo fundidos cortos o nada).

---

## CONTRATO TÉCNICO (vinculante para Timmy, Pedro y Maria)

> **CAMBIO DEL USUARIO (21/12/2026): una sola landing `index.html` con anclas**, no 4 páginas.
> Orden (el del Figma, numerado 01–04): `#inicio` (hero, único `h1`) → `#historia` (escena de apertura + escenas I y II, 6 capítulos) → `#universo` (mapa + cronología + glosario) → `#autor` (perfil + `#cuaderno` + `#compra`) → pie.
> Nav: El Inicio · La Historia · El Universo · Autor y Compra (reordenada respecto al Figma para que coincida con el recorrido) + «Comprar» → `#compra`.
> Scrollspy en JS: `aria-current="true"` en el enlace de la sección visible. Se elimina el bloque «puertas». index.html enlaza todas las hojas y los tres scripts.
> Riesgo de entrega: el enunciado de la PEC 6 pide «al menos 4 páginas»; la versión creativa habla de «pantallas o escenas». Las 4 secciones cumplen como escenas, pero conviene confirmarlo con el profesorado.

### Estructura de archivos
```
index.html            Landing única: hero, historia (scroll-telling), universo (mapa 3D), autor y compra
css/tokens.css        Tokens: colores, tipografía, espacios, radios, sombras, easing, duraciones, z-index
css/base.css          Reset, tipografía base, enlaces, foco visible, utilidades (.visualmente-oculto), reduced-motion
css/layout.css        Componentes comunes: cabecera, menú móvil, pie, botones, etiquetas, hilo, cursor, cargador, revelados, transiciones de página
css/inicio.css        Estilos de index.html
css/historia.css      Estilos de las escenas oscuras y capítulos (también los usa index.html para su escena oscura)
css/universo.css      Mapa, cronología y glosario
css/autor.css         Autor, cuaderno de proceso y compra
js/comun.js           Script clásico (IIFE, 'use strict', defer) en TODAS las páginas
js/mapa.js            Módulo ES (type="module") solo en universo.html; importa Three.js por import() dinámico
js/compra.js          Script clásico (IIFE, defer) solo en autor.html
assets/img/           portada-640/1000.webp|jpg, og-mundo-uwa.jpg
assets/terreno/cocuy-terrarium.png   Modelo de elevación real (ver «Mapa»)
assets/favicon.svg    Favicon SVG (lo crea Timmy: una «U» o montaña simple en tinta)
```
Orden de hojas en cada HTML: `tokens.css`, `base.css`, `layout.css`, y la(s) de la página (`index.html` carga también `historia.css` para su escena oscura).

### Reglas de la rúbrica que todos deben respetar (Kevin las revisará)
- HTML semántico, `lang="es"`, **un solo `h1` por página**, jerarquía de encabezados sin saltos, navegación principal dentro de `<header>`.
- `<meta name="description">`, Open Graph (`og:title`, `og:description`, `og:image` = `assets/img/og-mundo-uwa.jpg`, `og:type`, `og:locale` es_ES), favicon SVG.
- **Todos los enlaces**: `href` no vacío y `title` (que no repita literalmente el texto visible). Externos: `target="_blank" rel="noreferrer"`. Nunca `<a>` dentro de `<button>` ni al revés.
- Imágenes: `<picture>` con `<source type="image/webp" media=... srcset=...>`, `alt` descriptivo, `width`/`height`; `loading="lazy"` fuera de la primera pantalla (la portada del hero NO es lazy: `fetchpriority="high"`). Iconos como **SVG en código** reutilizados con `<symbol>` + `<use href="#icono-...">` (sprite oculto al principio de `<body>`).
- **Prohibido**: `br` como espaciador, `hr` decorativo, **números en nombres de clases**, `z-index` > 100, `!important`, `onclick` u otros atributos de evento en HTML, `transition: all`, IDs en selectores CSS.
- CSS: **todos los colores vía custom properties** de `tokens.css`; selectores de una sola clase (especificidad < 100 en ≥ 90 %); **> 80 % de medidas en `rem`, `em`, `%`, `vh`, `vw`** (bordes incluidos: `0.0625rem`); `@media` en **px** (móvil primero: `min-width: 480px`, `768px`, `1024px`, `1440px`). Agrupar con shorthand cuando sea seguro. Sin selectores vacíos.
- JS: sin JS intrusivo; los efectos cambian **una clase en el contenedor** (no en muchos hijos). Botones (`<button type="button">`) para acciones JS, con `title`.
- `preconnect` a `fonts.googleapis.com`, `fonts.gstatic.com` (crossorigin) y, en universo.html, `cdn.jsdelivr.net`. Scripts con `defer` (o `type="module"`).
- **Comentarios**: cada archivo empieza con un bloque que explica su función; cada sección/bloque BEM lleva un comentario breve. El usuario quiere «todo bien comentado».

### Bloques BEM y ganchos para JS (nombres exactos)
| Bloque | Elementos / modificadores | Ganchos JS |
|---|---|---|
| `cabecera` (header fijo) | `__marca`, `__nav`, `__lista`, `__enlace`, `__comprar`, `__menu-boton`, `__menu-icono`; `--sobre-oscuro` (JS), `--menu-abierto` (JS) | `data-cabecera`, botón `data-menu-boton` con `aria-expanded` y `aria-controls="menu-principal"`; `<nav id="menu-principal">`. Página actual: `aria-current="page"` en su enlace |
| `boton` | `--pildora`, `--linea`, `--claro`; `__icono`, `__texto` | `data-magnetico` en botones/enlaces con efecto magnético |
| `etiqueta` | `--clara` (sobre oscuro) | — |
| `hero` (index) | `__contenido`, `__antetitulo`, `__titulo`, `__titulo-linea`, `__titulo-linea--cursiva`, `__entrada`, `__lead`, `__nota`, `__libro`, `__marco`, `__marco--discontinuo`, `__imagen`, `__inicio`, `__inicio-texto`, `__inicio-linea` | `data-inclinar` en `hero__libro` (tilt 3D con el puntero) |
| `escena` (TODA sección de fondo negro) | `--apertura` (banda con la frase), `__alternar` (botón ocultar texto), `__alternar-icono`, `__alternar-texto`, `__ilustracion` (capa de ilustraciones), `__capa`, `__hueco` (placeholder circular), `__hueco-texto`, `__contenido` (todo el texto ocultable), `__frase`, `__frase-cursiva`; `--texto-oculto` (JS) | `<section class="escena" data-escena data-tema="oscuro">`; botón `data-escena-alternar aria-pressed="false"`; capas `data-parallax="0.15"` (velocidad, negativo = sentido contrario) |
| `capitulo` (article dentro de una escena) | `--derecha`, `__tarjeta`, `__meta`, `__numero`, `__nombre`, `__titulo`, `__texto` | lleva `data-revelar` |
| `revelar` | `--visible` (JS) | atributo `data-revelar` en el contenedor; el CSS escalona sus hijos |
| `puertas` (index) | `__cabecera`, `__titulo`, `__lista`, `__item`; bloque hijo `puerta` con `__enlace`, `__indice`, `__titulo`, `__texto`, `__flecha` | `data-revelar` en la lista |
| `encabezado-seccion` | `__etiqueta`, `__titulo`, `__titulo-cursiva` | — |
| `mapa` (universo) | `__visor` (contenedor del canvas), `__lienzo` (canvas), `__respaldo` (formas del Figma si no hay WebGL), `__marcador`, `__marcador--activo`, `__punto`, `__nombre`, `__ficha`, `__ficha-etiqueta`, `__ficha-titulo`, `__ficha-texto`, `__coordenadas`, `__ayuda`, `__altitud` (leyenda); `--listo` (JS cuando WebGL arranca) | `data-mapa`; canvas `data-mapa-lienzo`; marcadores `<button data-mapa-marcador data-lat data-lon data-x data-y data-titulo data-descripcion aria-pressed>` (`data-x/y` = % para el respaldo 2D); ficha `data-mapa-ficha aria-live="polite"` con hijos `data-ficha-titulo` y `data-ficha-texto`; `data-mapa-coordenadas` |
| `cronologia` | `__titulo`, `__lista`, `__item`, `__boton`, `__numero`, `__nombre`, `__glosario` | botones `data-era="0.25|0.5|0.75|1"` con `aria-pressed`; botón glosario `data-dialogo-abrir="glosario"` |
| `glosario` (`<dialog id="glosario">`) | `__cabecera`, `__titulo`, `__cerrar`, `__lista`, `__termino`, `__definicion` | `data-dialogo-cerrar` en el botón de cerrar |
| `perfil` (autor) | `__retrato`, `__hueco`, `__pie`, `__cuerpo`, `__etiqueta`, `__titulo`, `__texto`, `__enlace` | — |
| `cuaderno` | `__cabecera`, `__titulo`, `__nota`, `__rejilla`, `__pieza`, `__pieza--principal`, `__etiqueta` | `data-revelar` en la rejilla |
| `compra` | `__cabecera`, `__formulario`, `__grupo` (fieldset), `__leyenda`, `__opciones`, `__opcion`, `__radio`, `__opcion-titulo`, `__opcion-precio`, `__campo`, `__etiqueta-campo`, `__cantidad`, `__resumen`, `__total`, `__enviar`, `__mensaje` | `<form data-compra action="autor.html" method="get">`; radios `name="edicion" data-precio`; `<input type="number" name="cantidad">`; total `data-compra-total`; mensaje `data-compra-mensaje role="status"` |
| `pie` (footer) | `__marca`, `__nav`, `__lista`, `__enlace`, `__texto` | — |
| `hilo` | — | `<div class="hilo" aria-hidden="true">` al final de `<body>` (barra de progreso vertical) |
| `cargador` (solo index) | `__frase`, `__linea`; `--saliendo` (JS) | `data-cargador`, `aria-hidden="true"` |
| `cursor` | `--sobre-enlace` | lo crea `comun.js` (no va en el HTML) |

### Comportamiento JS (Maria)
- **comun.js** (todas las páginas): menú móvil (Esc cierra, foco devuelto); cabecera `--sobre-oscuro` cuando una sección `[data-tema="oscuro"]` está bajo ella; `data-revelar` → `revelar--visible` con IntersectionObserver (una vez); parallax de `[data-parallax]` con `requestAnimationFrame` (sin parallax si reduce-motion); **ocultar texto**: el botón `[data-escena-alternar]` alterna `escena--texto-oculto` en su `.escena`, actualiza `aria-pressed` y el texto («Ocultar texto» / «Mostrar texto»); tecla **T** alterna la escena visible; cursor personalizado (solo `pointer: fine` y sin reduce-motion); botones magnéticos; tilt 3D de la portada; cargador «de la oscuridad a la luz» solo en la primera visita de la sesión (`sessionStorage`), saltable con clic o Esc; diálogos `[data-dialogo-abrir]` / `[data-dialogo-cerrar]` con `<dialog>.showModal()`.
- **mapa.js** (módulo): ver «Mapa».
- **compra.js**: calcula el total al cambiar edición/cantidad, valida y muestra un mensaje de reserva en `data-compra-mensaje` sin recargar (preventDefault). No se piden datos personales ni de pago.

### Mapa de la Sierra Nevada del Cocuy (estilo gokyo.lu)
- `assets/terreno/cocuy-terrarium.png` (384 × 456 px, PNG sin pérdida) recortado de los *Terrain Tiles* abiertos de AWS/Mapzen (z12). Codificación *Terrarium*: `altura_m = (R × 256 + G + B / 256) − 32768`. Rango 2.605–5.331 m.
- Límites (Web Mercator; a esta escala se puede interpolar linealmente): **N 6.57492, S 6.31530, O −72.42016, E −72.20009**. Ancho real ≈ 24,3 km, alto ≈ 28,7 km.
- Three.js (`https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js`) con `import()` dinámico dentro de `try`: si falla o no hay WebGL, queda el respaldo 2D (`mapa__respaldo` + marcadores colocados con `data-x/data-y`).
- Plano desplazado por la altura (1 unidad = 1 km, exageración vertical ≈ 1.5). `ShaderMaterial`: fondo tinta con sombreado suave, **curvas de nivel cada 100 m (finas) y 500 m (gruesas)** con antialias (`fwidth`), color crema; las curvas por debajo de `uRevelado` se encienden en tono cálido/rojo de la portada con brillo; nieve tenue por encima de ~4.900 m; halo de luz alrededor del cursor (raycast) como en gokyo.
- La luz sube (anima `uRevelado` de 0 al valor de la era) cuando el mapa entra en pantalla. Botones de **Cronología** = eras: 01 El origen (0.25, casi oscuridad) → 04 El retorno (1, todo iluminado).
- Marcadores HTML proyectados desde 3D cada fotograma. Clic: marcador activo (`aria-pressed`), ficha actualizada, cámara vuela hacia el punto. Lectura de coordenadas/altitud bajo el cursor en `data-mapa-coordenadas` («6°29′ N · 72°18′ O · 5.330 m»).
- Rendimiento: renderizar solo si el mapa está visible y la pestaña activa; `devicePixelRatio` máx. 2; reduce-motion = sin deriva de cámara y transiciones instantáneas.

### Responsive (estimado; el Figma solo trae escritorio)
- < 768 px: menú en panel a pantalla completa con enlaces centrados; hero en una columna (portada debajo); capítulos a ancho completo; mapa a ancho completo con altura `70vh` y cronología debajo; autor y cuaderno en una columna; compra apilada.
- ≥ 768 px: rejillas a dos columnas. ≥ 1024 px: medidas del Figma (contenedor máx. 72rem = 1152 px).
- Sin scroll horizontal en 320–1920 px.

### Secuencia y dependencias
1. Emma: análisis + contrato (este documento) + recursos (`assets/`). ✔
2. **Timmy**: los 4 HTML + `assets/favicon.svg`. Pedro y Maria dependen de él.
3. **Pedro** (CSS) y **Maria** (JS) en paralelo, sin tocar los archivos del otro. Si necesitan un cambio en el HTML, lo indican en su informe y Emma lo coordina.
4. **Kevin**: revisión con la rúbrica, informe de fallos → Emma reenvía las correcciones a Timmy/Pedro/Maria.
5. Emma: integración, verificación en navegador y documentación de entrega (README, AGENTS.md, SKILLS.md, GIT.md).

## Timmy

### Archivos creados
- `index.html` — landing única con anclas (cambio de alcance: ya no hay `universo.html`, `historia.html` ni `autor.html`; nunca se llegaron a crear).
- `assets/favicon.svg` — montaña en tinta con casquete de nieve sobre crema (colores escritos a mano: un favicon no lee custom properties).

### Estructura de `index.html`
`a.saltar` → sprite SVG oculto → `cargador` → `header.cabecera` → `main#contenido` [ `section.hero#inicio` (único h1) · `section.historia#historia` (escena de apertura h2 + Escena I y II con capítulos h3 + cierre → `#universo`) · `section.universo#universo` (encabezado h2, mapa, cronología h3) · `section.autor#autor` (perfil h2, cuaderno h2 `#cuaderno`, compra h2 `#compra`) · `dialog.glosario#glosario` ] → `footer.pie` → `div.hilo`.
- Hojas en el head: tokens, base, layout, inicio, historia, universo, autor. Scripts: `comun.js` (defer), `mapa.js` (module), `compra.js` (defer). Preconnect a fonts.googleapis, fonts.gstatic y cdn.jsdelivr.
- Nav sin `aria-current` fijo (lo pone el scrollspy de comun.js con `aria-current="true"`).
- Iconos del sprite: `#icono-mas`, `#icono-flecha-diagonal`, `#icono-flecha`, `#icono-ojo`, `#icono-ojo-tachado`, `#icono-menu`, `#icono-cerrar` (trazo `currentColor`, viewBox 24).
- Anclas de capítulos: `#el-llamado`, `#el-cruce`, `#la-memoria`, `#el-pacto`, `#la-espera`, `#el-retorno`.

### Clases añadidas fuera de la tabla del contrato (Pedro: necesitan estilo)
- `saltar` — enlace «Saltar al contenido» (oculto hasta recibir foco).
- `icono` — bloque genérico en todos los `<svg><use>` (tamaño 1em, `currentColor`); se combina con `boton__icono`, `cabecera__menu-icono`, `escena__alternar-icono`.
- `cabecera__menu-icono--abrir` / `--cerrar` — el CSS muestra uno u otro según `cabecera--menu-abierto`.
- `escena__alternar-icono--ocultar` (ojo tachado, visible por defecto) / `--mostrar` (ojo, visible con `escena--texto-oculto`). Así comun.js solo cambia la clase del contenedor.
- `historia__cabecera`, `historia__etiqueta`, `historia__frase`, `historia__frase-cursiva` — banda de título de #historia (justo bajo la cabecera; NO es escena: sin ilustración ni botón; `data-tema="oscuro"`). Sustituye a la antigua escena de apertura (`escena--apertura`, `escena__frase` y `escena__texto` ya no existen en el HTML). `escena__cierre` (contenedor del enlace al mapa).
- `historia`, `universo`, `universo__rejilla` (rejilla mapa 856 + cronología 272), `autor` — envoltorios de las secciones de la landing.
- `encabezado-seccion__texto` (instrucciones del mapa), `compra__titulo`, `compra__texto`.
- `revelar` — clase base junto a `data-revelar` (para que `revelar--visible` tenga su bloque). **Ojo**: si el CSS oculta `.revelar` antes de que actúe JS, condicionarlo a que JS esté activo.
- `visualmente-oculto` (utilidad de base.css) en el sprite y en textos para lector de pantalla.
- Bloques mezclados: `etiqueta` / `etiqueta etiqueta--clara` en antetítulo, metas de capítulo, huecos, notas y etiquetas del cuaderno; `boton boton--pildora` en «Comprar» y «Reservar ejemplar»; `boton boton--linea` en el glosario y `boton--linea boton--claro` en el cierre de la historia.

### Notas para Maria (JS)
- El cargador está siempre en el HTML: sin JS debería quedar oculto (CSS condicionado a JS o `hidden` por defecto).
- ~~La cronología tiene la era 04 por defecto; Ritakuwa activo~~ → ver «Versión 2» abajo.
- Formulario: `action="#compra" method="get"`; total inicial «38,00 €» en `<output data-compra-total>`; `data-compra-mensaje` vacío con `role="status"`.

### Versión 2 del Figma (nodo 30:3) — cambios en `index.html`
- `#historia` = banda `historia__cabecera` + tira `div.escena.relato` (sin capítulos ni `capitulo__*`, sin `escena__capa`/`escena__hueco`/`data-parallax`). Estructura: `escena__alternar` → `div.escena__ilustracion.relato__tira[role=img]` con 3 `picture.relato__tramo > img.relato__imagen` → `div.escena__contenido.relato__fragmentos` con 7 `div.relato__fragmento.relato__fragmento--{afuera|arriba|abajo|mezcla|equilibrio|ancestros|cantos}.revelar[data-revelar] > p.relato__texto` → `div.escena__cierre` (fuera del contenido, no se oculta).
- `#universo`: marcadores = los tres mundos (ninguno `--activo`, todos `aria-pressed="false"`); ficha por defecto «Colombia / Sierra Nevada del Cocuy / Montaña del origen». Barra «Mitología» (clases `cronologia__*`) con botones `data-dialogo-abrir="glosario" data-termino="rurcoca|sira|mundo-blanco|mundo-rojo|mundo-intermedio"`; ya no hay `data-era`.
- Glosario: `<dt id="termino-…" tabindex="-1">` (uwa, oscuridad, mundo-blanco, mundo-rojo, mundo-intermedio, rurcoca, sira, siete-ancestros, cantos, sierra-nevada-del-cocuy) + `p.glosario__fuente`.
- `#autor`: `figure.perfil__retrato > picture > img.perfil__imagen` (sin `perfil__hueco` ni `perfil__pie`); dos `p.perfil__texto` (biografía con `<cite>`); `li.cuaderno__pieza > picture > img.cuaderno__imagen` (sin `cuaderno__etiqueta`).
- Clases nuevas (Pedro): `relato`, `relato__tira`, `relato__tramo`, `relato__imagen`, `relato__fragmentos`, `relato__fragmento` + 7 modificadores, `relato__texto`, `perfil__imagen`, `cuaderno__imagen`, `glosario__fuente`.
- Ya no existen en el HTML: `capitulo*`, `escena__capa`, `escena__hueco`, `escena__hueco-texto`, `perfil__hueco`, `perfil__pie`, `cuaderno__etiqueta`, `data-era`, `data-parallax`.

## Pedro

### Archivos (todos en `css/`, enlazados en este orden por index.html)
- `tokens.css` — **única fuente de verdad** del aspecto, comentado token a token: paleta (+ tonos con alfa), roles (fondo, texto, texto-suave, borde, sobre-oscuro, foco…), `--mapa-*` en HEX para el shader, familias, escala fluida con `clamp()`, interlineados, tracking (em), espacios fijos y de sección (`--seccion-s/m/l`), anchos, radios, sombras, easings, duraciones, z-index (−1…100) y bloque de movimiento reducido (duraciones a 150 ms y desplazamientos a 0). Declarados en `:root, ::backdrop` para que el velo del glosario los herede en todos los navegadores.
- `base.css` — reset, tipografía base, `scroll-behavior: smooth` solo sin reduce-motion, `:where([id]) { scroll-margin-top }`, `:focus-visible` con `--color-foco` (las zonas oscuras lo redefinen a crema), `.visualmente-oculto`, `.icono`, `.saltar`, `.sin-scroll`.
- `layout.css` — cabecera (cristal en `::before` para que el menú `fixed` no quede encerrado por el `backdrop-filter`), menú móvil a pantalla completa con telón `clip-path`, `--sobre-oscuro`, enlace activo por `aria-current="true"`, `boton` (+ magnético con `translate`), `etiqueta`, `encabezado-seccion`, `pie`, `hilo` (`scaleY(--progreso-pagina)` + `mix-blend-mode: difference`), `cursor`, `cargador` (telón `clip-path` desde el centro) y `revelar` (escalonado con `--orden`).
- `inicio.css` — hero 1 col → 2 col (1,25fr / 1fr) desde 1024 px; título fluido 72–148 px; portada con tilt 3D y marcos en `translateZ` distintos; entrada del título que espera al telón del cargador (`:has(.cargador--saliendo)`); destello en bucle de la línea «Comenzar el viaje».
- `historia.css` — escena = rejilla de una celda; `escena__ilustracion` sticky 100vh detrás; `escena__alternar` sticky abajo a la derecha (`top: calc(100vh − 4.5rem)`); `escena--texto-oculto`; capítulos de 100vh con tarjeta alterna (≥ 768 px), línea superior que se dibuja y piezas escalonadas.
- `universo.css` — mapa tinta (grid visor + ayuda; ficha superpuesta), canvas absoluto, respaldo 2D (óvalo + óvalo discontinuo rotado + anillos de nivel), marcadores con `--mapa-x/y`, leyenda de altitud con degradado de los tokens del mapa, cronología con era activa (color + cursiva + barra), glosario como panel lateral con `@starting-style` y `::backdrop`.
- `autor.css` — perfil 50/50, bento 2fr/1fr/1fr con pieza principal 2 × 2, compra con tarjetas de radio nativo y `:has(:checked)`, `:user-invalid` en la cantidad.

### Desviaciones del Figma (decididas)
- Contraste AA: etiquetas a 11 px mínimo; texto suave = `#575754` sobre claro y blanco al 70 % sobre oscuro (el Figma usa alfas de 35–60 % que no llegan a 4,5:1).
- Mapa tinta (estilo gokyo) en vez de crema; el marcador activo se rellena con `--mapa-acento` + halo (relleno tinta no se vería sobre tinta).
- Metadatos de capítulo: el «·» del HTML queda centrado entre número y nombre (≥ 768 px); en el Figma no hay punto.
- `--ancho-libro` 24 rem (≈ portada del Figma) y frase de apertura limitada a 62 rem para mantener 2 líneas en escritorio.
- Compra: no existe en el Figma; usa el mismo lenguaje (bordes finos, etiquetas, cifras en Newsreader).

### Correcciones tras la revisión de Kevin
- Navegación en línea desde **1024 px** (hamburguesa hasta 1023 px). Ficha del mapa bajo los marcadores y, en móvil, debajo del visor. Nuevo `mapa__marcador--invertido`. Estado del botón de escena por `.escena--texto-oculto` (sin `aria-pressed`). `100svh` como mejora tras `100vh`. Hover/active del botón de menú. Shorthand `inset`.
- Métricas tras las correcciones: 95,6 % de longitudes relativas (218/228); 331/331 selectores < 100.

### Métricas medidas (script de verificación, primera entrega)
- Longitudes relativas (rem/em/%/vh/vw/ch): **95,9 %** (208/217, contando los px de los `@media`); 84,9 % si también se cuentan ms/s/deg como no relativas.
- Selectores con especificidad < 100: **321/321 (100 %)**; máximo 0-3-0.
- 0 `!important`, 0 `transition: all`, 0 IDs, 0 selectores vacíos, z-index siempre por token, 0 colores fuera de tokens.css, todas las clases existen en index.html o son estados del contrato.

## Maria

### Archivos
- `js/comun.js` (IIFE, defer): cargador, menú móvil, bucle único de scroll (progreso de página, cabecera sobre oscuro, scrollspy, parallax), revelados, escenas (ocultar texto + tecla T), cursor, magnético, inclinación y diálogos. Cada módulo es una función `iniciar…` comentada.
- `js/mapa.js` (módulo ES): UI sin Three (marcadores, ficha, cronología, respaldo 2D con ResizeObserver) + relieve 3D (Three 0.170 por `import()`, PNG Terrarium → `Float32Array`, malla 384×456 vértices, `ShaderMaterial` propio).
- `js/compra.js` (IIFE, defer): total `precio × cantidad` en `Intl.NumberFormat('es-ES', EUR)`, validación nativa, mensaje en `role="status"`. Simulación sin pago.
- `index.html`: script en línea en el `<head>` (antes de las hojas) que pone `con-js` y, en la primera visita de la sesión sin reduce-motion, `con-cargador`. Clave de sessionStorage: `mundo-uwa-cargador` (la comparte comun.js).

### Decisiones
- Un solo `requestAnimationFrame` para scroll/resize: lee y escribe todo junto y solo toca el DOM si un valor cambia. Scrollspy = última sección cuyo borde superior pasa del 40 % de la ventana.
- Cursor: posición en la propiedad CSS individual **`translate`** (en línea), para que el CSS pueda usar `transform` para centrar/escalar el anillo.
- Mapa: los colores salen de `--mapa-fondo/-linea/-luz/-acento/-nieve` de tokens.css (con valores por defecto). Curvas cada 100 m y 500 m con `fwidth`; luz cálida bajo el umbral, banda de «brasas» (acento) justo bajo el frente animado; halo de 2 km bajo el puntero; nieve tenue > 4.900 m; bordes fundidos y niebla.
- Puntero sobre el relieve: avance por el mapa de alturas (ray-march + bisección) en vez de raycast contra 350.000 triángulos.
- Arrastre para orbitar solo con ratón/lápiz sobre el canvas (el táctil no se captura: no bloquea el scroll; la rueda tampoco).
- Render solo con el mapa visible (IntersectionObserver) y la pestaña activa; `mapa--listo` tras el primer fotograma; si algo falla, `volverAlRespaldo()`.
- Tras la revisión de Kevin:
  - el 3D se inicia solo cerca del mapa (`rootMargin: '100% 0px'`), con las fases troceadas y `compileAsync`;
  - el menú abierto pone `inert` en `main`, `.pie` y `.saltar`, y se cierra solo a partir de 1024 px;
  - el botón de escena no usa `aria-pressed`: cambian la etiqueta y el verbo del `title`;
  - la tecla T solo funciona con el foco dentro de la escena;
  - los marcadores ocultos llevan `tabindex="-1"` y existe `mapa__marcador--invertido`.
- Protección: si el canvas queda en flujo (`position: static`, p. ej. sin universo.css) se usa 4:3, porque su altura empujaría al visor y el ResizeObserver crecería sin fin.

### Para Pedro (CSS)
- `.mapa__lienzo` debe ir `position: absolute; inset: 0; width: 100%; height: 100%` dentro de `.mapa__visor` (con altura propia). En táctil no se orbita (a propósito, para no bloquear el scroll).
- `.cursor` se mueve con `translate` en línea: no usar `translate` en el CSS del cursor (sí `transform`).

## Kevin

### Revisión con la rúbrica (21/12/2026, solo revisión: no se ha editado index.html, css/ ni js/)
Métodos: script Node propio sobre `css/*.css` (especificidad a-b-c con `:where`=0 e `:is/:not/:has` = máx. del argumento, unidades, colores, z-index, `!important`, `transition: all`, vacíos) y sobre `index.html` (clases con dígitos, enlaces, `title` repetidos, botones, `on*`, `br`/`hr`, encabezados, ids); navegador integrado en http://localhost:5500/ a 320, 375, 768, 900, 1024, 1440 y 1920 px; Lighthouse 13 CLI con Chrome headless (móvil por defecto y `--preset=desktop`). No probado en dispositivos físicos, sin JS, ni con «reducir movimiento» real (solo leído en el código).

**Medidas**
- Unidades: 274 de 275 longitudes en declaraciones son rem/em/%/vh/vw (**99,6 %**; 1 `ch`); 96,5 % contando los 9 px de los `@media`. 0 px en declaraciones. `@media` 100 % en px.
- Especificidad: 292 selectores, **0 ≥ 100** (máx. 0-3-1, `historia.css:270`). 0 IDs, 0 `!important`, 0 `transition: all`, 0 colores fuera de `tokens.css`, 0 z-index literales (tokens −1…100), 0 reglas vacías.
- HTML: 0 clases con dígitos, 14/14 enlaces con `href` y `title`, 0 externos, 14/14 botones con `type` y `title`, 0 `on*`/`style=`/`br`/`hr`, 1 `h1`, jerarquía h1→h2→h3 sin saltos, ids únicos, sin `a`↔`button` anidados. Imágenes ≤ 362 KB y ≤ 1200 px.
- Responsive: **sin scroll horizontal** en 320–1920 (`scrollWidth ≤ innerWidth`).
- «Ocultar texto»: 3/3 escenas oscuras (apertura, Escena I, Escena II) con botón y tecla T; alternan clase, `aria-pressed` y texto. Fondos oscuros sin botón: `.mapa` y `.pie` (no son escenas de ilustración).
- Lighthouse móvil: **Rendimiento 66**, Accesibilidad 100, Buenas prácticas 96, SEO 100 (TBT 1.440 ms, LCP 2,9 s). Escritorio: 96 / 100 / 96 / 100 (TBT 60 ms). «Accesibilidad mayor a 100» es imposible (máximo 100).

**Fallos confirmados** (detalle, evidencia y corrección propuesta en el informe a Emma)
- Timmy: `meta charset` pasado el byte 1024 por el comentario inicial (Lighthouse BP 96); `title` repetidos (6 grupos); `og:image` relativa y sin `og:url`; `section` sin encabezado (Escena I/II y `.autor`); total inicial «38 €» vs «38,00 €».
- Pedro: nav de escritorio parte en dos líneas entre 768 y ~880 px; «Comprar» queda tapado por el panel del menú móvil; la ficha del mapa tapa marcadores; botón «ocultar texto» anclado a `100vh` (riesgo en móviles con barra dinámica, no comprobado en dispositivo).
- Maria: `mapa.js` inicia Three.js y el relieve al cargar aunque el mapa esté lejos (tareas largas de 738 y 806 ms → rendimiento móvil 66); el foco sale del menú móvil abierto hacia elementos tapados; marcadores ocultos (`--oculto`) siguen siendo enfocables y sus etiquetas se cortan en los bordes del visor; botón de escena cambia a la vez la etiqueta y `aria-pressed`, y su `title` genérico repite; atajo de una sola tecla (T) sin forma de desactivarlo (WCAG 2.1.4).

### Segunda pasada (tras las correcciones de Timmy, Pedro y Maria)
Mismo método (scripts, navegador integrado, Lighthouse CLI móvil y escritorio).

| Punto | Antes | Después |
|---|---|---|
| Lighthouse móvil (rend./acc./BP/SEO) | 66 / 100 / 96 / 100, TBT 1.440 ms | **95 / 100 / 100 / 100**, TBT 0 ms, LCP 2,6 s |
| Lighthouse escritorio | 96 / 100 / 96 / 100 | **97 / 100 / 100 / 100** |
| `meta charset` | byte 1697 | byte 111 |
| `title` repetidos | 6 grupos | 0 (28 únicos) |
| Tab con el menú abierto (375 px) | se escapa a elementos tapados | se queda en la cabecera (`main`/`footer` con `inert`); «Comprar» visible; Esc cierra y devuelve el foco |
| Nav a 768 / 880 / 1024 | 2 líneas a 768–880 | menú hamburguesa hasta 1023; en línea a 1024 (1 línea, cabecera 64 px) |
| Mapa 1440 | «Río Cobaría» cortado; Kerá bajo la ficha | 3 marcadores enteros; ficha bajo los marcadores |
| Mapa 320 / 375 | etiquetas cortadas; ficha tapa el 40 % | ficha en flujo bajo el visor; etiqueta invertida cerca del borde; **Río Cobaría queda `--oculto` (tabindex −1) en el encuadre inicial** |
| Botón de escena / tecla T | etiqueta + `aria-pressed` contradictorios; T global | sin `aria-pressed`; `title` propio por escena; T solo con el foco dentro de la escena; 3/3 escenas OK |
| Scripts CSS | 99,6 % relativas, 0 fallos | 97,2 % (rem/em/%/vh/vw; los 7 `svh` cuentan como no incluidos), 0 ≥ 100 de especificidad, 0 `!important`/`transition: all`/colores/z-index/vacíos |
| Scripts HTML | — | 0 clases con dígitos, 14/14 enlaces y botones con `title`, 0 `on*`/`br`/`hr`, 1 h1, ids y referencias sin romper; `node --check` OK |

**Queda pendiente**
- Maria/Pedro: en 320 y 375 px el encuadre inicial deja fuera «Río Cobaría» (oculto y sin tabindex). En táctil no se puede orbitar, así que ese lugar no es alcanzable ni con el dedo ni con el teclado. Propuesta: alejar la cámara o desplazar el objetivo cuando el visor es más alto que ancho para que entren los tres marcadores.
- Timmy (al publicar): `og:url` = `./` y `og:image` relativa; necesitan la URL absoluta del dominio.

**Riesgos y choques de la rúbrica**: la PEC 6 pide «al menos 4 páginas» y la entrega es una landing única (decisión del usuario; confirmar con el profesorado). `title` en todos los enlaces y botones duplica el nombre accesible en lectores de pantalla y no se ve en táctil. Lighthouse de rendimiento depende del dispositivo y la red simulados.

---

## Emma — Contrato de estados CSS ⇄ JS (para Pedro y Maria, que trabajan en paralelo)

JS solo cambia **clases en contenedores** o **custom properties**; CSS decide el aspecto. Nombres exactos:

| Estado / variable | Dónde lo pone | Quién | Qué hace el CSS |
|---|---|---|---|
| `con-js` | `<html>` | script en línea de 1 línea en `<head>` (lo añade Maria al HTML; es el único cambio de HTML permitido) | Solo bajo `.con-js` se ocultan los `revelar` antes de verse; sin JS todo es visible |
| `con-cargador` | `<html>` | mismo script en línea: primera visita de la sesión (`sessionStorage`) y sin reduce-motion | `.cargador` es `display:none` salvo bajo `.con-cargador` |
| `cargador--saliendo` | `.cargador` | comun.js | anima la salida (telón que se abre de la oscuridad a la luz); al terminar JS quita `con-cargador` |
| `sin-scroll` | `<html>` | comun.js (menú abierto) | `overflow: hidden` |
| `cabecera--menu-abierto` | `.cabecera` | comun.js | muestra el panel de menú móvil a pantalla completa y cambia el icono abrir/cerrar |
| `cabecera--sobre-oscuro` | `.cabecera` | comun.js | textos y píldora en crema cuando pasa sobre `[data-tema="oscuro"]` |
| `aria-current="true"` | `.cabecera__enlace` / `.pie__enlace` | comun.js (scrollspy) | estilo de enlace activo (subrayado/hilo) |
| `revelar--visible` | contenedor `.revelar` | comun.js (IntersectionObserver, una vez) | hijos entran con `translateY(1.875rem)`→0 y escalonado por `:nth-child` |
| `escena--texto-oculto` | `.escena` | comun.js (botón o tecla T) | `.escena__contenido` pasa a `opacity:0; visibility:hidden` (transición de `opacity` y `visibility`, nunca `all`); se intercambian `escena__alternar-icono--ocultar/--mostrar`; el botón sigue visible y fijo (`sticky`) |
| `--progreso` (0–1) | cada `.escena` | comun.js en `requestAnimationFrame` | `.escena__capa { transform: translate3d(0, calc((var(--progreso, .5) - .5) * var(--velocidad, 0) * 100vh), 0) }` |
| `--velocidad` | cada `.escena__capa` | comun.js lo copia una vez desde `data-parallax` | (ver arriba) |
| `--progreso-pagina` (0–1) | `<html>` | comun.js | `.hilo` dibuja la barra de lectura con `transform: scaleY(var(--progreso-pagina))` |
| `--inclinar-x`, `--inclinar-y` (deg) | `.hero__libro` | comun.js | `transform: perspective(...) rotateX(var(--inclinar-y)) rotateY(var(--inclinar-x))` |
| `--magnetico-x`, `--magnetico-y` (px) | elementos `[data-magnetico]` | comun.js | `translate: var(--magnetico-x, 0) var(--magnetico-y, 0)` |
| `cursor`, `cursor--visible`, `cursor--sobre-enlace` | `<div class="cursor">` creado por comun.js al final de body | comun.js | anillo de 2rem que sigue al puntero y crece sobre enlaces/botones; solo `(pointer: fine)` |
| `mapa--listo` | `.mapa` | mapa.js cuando WebGL arranca | oculta `.mapa__respaldo`, muestra el canvas |
| `--mapa-x`, `--mapa-y` (px) | cada `.mapa__marcador` | mapa.js (proyección 3D por fotograma, o `data-x/y` % del visor en modo respaldo) | `.mapa__marcador { position:absolute; left:0; top:0; transform: translate(var(--mapa-x), var(--mapa-y)) translate(-1rem, -50%) }`. **Sin `.con-js`**: los marcadores se muestran en fila al pie del visor |
| `mapa__marcador--oculto` | marcador | mapa.js (detrás de la cámara/fuera de encuadre) | `opacity:0; pointer-events:none` |
| `mapa__marcador--activo` + `aria-pressed` | marcador | mapa.js | punto relleno en tinta, como «Ritakuwa» en el Figma |
| `aria-pressed="true"` | `.cronologia__boton` | mapa.js | era activa resaltada |
| `[open]`, `::backdrop` | `dialog.glosario` | comun.js (`showModal`) | panel lateral o centrado con fondo atenuado |

`js/mapa.js` hace también la parte de UI sin Three (marcadores, ficha, cronología) para que funcione aunque falle WebGL o la CDN.

---

## Emma — Versión 2 del Figma (nodo 30:3): relato, imágenes y mitología (21/12/2026)

Petición del usuario: «agrega esta historia en las secciones de los títulos como el texto principal», «el glosario de acuerdo a lo que se nombre: ritos, creencias, mitología; usa conceptos de los libros, no inventes nada», «agrega también las imágenes de una vez, de forma que se vea como una sola animación de scroll».
Referencia: https://www.figma.com/design/britvO6RZilPforhmcZdlu/Pagina-Libro-Mundo-U-wa-Manual?node-id=30-3 · captura `docs/figma/landing-v2.png`.
**Fuente del relato** (biografía del Figma): Ann Osborn, *Las Cuatro Estaciones*, Banco de la República, 1995 (trabajo de campo con la comunidad U’wa en 1988). El glosario **solo** define lo que nombra el relato y con sus palabras.

### 1. #historia = banda de título + UNA tira continua (sustituye a las Escenas I y II y sus 6 capítulos)
- Ilustración «Mundo Uwa sin fin» (grabado en linóleo, 728 × 4096 px, la mayor resolución que da Figma) cortada en 3 tramos que se apilan sin costuras: `assets/img/relato/relato-inicio|centro|final.webp|jpg` (728×1365, 728×1366, 728×1365). En el Figma ocupa todo el ancho (≈ 1247 px de ancho a 1233 px de lienzo).
- Fondo de la tira: tinta. Encima, 7 cajas crema (`#fcead7`, radio 27 px ≈ 1.6875rem) con el texto en Nunito Sans **Medium (500)** 24 px / 27 px, color tinta, centrado.
- Posiciones medidas en el Figma (respecto a la tira: top en % del alto, left y ancho en % del ancho):

| Modificador | Texto exacto | top | left | ancho |
|---|---|---|---|---|
| `--afuera` | Lo único presente era el mundo de afuera: blanco arriba y rojo abajo | 5.97 % | 62.9 % | 32 % |
| `--arriba` | El mundo de arriba era lo masculino, asexual y seco; | 16.75 % | 6 % | 27.2 % |
| `--abajo` | el de abajo, lo femenino, menstrual, fértil, húmedo. | 23.45 % | 74.2 % | 19 % |
| `--mezcla` | El movimiento del universo ocasionó que estos mundos se tocaran y se mezclaran. Surgieron así los mundos azul y amarillo: el mundo intermedio, donde estamos nosotros, los humanos | 35.82 % | 4.6 % | 27.8 % |
| `--equilibrio` | El mundo intermedio está en un delicado equilibrio entre el blanco y el rojo. Si este universo se rompiera, el universo desaparecería. | 49.35 % | 24.8 % | 50.4 % |
| `--ancestros` | La abuela de los u’wa, Rurcocá, le enseñó a Sira, el primero de los u’wa, a pensar. Entonces, él creo siete ancestros: hombres y mujeres, para con sus cantos evitaran el fin del mundo intermedio. | 71.08 % | 22.1 % | 50.4 % |
| `--cantos` | Es gracias a los cantos de los U’wa que el mundo azul y amarillo se conservan, el rojo y el blanco se mantienen en su lugar sagrado y el universo pueda seguir su curso. | 77.19 % | 68.8 % | 29 % |

(Textos copiados tal cual del Figma, incluido «él creo». No corregir sin que lo decida el usuario.)

- **Una sola animación de scroll** («de la oscuridad a la luz»): la tira está cubierta por un velo de oscuridad que se retira desde arriba siguiendo la línea de lectura; Maria escribe `--frente` (0–1 = posición del centro de la pantalla dentro de la tira) en `.relato`, y Pedro pinta el velo con un degradado que deja iluminado todo lo que está por encima de `--frente` (+ un margen) y oscurecido lo de abajo. Cada caja entra con `revelar` cuando llega a pantalla. Con reduce-motion: sin velo y sin desplazamientos.
- **Ocultar texto** (requisito del usuario): la tira es una escena negra → lleva su botón `escena__alternar`; ocultar el texto deja la ilustración limpia (las 7 cajas desaparecen).

HTML (Timmy):
```html
<div class="escena relato" data-escena data-tema="oscuro" role="group" aria-label="El relato del origen del universo U’wa">
  <button class="escena__alternar" ... title="Ocultar el texto del relato para ver la ilustración completa (tecla T)">…</button>
  <div class="escena__ilustracion relato__tira" role="img" aria-label="(descripción del grabado)">
    <picture class="relato__tramo"><source type="image/webp" srcset="assets/img/relato/relato-inicio.webp"><img class="relato__imagen" src="assets/img/relato/relato-inicio.jpg" alt="" width="728" height="1365" loading="lazy" decoding="async"></picture>
    … centro (1366) … final (1365)
  </div>
  <div class="escena__contenido relato__fragmentos">
    <div class="relato__fragmento relato__fragmento--afuera revelar" data-revelar><p class="relato__texto">…</p></div>
    … (7)
  </div>
</div>
```
El enlace de cierre al mapa (`escena__cierre`) se queda después de la tira.

### 2. #universo (textos del Figma v2)
- Marcadores = los tres mundos (interpretación por altitud sobre el relieve real; no son lugares geográficos — comentarlo en el HTML):
  - «El mundo blanco de arriba» → cima (6.4947, −72.2981), descripción: «Lo masculino, asexual y seco.»
  - «El mundo intermedio» → ladera media (6.43, −72.335), «Azul y amarillo: donde estamos nosotros, los humanos.»
  - «El mundo rojo de abajo» → piedemonte oriental (6.47, −72.225), «Lo femenino, menstrual, fértil, húmedo.»
- Ficha por defecto: etiqueta «Colombia», título «Sierra Nevada del Cocuy», texto «Montaña del origen».
- La barra lateral «Cronología» pasa a **«Mitología»**: 01 Rurcocá · 02 Sira · 03 Mundo Blanco · 04 Mundo Rojo · 05 Mundo Intermedio. Cada uno es un botón que abre el glosario en su término: `data-dialogo-abrir="glosario" data-termino="rurcoca|sira|mundo-blanco|mundo-rojo|mundo-intermedio"`. Se mantiene «Abrir glosario». (Desaparecen las eras `data-era`; el mapa se ilumina entero al entrar.)

### 3. Glosario (solo lo que nombra el relato; definiciones con sus palabras; fuente citada)
`<dt id="termino-…">` para cada término; al final del diálogo: «Definiciones tomadas del relato de *Mundo U’wa*, basado en *Las Cuatro Estaciones* de Ann Osborn (Banco de la República, 1995).»
- **U’wa** — pueblo de la Sierra Nevada del Cocuy cuyo universo narra este relato; también llamados tunebo.
- **Oscuridad** — en el principio, todo el universo de los U’wa era oscuridad.
- **Mundo blanco (el mundo de arriba)** — uno de los mundos de afuera presentes al principio: lo masculino, asexual y seco.
- **Mundo rojo (el mundo de abajo)** — el otro mundo de afuera: lo femenino, menstrual, fértil y húmedo.
- **Mundo intermedio (los mundos azul y amarillo)** — surgió cuando el movimiento del universo hizo que el blanco y el rojo se tocaran y se mezclaran; es donde estamos los humanos. Vive en un delicado equilibrio entre el blanco y el rojo: si se rompiera, el universo desaparecería.
- **Rurcocá** — la abuela de los U’wa; enseñó a Sira a pensar.
- **Sira** — el primero de los U’wa; aprendió a pensar de Rurcocá y creó a los siete ancestros.
- **Siete ancestros** — hombres y mujeres creados por Sira para que, con sus cantos, evitaran el fin del mundo intermedio.
- **Cantos** — el rito de los U’wa gracias al cual el mundo azul y amarillo se conserva, el rojo y el blanco se mantienen en su lugar sagrado y el universo puede seguir su curso.
- **Sierra Nevada del Cocuy** — se mantiene la definición geográfica verificable (macizo de la cordillera Oriental, entre Boyacá y Arauca; cima Ritacuba Blanco ≈ 5.330 m).
Se eliminan Tunebo como entrada aparte (pasa a U’wa), Ritakuwa, Kerá y Río Cobaría (ya no se nombran).

### 4. #autor (Figma v2)
- Retrato real: `assets/img/retrato-autor-720|400.webp|jpg` (720×1082 / 400×601), columna estrecha (≈ 355 de 1152 px) con `object-fit: cover`; alt «Retrato de Julián Camilo Rueda Ramírez» (nombre de la portada).
- Biografía (texto exacto del Figma): «Este libro nació a partir de la investigación gráfica sobre la cultura U’wa realizada por estudiantes de tercer semestre de la Facultad de Diseño Gráfico de la Universidad Santo Tomás. El relato está basado en el libro *“Las Cuatro Estaciones”* de la investigadora Ann Osborn, resultado de su trabajo de campo con la comunidad U’wa en 1988 y publicado por el Banco de la Republica en 1995.» + párrafo «La narración gráfica fue realizada con la técnica de grabado en linóleo».
- Cuaderno de proceso: 5 fotos reales (`assets/img/cuaderno/*-1200|640.webp|jpg`, proporción ≈ 3:2), `loading="lazy"`:
  - principal `boceto-principal` (4096×2690): «Cuaderno abierto con un boceto a color: un rostro de perfil del que salen grecas y, en la otra página, una laguna con una roca entre montañas, sobre las planchas de linóleo grabadas.»
  - `boceto-cuatro-figuras` (4096×2690): «Boceto a lápiz de cuatro figuras con mantos tejidos de grecas, sobre las planchas de linóleo.»
  - `boceto-serpiente` (4096×2731): «Boceto a lápiz con un sol, una serpiente de cabeza fiera entre grecas y una figura con máscara.»
  - `boceto-montana` (4096×2731): «Boceto a lápiz de un rostro con cuerpo tejido entre grecas y un camino que baja hacia una montaña rodeada de casas.»
  - `boceto-siete-figuras` (4096×2731): «Boceto a lápiz de siete figuras alrededor de un círculo con una llama, entre grecas.»
- «Ver más» del Figma: sin destino definido → no se añade (preguntar al usuario).

---

## Emma — Compra real (21/12/2026)

Petición: «pon precios reales del libro como los que están publicados o redirige la sección de compra a donde se puedan comprar».
Datos verificados en https://www.universilibros.com/libro/mundo-u-wa (consultado el 21/12/2026): *Mundo u'wa*, Julián Camilo Rueda Ramírez, Universidad Santo Tomás (Ediciones USTA), 2019, primera edición, **tapa dura**, 18 × 26 cm, ISBN 978-958-782-214-4. **Antes COP $45.000, ahora COP $40.500** (−10 %). Estado: «Producto no disponible», con opción «Notificarme». La tienda de Ediciones USTA (ediciones.usta.edu.co) bloquea el acceso automatizado (Cloudflare): no se pudo verificar su ficha ni su precio; solo se enlaza su catálogo general.

Se elimina el formulario simulado (precios en euros inventados) y `js/compra.js`. Nuevo contenido de `#compra` (bloque `compra`):
- `compra__cabecera` (se mantiene) con `compra__titulo` «Llévate el libro» y `compra__texto` breve.
- `dl.compra__ficha` con `div.compra__dato` > `dt.compra__termino` + `dd.compra__valor`: Edición (Primera, 2019) · Formato (Tapa dura, 18 × 26 cm) · Editorial (Universidad Santo Tomás · Ediciones USTA) · ISBN (978-958-782-214-4).
- `div.compra__precio`: `p.compra__precio-cifra` con `<del>COP $45.000</del>` y `<strong>COP $40.500</strong>`; `p.compra__precio-nota` «Precio publicado en Universilibros (10 % de descuento), consultado el 21 de diciembre de 2026. Puede cambiar.»
- `p.compra__estado` «En este momento figura como no disponible: en la tienda puedes pedir que te avisen cuando vuelva.»
- `div.compra__acciones`: `a.boton.boton--pildora.compra__enlace` «Comprar en Universilibros» → https://www.universilibros.com/libro/mundo-u-wa ; `a.boton.boton--linea.compra__enlace.compra__enlace--secundario` «Catálogo de Ediciones USTA» → https://ediciones.usta.edu.co/index.php/publicaciones/titulos-disponibles . Ambos externos: `target="_blank" rel="noreferrer"`, `title` único, icono flecha ↗ (`#icono-flecha-diagonal` o el que exista) y texto visualmente oculto «(se abre en otra pestaña)».

---

## Emma — Zonas del territorio U'wa y textos animados (21/12/2026)

Petición: «agrégame las zonas del territorio de los U'wa en el mapa; quiero que los textos entren más animados, como en The Boat, mucho más animados, con efectos de escritura, etc.»

### A. Zonas reales en el mapa
Datos (sin inventar nada):
- `assets/terreno/territorio-uwa-terrarium.png` (400 × 575 px, Terrarium, Terrain Tiles z10): **límites N 7.15, S 6.05, O −72.56, E −71.79** (≈ 85 km E-O × 122 km N-S). Altitud 175–5.309 m; cima en 6.4951 N −72.2992 (Ritacuba Blanco; el dato fino de antes daba 5.330 m). Sustituye a `cocuy-terrarium.png`.
- `assets/terreno/zonas-uwa.json`: `{limites:{norte,sur,oeste,este}, zonas:[{id, nombre, fuente, anillos:[[[lon,lat],…]]}]}` con dos zonas de **OpenStreetMap**:
  - `resguardo` — **Resguardo Unido U'wa** (relación 14487435).
  - `parque` — **Parque Nacional Natural El Cocuy** (relación 912564).
  - Licencia ODbL: mostrar «Límites: © colaboradores de OpenStreetMap (ODbL)» y «Relieve: Terrain Tiles (AWS · Mapzen)» en el mapa y en el README.
- La vista por defecto encuadra **todo el territorio**; los tres mundos siguen como marcadores. Coordenadas bajo el puntero + **nombre de la zona** si el punto está dentro.
- Leyenda HTML con dos botones-interruptor de zona (`aria-pressed`, ambas activas al inicio): resaltar/atenuar cada zona.

HTML nuevo (Timmy), dentro de `.mapa`:
```html
<div class="mapa__zonas" role="group" aria-label="Zonas del territorio">
  <button class="mapa__zona mapa__zona--resguardo" type="button" data-mapa-zona="resguardo" aria-pressed="true" title="…">
    <span class="mapa__zona-muestra" aria-hidden="true"></span><span class="mapa__zona-nombre">Resguardo Unido U'wa</span></button>
  <button class="mapa__zona mapa__zona--parque" … data-mapa-zona="parque" …>… Parque Nacional Natural El Cocuy …</button>
</div>
<p class="mapa__credito">Límites: © colaboradores de OpenStreetMap (ODbL) · Relieve: Terrain Tiles (AWS · Mapzen)</p>
```
Leyenda de altitud: «175 m – 5.330 m».

### B. Textos animados al estilo The Boat
Ganchos en el HTML (Timmy) con `data-animar`:
- `letras` — titulares grandes: h1 del hero, frase de la banda de la historia, h2 de las secciones (universo, perfil, cuaderno, compra), título del glosario no.
- `escritura` — los 7 `.relato__texto` (máquina de escribir **ligada al scroll**: las letras aparecen según avanzas, con cursor parpadeante).
- `palabras` — párrafos destacados: lead del hero, nota del hero, texto del perfil, intro del mapa, texto de compra.
- `descifrar` — etiquetas pequeñas en mayúsculas (antetítulo del hero, «02 · La Historia», «03 · El Universo», «04 · Epílogo», «Sobre el autor»…): efecto decodificador (caracteres aleatorios que se resuelven en el texto final).

Contrato CSS ⇄ JS (Maria crea los elementos; Pedro los estila). Script nuevo **`js/texto.js`** (IIFE, `defer`, cargado antes de `comun.js`):
| Clase / variable | Dónde | Qué |
|---|---|---|
| `texto` + `texto--letras` / `--palabras` / `--escritura` / `--descifrar` | el elemento con `data-animar` | bloque de la animación |
| `texto__accesible` | span hijo, con la clase utilidad `visualmente-oculto` | el texto completo para lectores de pantalla |
| `texto__visual` (`aria-hidden="true"`) | span hijo | la copia troceada que se anima |
| `texto__palabra` | span por palabra (`display:inline-block; white-space:nowrap`) | evita cortes dentro de la palabra |
| `texto__letra` + `--i` (índice) | span por carácter | `--i` para escalonar o para la escritura |
| `texto__cursor` | span al final (solo `--escritura`) | cursor parpadeante; se apaga cuando termina |
| `texto--visible` | el elemento | lo añade JS al entrar en pantalla (letras, palabras, descifrar); el CSS escalona con `--i` |
| `--escritos` (número) | el elemento `--escritura` | JS escribe cuántas letras van «tecleadas» según el scroll; CSS: `opacity: clamp(0, calc(var(--escritos) - var(--i)), 1)` en cada letra |
| `texto--escrito` | el elemento `--escritura` | cuando ya se escribió entero (no se borra al volver a subir: una vez) |
Se conservan los elementos internos (`<span class="…-cursiva">`, `<del>`, `<strong>`, `<cite>`): se trocean solo los nodos de texto. Con `prefers-reduced-motion: reduce` o sin JS no se trocea nada y el texto aparece tal cual.
Estilo (Pedro, referencia The Boat / Awwwards): letras que suben desde una máscara con ligera rotación y desenfoque, escalonadas (≈ 18–25 ms); palabras que suben y se funden; escritura con cursor tipo bloque crema; descifrar con fuente de la etiqueta y ancho estable (tabular / monoespaciado si hace falta para no saltar). Todo con easings y duraciones de `tokens.css`.

---

## Emma — El texto actúa lo que cuenta: color y gesto por palabra (21/12/2026)

Petición: «agregar animaciones en el texto de acuerdo al contexto de la historia, hacer cambios de color en el texto». También: «lo del resguardo no se está viendo» (Maria, en `mapa.js`).

**Se mantiene lo ya decidido por el usuario**: texto exacto del Figma (solo se envuelven palabras en `<span>`, no se cambia ni una letra), estilo de título grande en Newsreader, una sola animación de scroll, «Ocultar texto», todo comentado y con los valores en `tokens.css`.

**Idea**: las palabras que nombran un mundo toman su color y se mueven como lo que dicen. Colores medidos en el grabado: rojo `#883028`, amarillo `#e8d858`, azul `#5080a0`, blanco `#f8f0e8`. Rojo y azul se aclaran para poder leerse sobre tinta (2,0:1 y 4,0:1 tal cual).

Bloque nuevo `matiz` = color + gesto. Marcado exacto (Timmy); las letras de dentro las trocea `texto.js`, que ya conserva los elementos internos:

| Texto | Marcado |
|---|---|
| Banda (h2) | En el principio todo el universo *de los U’wa era* `[matiz--oscuro matiz--apaga: oscuridad]` (dentro del span cursiva) |
| afuera | Lo único presente era el mundo de afuera: `[matiz--blanco matiz--baja: blanco arriba]` y `[matiz--rojo matiz--sube: rojo abajo]` |
| arriba | El `[matiz--blanco matiz--baja: mundo de arriba]` era lo `[matiz--blanco matiz--seca: masculino, asexual y seco;]` |
| abajo | `[matiz--rojo matiz--sube: el de abajo,]` lo `[matiz--rojo matiz--fluye: femenino, menstrual, fértil, húmedo.]` |
| mezcla | El movimiento del universo ocasionó que estos mundos `[matiz--mezcla matiz--junta: se tocaran y se mezclaran.]` Surgieron así los mundos `[matiz--azul matiz--fluye: azul]` y `[matiz--amarillo matiz--baja: amarillo:]` el `[matiz--intermedio matiz--junta: mundo intermedio,]` donde estamos nosotros, los humanos |
| equilibrio | El `[matiz--intermedio: mundo intermedio]` está en un `[matiz--balancea: delicado equilibrio]` entre el `[matiz--blanco matiz--baja: blanco]` y el `[matiz--rojo matiz--sube: rojo.]` Si este universo `[matiz--quiebra: se rompiera,]` el universo `[matiz--oscuro matiz--desvanece: desaparecería.]` |
| ancestros | La abuela de los u’wa, `[matiz--amarillo matiz--piensa: Rurcocá,]` le enseñó a `[matiz--azul matiz--piensa: Sira,]` el primero de los u’wa, `[matiz--piensa: a pensar.]` Entonces, él creo `[matiz--amarillo matiz--junta: siete ancestros:]` hombres y mujeres, para con sus `[matiz--amarillo matiz--canta: cantos]` evitaran el `[matiz--oscuro matiz--apaga: fin]` del `[matiz--intermedio: mundo intermedio.]` |
| cantos | Es gracias a los `[matiz--amarillo matiz--canta: cantos]` de los U’wa que el mundo `[matiz--azul matiz--fluye: azul]` y `[matiz--amarillo matiz--baja: amarillo]` se conservan, el `[matiz--rojo matiz--sube: rojo]` y el `[matiz--blanco matiz--baja: blanco]` se mantienen en su lugar sagrado y el universo pueda `[matiz--intermedio matiz--fluye: seguir su curso.]` |

El color de las personas (Rurcocá, Sira, los ancestros) es una decisión estética, no un significado cultural: decirlo en el comentario del HTML.

**Cómo se anima (Pedro, solo CSS)**: progreso por letra ligado al scroll, sin JS nuevo:
`--p: clamp(0, calc((var(--escritos, 0) - var(--i)) / N), 1)` en cada letra (N ≈ 8 letras de recorrido). El gesto usa `(1 - var(--p))` y el color `color-mix(in oklab, var(--matiz) calc(var(--p) * 100%), crema)`: la palabra se escribe en crema y se va tiñendo.
- `baja`: cae desde arriba · `sube`: brota desde abajo · `seca`: a golpes, sin suavizado, como polvo que se posa · `fluye`: ondula (`sin()` con `--i`) y se asienta como un líquido · `junta`: letras pares e impares llegan de lados opuestos y se encuentran · `piensa`: se encienden una a una · `apaga`: aparece clara y pierde luz · `desvanece`: se escribe, se desenfoca y queda en el tono oscuro.
- Con tiempo, al terminar (`texto--escrito`), **pocas repeticiones y se paran** (WCAG 2.2.2, < 5 s): `balancea` (oscila como una balanza), `quiebra` (las letras se desencajan y quedan levemente rotas), `canta` (onda que recorre la palabra).
- `mezcla`: blanco y rojo alternos que se funden; `intermedio`: del azul al amarillo a lo largo de las letras.
- El **cursor** debe seguir a la última letra escrita, no ir al final del párrafo.
- Estado final siempre legible: ≥ 3:1 (texto grande) en el peor caso, blanco del grabado detrás. El fondo de tinta al 72 % no basta para el rojo (≈ 2:1): subirlo.
- Con reduce-motion o sin JS: colores finales, sin movimiento.

**Rótulos de zona** (Timmy HTML, Maria posición, Pedro estilo): en `.mapa__visor`, `<span class="mapa__rotulo mapa__rotulo--resguardo" data-mapa-rotulo="resguardo" aria-hidden="true">Resguardo Unido U’wa</span>` y `--parque` «PNN El Cocuy». `--mapa-x/--mapa-y` como los marcadores; `mapa__rotulo--oculto` lo pone el JS.

---

## Emma — Scroll reversible, fluidez y mapa de Colombia (21/12/2026)

Peticiones: transiciones más fluidas; «que las animaciones se hagan con el scroll y se puedan devolver»; mapa de Colombia de referencia en el hueco del mapa en escritorio. Hecho por Emma directamente (HTML, CSS y JS a la vez).

**Sustituye al contrato anterior de `texto.js`, `--frente` y `revelar--visible`:**
- `--p` (0–1, registrada con `inherits: false`) en cada pieza: letra, palabra (párrafos) o hijo de `.revelar`. Solo se escriben las piezas en movimiento.
- `--despues` (0–1) en `.matiz--balancea|quiebra|canta|apaga`: lo que se sigue bajando tras escribirse la frase.
- Desaparecen `--escritos`, `--i` en párrafos, `texto--visible`, `texto--escrito`, `revelar--visible` y `--frente`. El velo del relato es CSS puro (`position: sticky`).
- `--progreso-pagina` se escribe en `.hilo`, no en `<html>`: en la raíz recalculaba toda la página en cada fotograma.
- `mapa.js`: la luz del relieve y las zonas dependen de la posición del mapa en pantalla, en los dos sentidos.

**Medición** (Chrome headless, 1440 × 900, CPU ×4 más lenta, 60 golpes de rueda sobre el relato): estilos por fotograma 864 → 5 ms; fotograma mediano 174 → 27 ms; animaciones simultáneas 359 → 1. A 375 px: mediano 40 ms (sin medida previa válida).
