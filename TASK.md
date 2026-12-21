# Tareas

Cada agente añade sus tareas a su sección antes de ejecutarlas. Usa los estados `pendiente`, `en curso`, `completada` o `bloqueada`; anota dependencias, bloqueos y verificaciones cuando corresponda. Marca una tarea como completada solo después de comprobar el resultado. Edita solo tu propia sección.

## Emma

- [completada] Leer las instrucciones de los cinco agentes, PLAN.md, TASK.md y el Figma (nodo 11:2011: metadatos, contexto de diseño y capturas en `docs/figma/`).
- [completada] Preparar recursos: portada redimensionada (`assets/img/portada-640|1000.webp|jpg`, 2126×3028 px y 14,6 MB en el original → máx. 362 KB), imagen Open Graph 1200×630 y modelo de elevación del Cocuy (`assets/terreno/cocuy-terrarium.png`, cima verificada 5.330 m en 6.4947 N −72.2981 O).
- [completada] Revisar la referencia gokyo.lu en el navegador (relieve oscuro con curvas de nivel que se iluminan) para el mapa.
- [completada] Registrar análisis visual, dirección de arte, contrato técnico BEM/JS y secuencia en PLAN.md.
- [completada] Delegar el HTML en Timmy; a mitad del trabajo el usuario pidió una sola landing con anclas y se redirigió a Timmy y se actualizó el contrato.
- [completada] Fijar el contrato de estados CSS ⇄ JS en PLAN.md y delegar CSS (Pedro) y JS (Maria) en paralelo; reenviar a Pedro los requisitos de Maria (cursor, canvas del mapa, marcadores).
- [completada] Delegar la revisión a Kevin, decidir los puntos compartidos (menú a 1024 px, botón de escena sin aria-pressed, marcadores invertidos) y repartir correcciones a Timmy, Pedro y Maria; segunda pasada de Kevin y corrección final del encuadre móvil del mapa (Maria).
- [completada] Integrar y verificar en el navegador integrado a 1440 y 375 px (hero, escenas, ocultar texto, mapa con los 3 marcadores visibles, autor, compra, sin scroll horizontal ni errores de JS) y escribir README, AGENTS.md, SKILLS.md y GIT.md. Sin probar: dispositivos físicos, Safari/Firefox, página sin JS.

## Timmy

- [completada] Leer timmy.agent.md, PLAN.md (contrato técnico) y capturas de `docs/figma/`.
- [completada] Crear `assets/favicon.svg` (montaña simple en tinta).
- [completada] **Cambio de alcance (usuario vía Emma): una sola landing `index.html` con anclas** en lugar de 4 páginas. Secciones en orden: cargador, cabecera (anclas `#inicio`, `#historia`, `#universo`, `#autor`, «Comprar» → `#compra`), `#inicio` (hero, único h1), `#historia` (escena de apertura + escenas I y II con 6 capítulos + cierre → `#universo`), `#universo` (encabezado, mapa, cronología), `#autor` (perfil, cuaderno, compra con `action="#compra"`), diálogo glosario, pie. Se elimina el bloque «puertas». No se crean `universo.html`, `historia.html` ni `autor.html` (nunca llegaron a existir).
- [completada] Verificar (grep): 1 h1; encabezados h1 → h2 → h3 sin saltos; todos los `<a>` con href no vacío y title; ninguna clase con dígitos; sin atributos `on*`, `style=`, `<br>`, `<hr>`; ids únicos; todas las anclas y `aria-labelledby/describedby/controls` apuntan a ids existentes; label `for` en la cantidad; alt en la portada. No verificado en navegador (sin CSS/JS todavía).
- [completada] Resumen en mi sección de PLAN.md.
- [completada] Correcciones de la revisión de Kevin (vía Emma), solo `index.html`: comentario de cabecera movido tras `<meta charset>` (script en línea de Maria intacto); `title` únicos en pie, marcadores y botones de escena; sin `aria-pressed` en `escena__alternar`; Escena I, Escena II y `.autor` pasan a `<div role="group" aria-label>`; total inicial `38,00 €`; comentario `AL PUBLICAR` junto a `og:url` (nuevo) y `og:image`. Verificado con grep.
- [completada] Petición del usuario (vía Emma): la frase «En el principio todo el universo / de los U’wa era oscuridad» deja de ser una escena y pasa a ser una banda de título `header.historia__cabecera` (`data-tema="oscuro"`, sin ilustración ni botón) justo al empezar `#historia`; se mantiene `id="apertura-titulo"`; eliminado el párrafo de ejemplo; comentarios actualizados. Nuevas clases para Pedro: `historia__cabecera`, `historia__etiqueta`, `historia__frase`, `historia__frase-cursiva`. Verificado: sin restos de `escena--apertura`/`escena__frase`/`escena__texto`, 0 títulos repetidos, 1 h1, jerarquía sin saltos, div/header equilibrados.
- [completada] Versión 2 del Figma (nodo 30:3, vía Emma), solo `index.html`:
  1. `#historia`: banda de título conservada; Escenas I y II y sus 6 capítulos eliminados → tira `escena relato` (botón con title único, `relato__tira` con `role="img"` + aria-label del grabado y 3 `<picture class="relato__tramo">` lazy con medidas reales 728×1365/1366/1365, 7 `relato__fragmento--…` con el texto exacto del Figma) + `escena__cierre` al mapa después de la tira. Comentario de cómo cambiar la ilustración.
  2. Google Fonts: Nunito Sans con peso 500.
  3. `#universo`: marcadores = los tres mundos (comentado como interpretación por altitud), ninguno activo; ficha por defecto «Colombia / Sierra Nevada del Cocuy / Montaña del origen»; barra «Mitología» con 5 botones `data-dialogo-abrir="glosario" data-termino="…"` (sin `data-era`, clases `cronologia__*` conservadas); textos de ayuda e introducción actualizados.
  4. Glosario: 10 términos del PLAN con `id="termino-…"` y `tabindex="-1"`, nota de fuente `glosario__fuente`; eliminados Tunebo, Ritakuwa, Kerá, Río Cobaría y sus marcas de ejemplo.
  5. `#autor`: retrato real con `<picture>` (webp 720/400 por `media` + jpg, 720×1082, lazy); biografía exacta con `<cite>`; cuaderno con 5 fotos reales (`<picture>` webp 1200/640 + jpg, medidas reales, lazy, alt del PLAN); fuera huecos y «Concepto 0X».
  Verificado (grep): 1 h1, encabezados sin saltos, ids y titles únicos, anclas/aria/data-termino → ids existentes, todos los `<a>` con title, todos los `<img>` con alt, sin clases con dígitos ni `on*`/`style`/`br`/`hr`, etiquetas equilibradas (las diferencias de `<picture>`/`<dialog>` son menciones dentro de comentarios). No visto en navegador.
- [completada] Compra real (vía Emma), solo `index.html`: formulario simulado sustituido por ficha `dl.compra__ficha` (edición, formato, editorial, ISBN), `compra__precio` (`<del>COP $45.000</del>` / `<strong>COP $40.500</strong>` + nota con fecha de consulta), `compra__estado` (no disponible) y `compra__acciones` con 2 enlaces externos (Universilibros y catálogo de Ediciones USTA: `target="_blank" rel="noreferrer"`, title único, icono ↗, «(se abre en otra pestaña)» oculto). Comentario con la fuente y la fecha. Quitado `js/compra.js` del head y del comentario de cabecera; title de «Comprar» → «Ir a dónde comprar el libro»; fuera las marcas de ejemplo de compra. Verificado (grep): titles e ids únicos, externos con target/rel, todos los `<a>` con title, sin clases con dígitos ni `on*`/`style`/`br`/`hr`, etiquetas equilibradas, 1 h1.
- [completada] Zonas del territorio y textos animados (vía Emma), solo `index.html`:
  - Mapa: `aria-label` nuevo (territorio, resguardo y parque); leyenda de altitud «175 m – 5.330 m»; `div.mapa__zonas[role=group]` con 2 `button.mapa__zona--resguardo|--parque` (`data-mapa-zona`, `aria-pressed="true"`, title únicos, `mapa__zona-muestra` + `mapa__zona-nombre`); `p.mapa__credito` con la atribución exacta; intro y ayuda del mapa actualizadas (sin la marca de ejemplo); comentarios del mapa al día.
  - `data-animar`: letras (h1 hero, frase de la historia, h2 universo/perfil/cuaderno/compra), escritura (7 `relato__texto`), palabras (lead y nota del hero, intro del mapa, 2 `perfil__texto`, `compra__texto`), descifrar (antetítulo del hero, «02 · La Historia», «03 · El Universo», «04 · Epílogo», «Sobre el autor», nota del cuaderno). Ninguno contiene enlaces ni botones.
  - `<script src="js/texto.js" defer>` antes de `comun.js`; comentario de cabecera actualizado.
  Verificado (grep): titles e ids únicos, referencias aria válidas, sin clases con dígitos ni `on*`/`style`/`br`/`hr`, `div`/`button`/`p` equilibrados, 1 h1.
- [completada] «El texto actúa lo que cuenta» (vía Emma), solo `index.html`: 31 `<span class="matiz matiz--…">` según la tabla del PLAN (1 en la banda, dentro del span cursiva; 30 en los 7 `relato__texto`); comentario encima de los fragmentos (qué es `matiz`, colores y gestos, cómo cambiarlos, color de personajes = decisión estética); 2 `span.mapa__rotulo--resguardo|--parque` (`data-mapa-rotulo`, `aria-hidden`) en `.mapa__visor`. Verificado con script Python: texto plano de cada párrafo idéntico antes/después y `diff` del texto plano de toda la página sin diferencias. Grep: titles e ids únicos, referencias aria válidas, sin clases con dígitos ni `on*`/`style`/`br`/`hr`, `span` 72/72 fuera de comentarios, 1 h1.

## Pedro

- [completada] Leer pedro.agent.md, PLAN.md (análisis, contrato técnico y contrato de estados CSS ⇄ JS), index.html y capturas de `docs/figma/`.
- [completada] Crear `css/tokens.css` (única fuente de verdad: colores, roles, tipografía fluida, espacios, radios, sombras, easings, duraciones, z-index, colores `--mapa-*` para el shader), todo comentado.
- [completada] Crear `css/base.css` (reset, tipografía, foco visible, `.saltar`, `.icono`, `.visualmente-oculto`, scroll suave y `scroll-margin-top`).
- [completada] Crear `css/layout.css` (cabecera + menú móvil, botones, etiquetas, encabezado-seccion, pie, hilo, cursor, cargador, revelados).
- [completada] Crear `css/inicio.css`, `css/historia.css`, `css/universo.css`, `css/autor.css`.
- [completada] Ajustes pedidos por Emma tras el JS de Maria: cursor centrado con margin y escalado con `transform` (comun.js usa `translate` en línea); canvas absoluto dentro de `.mapa__visor` con alto propio; marcadores sin `pointer-events: none` salvo `--oculto`; animaciones del cargador ajustadas para que sus `animationend`/`transitionend` de hijos no corten el telón.
- [completada] Verificar con script: 0 clases fuera del HTML/contrato, llaves equilibradas, 0 `!important`/`transition: all`/IDs/z-index literales/colores fuera de tokens; 95,9 % de longitudes relativas (208/217, incl. px de @media); 321/321 selectores con especificidad < 100.
- [completada] Navegador (python http.server, ya cerrado) a 320, 375, 1280 y 1920 px: sin scroll horizontal (se corrigió un desborde de los marcos de la portada en móvil), menú móvil, ocultar texto, mapa 3D con marcadores y ficha, compra con `:has(:checked)`.
- [completada] Resumen en mi sección de PLAN.md.
- [completada] Correcciones de Kevin (vía Emma): (1) navegación en línea solo desde 1024 px, hamburguesa hasta 1023 px; (2) `.cabecera__comprar` con `position: relative` + `--z-encima` e invertida sobre el panel; (3) `.mapa__ficha` con z-index menor que los marcadores y, < 768 px, en flujo debajo del visor (visor con alto propio 70vh/70svh); (4) nuevo `mapa__marcador--invertido` (etiqueta a la izquierda, el punto no se mueve); (5) estado del botón de escena leído de `.escena--texto-oculto .escena__alternar` (sin `aria-pressed`); (6) `100svh` tras cada `100vh` (hero, ilustración, botón sticky, apertura, capítulos, hilo, visor); (7) hover y active en `.cabecera__menu-boton`; (8) shorthand `inset` donde no cambia el resultado.
- [completada] Re-verificación: 95,6 % de longitudes relativas (218/228, incl. px de @media), 331/331 selectores con especificidad < 100, 0 problemas reales. Navegador (localhost:5500, sigue abierto): hamburguesa a 880 px, «Comprar» encima del panel, ficha bajo marcadores a 1440, ficha en flujo a 375 sin scroll horizontal, `--invertido` probado añadiendo la clase.
- [completada] Petición del usuario (vía Emma): la frase «En el principio…» es ahora la banda `historia__cabecera` justo bajo la cabecera fija (padding-top = `--alto-cabecera` + 1 rem, sin 100vh). Estilos `historia__cabecera/__frase/__frase-cursiva`; borradas `.escena--apertura …`, `.escena__frase*`, `.escena__texto`. Al pulsar «La Historia» la etiqueta queda a 20–24 px bajo la cabecera (375, 768 y 1440 px); banda de 317–359 px (Figma ≈ 328). Corregido además un desborde de 7 px a 768 px (regla de tableta de la portada eliminada; la portada queda centrada). Métricas: 96,0 % relativas (214/223), 328/328 selectores < 100, sin colores fuera de tokens.
- [completada] Figma v2 (vía Emma): tira `.relato` en flujo a todo el ancho (3 tramos sin costuras), 7 cajas crema posicionadas con `--arriba/--izquierda/--ancho` (Figma desde 768 px; posiciones propias en móvil), velo «de la oscuridad a la luz» en `.relato__tira::after` con `--frente` (sin JS o con reduce-motion: sin velo), ocultar texto igual que las escenas (el cierre queda fuera). Autor: retrato 22 rem con foto `cover`; cuaderno con `cuaderno__imagen` `cover`; `glosario__fuente`; `glosario__termino--destacado`. Mitología sin estado `aria-pressed` (hover/foco/active). Borradas reglas huérfanas (`capitulo*`, `escena__capa`, `escena__hueco*`, `perfil__hueco`, `perfil__pie`, `cuaderno__etiqueta`) y tokens sin uso (`--hueco-ilustracion`, `--interlineado-amplio`); tokens nuevos: `--peso-medio`, `--radio-relato`, `--color-velo-relato`, `--velo-suavizado`, `--color-destacado`, `--crema-oscura`.
- [completada] Verificación: cajas sin solaparse ni salirse a 320, 375, 768, 1024, 1440 y 1920 px; sin scroll horizontal en esos anchos; velo probado escribiendo `--frente` a mano (Maria aún no lo publicaba). 96,1 % de longitudes relativas (219/228), 330/330 selectores < 100, sin colores fuera de tokens.
- [completada] «Textos con el estilo viejo de títulos grandes» (vía Emma): `.relato__texto` = Newsreader crema grande (`--texto-relato` 32–72 px; `--texto-relato-largo` 26–56 px para mezcla/equilibrio/ancestros/cantos), interlineado 0,98, tracking −0,02 em, línea superior al 30 %, velo tinta 72 % con blur + sombra de texto (crema ≥ 5:1 aun sobre blanco). ≥ 768 px: tarjetas de 44 % alternando izq. (4 %) / der. (52 %), equilibrio al centro, `--arriba` del Figma. < 768 px: un fragmento por pantalla (100svh) y la tira sticky detrás que sube con una animación ligada al scroll (`view-timeline` en los fragmentos + `timeline-scope`); sin soporte o con reduce-motion, la tira queda en flujo. Tokens borrados: `--peso-medio`, `--radio-relato`; nuevos: `--texto-relato`, `--texto-relato-largo`, `--tinta-72`, `--color-fondo-relato`, `--color-sombra-texto`.
- [completada] Verificación: sin solapes ni salidas a 768, 1024, 1440 y 1920 px; a 320 y 375 cada título cabe en su pantalla y la tira recorre de 0 a −1.298 px hasta mostrar su final (375 × 812); sin scroll horizontal de 320 a 1920; 95,8 % de longitudes relativas (230/240), 335/335 selectores < 100, sin colores fuera de tokens.
- [completada] Compra real (vía Emma): `autor.css` sin el formulario simulado (borradas `compra__formulario/__grupo/__leyenda/__opciones/__opcion*/__radio/__campo/__etiqueta-campo/__cantidad/__resumen/__total/__enviar/__mensaje`, `:has(:checked)`, `:user-invalid`, regla de 480 px) y token `--color-error`. Estilos nuevos: `compra__ficha/__dato/__termino/__valor` (lista con líneas finas), `compra__precio` (`del` pequeño atenuado + `strong` grande en Newsreader), `compra__precio-nota`, `compra__estado` (punto hueco + texto), `compra__acciones` y `compra__enlace(--secundario)`. 2 columnas desde 1024 px, una en móvil. Probado a 375 y 1440 px sin scroll horizontal; todas las clases existen en el HTML; 96,2 % de longitudes relativas, 100 % de selectores < 100.
- [completada] Textos animados estilo The Boat (bloque «texto» en `layout.css`, contrato de `js/texto.js`): `letras` (máscara por palabra, letras que suben 110 % con giro y desenfoque, easing dramático, `--i` × 20 ms; esperan al telón del cargador), `palabras` (ola letra a letra: sube 0.75 em y se funde; texto.js solo numera letras), `escritura` (opacidad por `--escritos − --i`, la letra recién escrita sube 0.15 em; cursor bloque crema que parpadea con `steps` y se apaga con `texto--escrito`), `descifrar` (cifras tabulares + parpadeo escalonado). Todo bajo `.con-js`; sin JS / reduce-motion no hay nada oculto. Eliminada la antigua entrada `hero-subir` (se pisaba). Tokens: `--escalonado-letra`, `--escalonado-palabra`, `--duracion-cursor`.
- [completada] Zonas del mapa: `mapa__zonas` (fila bajo el visor), `mapa__zona` con `aria-pressed` (activa: muestra llena; inactiva: hueca y nombre atenuado; hover/foco/active), `mapa__zona-muestra`, `mapa__zona-nombre`, `mapa__credito` (11 px, 7:1). Tokens para Maria: `--mapa-zona-resguardo: #e2704f`, `--mapa-zona-parque: #f2b179`.
- [completada] Verificación: 375, 648 y 1440 px sin scroll horizontal; letras, palabras y escritura vistas en el navegador; 96,5 % de longitudes relativas, 100 % de selectores < 100, sin colores fuera de tokens.
- [completada] «El texto actúa lo que cuenta» (bloque `matiz` en `historia.css`): colores por mundo (`--matiz-blanco/-rojo/-azul/-amarillo/-oscuro`; mezcla e intermedio con `color-mix`) que tiñen cada letra al asentarse; gestos ligados al scroll con `--p` por letra (`@property`, a partir de `--escritos` e `--i`): baja, sube, seca (a golpes con `round()`), fluye (`sin()`), junta (pares/impares desde lados opuestos), piensa (se encienden), apaga, desvanece; al terminar (`texto--escrito`) balancea, quiebra y canta, 3 veces y se paran (< 5 s). Banda: «oscuridad» con `texto--visible`. Amplitudes en tokens `--gesto-*`, `--matiz-recorrido`, `--duracion-gesto`, `--repeticiones-gesto`. Cursor por letra (`::after`, sin ocupar ancho; el del final retirado). Fondo de los títulos del relato al 85 % de tinta. `mapa__rotulo` (+ `--resguardo/--parque/--oculto`) con halo del fondo del mapa, sin clics, visible con `mapa--listo`.
- [completada] Verificación: estilos calculados con `--escritos` forzado (color, `--p`, desplazamiento, cursor); captura a 1440 px con «blanco» cayendo y el cursor siguiendo la letra; 0 letras fuera de pantalla y sin scroll horizontal a 375 y 1440 (estado inicial y final); 96,6 % de longitudes relativas, 100 % de selectores < 100, sin colores fuera de tokens.

## Maria

- [completada] Leer maria.agent.md, PLAN.md (contrato técnico, comportamiento JS, mapa, contrato de estados CSS ⇄ JS) e index.html.
- [completada] Añadir en el `<head>` de index.html el script en línea que pone `con-js` y, en la primera visita sin reduce-motion, `con-cargador` (único cambio de HTML permitido).
- [completada] Crear `js/comun.js` (IIFE): menú móvil, cabecera sobre oscuro, scrollspy, revelados, parallax, progreso de página, ocultar texto + tecla T, cursor, magnético, tilt, cargador, diálogos.
- [completada] Crear `js/mapa.js` (módulo): UI sin Three (marcadores, ficha, cronología, respaldo 2D) + relieve 3D del Cocuy con Three.js (curvas de nivel, revelado por eras, halo del cursor, cámara, marcadores proyectados, lectura de coordenadas).
- [completada] Crear `js/compra.js` (IIFE): total con Intl.NumberFormat, validación nativa y mensaje de reserva.
- [completada] Verificar: `node --check` (3 archivos) OK; navegador integrado en http://localhost:5500/: sin errores de JS en consola (solo 404 de inicio/historia/universo/autor.css, aún sin crear por Pedro), mapa 3D visible con `mapa--listo`, lectura «6°24′ N · 72°18′ O · 4.717 m» bajo el puntero, marcadores (aria-pressed, ficha, vuelo de cámara), eras, ocultar texto + tecla T, scrollspy, cabecera sobre oscuro, parallax, diálogo (foco devuelto), menú (Esc, sin-scroll), cargador (sessionStorage), compra (3 × rústica = 78,00 €). No verificado: estética final con el CSS completo, móvil real, respaldo 2D sin WebGL (camino de código revisado pero no forzado).
- [completada] Resumen en mi sección de PLAN.md.
- [completada] Correcciones de la revisión de Kevin (vía Emma):
  1. mapa.js: el 3D arranca solo cuando el mapa está a < 1 pantalla (IntersectionObserver `rootMargin: '100% 0px'`, una vez). El trabajo pesado se trocea con `cederHilo()` (setTimeout 0) entre las fases PNG, malla, alturas, normales y renderizador. Los shaders se compilan con `compileAsync` antes del primer render. Sin render anticipado.
  2. comun.js: con el menú abierto, `inert` en `main`, `.pie` y `.saltar`; se quita al cerrar.
  3. comun.js: el menú se cierra solo a partir de `(min-width: 1024px)`.
  4. comun.js: el botón de escena ya no usa `aria-pressed`; cambian la etiqueta y solo el verbo inicial del `title` único («Ocultar» ↔ «Mostrar»), derivado del `title` original.
  5. comun.js: la tecla T solo actúa con el foco dentro de una `.escena` y sobre esa escena (oyente en la propia escena; WCAG 2.1.4).
  6. mapa.js: marcador oculto → `tabindex="-1"` (se quita al volver); `mapa__marcador--invertido` si `x + offsetWidth > ancho del visor` (en 3D y en el respaldo).
  - Verificado: `node --check` OK; navegador: Three no se descarga al cargar y sí al acercarse (`mapa--listo`, una sola tarea larga de 50 ms en escritorio); inert sí/no; title «Ocultar…» ↔ «Mostrar…» sin aria-pressed; T con foco dentro alterna y fuera no; en 360 px los marcadores fuera de encuadre tienen `--oculto` + `tabindex=-1` y en 856 px Río Cobaría recibe `--invertido`. No medido: Lighthouse móvil tras el cambio.
- [completada] Segunda pasada de Kevin: Río Cobaría quedaba fuera de encuadre a 320 y 375 px.
  - Cambio en mapa.js (`encuadrar()` + `distanciaParaEncuadrar()`):
    - La distancia de la cámara es la mínima a la que los tres marcadores caben en el visor, con un margen de 44 px (punto + deriva).
    - En la vista general, el mínimo es 44 km.
    - Al volar a un marcador, el mínimo es 26 km, sin dejar fuera a los demás.
    - En visores verticales el objetivo se desplaza del centro del relieve al centroide de los marcadores. La interpolación depende de la proporción ancho/alto: centro a partir de 1,2, centroide a 0,6 o menos.
    - Se recalcula al redimensionar. La niebla escala con la distancia.
  - Verificado en el navegador:
    - A 320, 375, 768 y 1440 px, con la cámara inicial y tras volar a cada marcador, los tres son visibles, sin `tabindex` y con su caja dentro del visor (`--invertido` cuando toca).
    - En 1440 px las posiciones coinciden con las de antes: 458/364/633 px frente a 462/363/636 px; tras volar a Kerá, 317 frente a 316. El encuadre de escritorio no cambia.
    - `node --check` OK. Navegador dejado en `preset: "desktop"`; servidor sin tocar.
- [completada] Versión 2 del Figma (relato, mitología, tres mundos):
  - **comun.js:**
    - El bucle rAF escribe `--frente` (0–1) en `.relato` = centro de la pantalla dentro de `.relato__tira`. Solo con la tira en pantalla, solo si cambia y nunca con reduce-motion.
    - El parallax solo recorre escenas que tengan `.escena__capa[data-parallax]` (ahora ninguna; tolerante si se añaden).
    - Ocultar texto y la tecla T funcionan con la escena única `.escena.relato`.
    - Diálogos: `data-termino` lleva el foco y el scroll al `<dt id="termino-…">` y le pone `glosario__termino--destacado`. Al cerrar se quita el destacado y el foco vuelve al botón que abrió (se recuerda por diálogo).
    - El evento `close` llegaba hasta ~1 s tarde en el navegador integrado y pisaba el término recién abierto. Ahora la limpieza es síncrona en el botón de cerrar y en el clic de fondo, idempotente, y el `close` tardío se ignora si el diálogo ya está abierto otra vez.
  - **mapa.js:**
    - Fuera la lógica de eras: la luz sube de 0 a 1 al entrar el mapa en pantalla.
    - Sin marcador activo al cargar: la ficha y la lectura de coordenadas conservan el texto del HTML.
    - Al pulsar un mundo se resalta en el shader su franja de altitud: blanco > 4.600 m, intermedio 3.400–4.600 m, rojo < 3.400 m. Es una interpretación documentada en el código; la franja se asigna por el orden de altitud de los tres marcadores, porque el rojo está a 3.883 m.
  - **Verificado:**
    - `node --check` de los 3 archivos.
    - `--frente` sube con el scroll (0,05 → 0,39 → 0,80).
    - Ocultar texto: la etiqueta y el verbo del `title` cambian; la tecla T funciona con el foco dentro.
    - Los 5 botones de Mitología enfocan y destacan su término, y al cerrar devuelven el foco sin dejar destacado. El clic en el fondo cierra. «Abrir glosario» no destaca nada.
    - Ficha inicial «Colombia / Sierra Nevada del Cocuy / Montaña del origen» con 0 marcadores activos; al pulsar el mundo rojo, la ficha y el `aria-pressed` se actualizan y aparece `mapa--listo`.
    - Shaders compilados aparte en WebGL2 sin errores.
    - Sin errores de JS en consola.
  - **No verificado visualmente:** el velo y el resalte de franja. El panel del navegador quedó oculto y la página no renderiza (rAF bloqueado).
- [completada] Zonas del territorio U’wa y textos animados.
  - **`js/texto.js`** (nuevo, IIFE):
    - Trocea `[data-animar]` en `texto__accesible` + `texto__visual` (palabras y letras con `--i`), conservando los elementos internos.
    - `texto--visible` al entrar en pantalla.
    - `descifrar`: caracteres aleatorios del mismo tipo que se fijan de izquierda a derecha.
    - `escritura`: `--escritos` ligado al scroll, con cursor; `texto--escrito` al acabar y no se borra.
    - Nada con reduce-motion.
  - **`js/mapa.js`:**
    - Terreno `territorio-uwa-terrarium.png` (N 7.15, S 6.05, O −72.56, E −71.79; 85,1 × 121,6 km), exageración 2,2.
    - La vista general encuadra las 4 esquinas del territorio y los marcadores; el vuelo a un marcador sigue acercándose.
    - Curvas cada 200/1.000 m, con las finas atenuadas por densidad (`fwidth`); niebla y radio del halo (2–6 km) escalan con la distancia.
    - Zonas de `zonas-uwa.json` rasterizadas en una máscara 800 × 1150: datos nítidos para la CPU y textura difuminada para contornos de grosor fijo.
    - **Resguardo protagonista:** relleno 0,3, contorno ≈ 3 px con brillo y curvas teñidas por dentro. Se dibuja después de la niebla y de la franja del mundo, así que no se apaga; entra en 1,5 s.
    - Parque: relleno 0,14 y contorno ≈ 1,5 px.
    - Botones `[data-mapa-zona]` con transición; sin WebGL solo cambian `aria-pressed`.
    - Lectura bajo el puntero: « · Resguardo Unido U’wa» / « · PNN El Cocuy».
    - Rótulos `[data-mapa-rotulo]` proyectados en un punto interior (el del resguardo, fuera del solape), con `mapa__rotulo--oculto` si la zona está atenuada, fuera de encuadre o chocando con un marcador.
  - **Verificado:**
    - `node --check` de comun, texto y mapa (compra.js ya no existe ni está enlazado).
    - Chrome headless (SwiftShader) a 1440 × 900: `mapa--listo`, sin errores.
    - Resguardo medido en píxeles: dentro (129, 88, 65), luminosidad 0,38; relieve de fuera (84, 66, 53), luminosidad 0,27. Activo frente a atenuado, dentro de la zona: (131, 92, 70) frente a (116, 89, 68); cambian 53.810 px, el 11,8 % del canvas.
    - Con un mundo seleccionado, el contorno del resguardo sigue visible.
    - Lecturas: «6°55′ N · 72°14′ O · 1.571 m · Resguardo Unido U’wa», «6°29′ N · 72°10′ O · 4.235 m · PNN El Cocuy».
    - En el navegador integrado: 25 textos troceados, h1 con texto accesible «Mundo U’wa», la escritura llega a 138/151 letras con el scroll, «Ocultar texto» sigue funcionando.
  - **No verificado:** el descifrado a ojo (el panel integrado da ~1 fotograma/s); móvil.
  - **Pendiente para otros:**
    - Tono del parque (#f2b179 = color de las curvas iluminadas: no se distingue). Ver informe.
    - En la vista general los tres marcadores se solapan.
    - La ficha superpuesta tapa un marcador en el vuelo.
  - `cocuy-terrarium.png` ya no se usa en el código.
- [completada] Ajuste del encuadre y de las franjas (`js/mapa.js`).
  - **Vista general:** encuadra las dos zonas (vértices del JSON), ya no las 4 esquinas del terreno.
    - Se prueba cada zona libre del canvas que deja la ficha superpuesta (encima, a la derecha, debajo) y se queda la que permite acercarse más.
    - La imagen se centra allí con `camera.setViewOffset`, desplazamiento suavizado.
    - Márgenes de 24 px, y 60 px arriba por la lectura y la leyenda.
    - Elevación de la cámara: 62°.
    - En móvil (ficha debajo) las zonas llenan el ancho.
  - **Franjas por altitud absoluta:** blanco > 4.000 m, intermedio 1.200–4.000 m, rojo < 1.200 m. Fuera el reparto por orden.
  - **Choques de etiquetas:** se miden con las cajas reales del DOM al empezar cada fotograma (sin reflujos forzados), así no dependen de cómo ancle el CSS.
  - **Marcadores:** se invierten solo si la etiqueta no cabe a la derecha y a la izquierda hay más sitio.
  - **Verificado en Chrome headless:**
    - A 1440 × 900 y 375 × 812 (con emulación real de dispositivo), sin y con un mundo seleccionado: 0 solapes entre marcadores, rótulos y ficha; los 3 marcadores visibles.
    - Capturas `final-1440.png`, `final-1440-mundo.png`, `final-375.png` y `final-375-mundo.png` en la carpeta scratchpad `cap/`.
  - **Queda:** a 375 px las etiquetas de los mundos (~230 px) no caben a ningún lado de un punto cercano al centro de un visor de 335 px y se cortan unos 10–25 px (blanco a la derecha, intermedio a la izquierda). Es cosa de CSS: limitar el ancho o permitir dos líneas en `.mapa__nombre` en pantallas estrechas.

## Kevin

## Kevin

- [completada] Leer kevin.agent.md, PLAN.md, TASK.md, index.html, css/ y js/ (solo revisión: no se editan index.html, css/ ni js/).
- [completada] Medir con scripts: unidades relativas (99,6 %), especificidad (0/292 ≥ 100), `!important`/`transition: all`/colores/z-index (0), clases con números (0), enlaces (14/14 con href y title), imágenes, `br`/`hr`/`on*` (0), `defer`/`module`, `preconnect`, OG, favicon, h1 único y jerarquía.
- [completada] Navegador integrado (http://localhost:5500/) a 320/375/768/900/1024/1440/1920: sin scroll horizontal; «Ocultar texto» OK en las 3 escenas (clic y tecla T); foco visible; menú móvil (Esc OK, foco se escapa); glosario (foco y Esc OK); mapa 3D (marcadores, eras, teclado); formulario (total, validación, mensaje). No probado: dispositivo físico, sin JS, reduce-motion real.
- [completada] Lighthouse CLI (Chrome headless): móvil 66/100/96/100; escritorio 96/100/96/100 (rend./acc./BP/SEO).
- [completada] Informe en mi sección de PLAN.md y lista priorizada de fallos por agente para Emma (entregada en el informe final, no en archivo aparte).
- [completada] Segunda pasada tras las correcciones: Lighthouse móvil 95/100/100/100 y escritorio 97/100/100/100; Tab con menú abierto (375) contenido; nav 768/880/1024; mapa 320/375/1440; botón de escena y tecla T; scripts CSS/HTML y `node --check` sin fallos nuevos.
- [completada] Río Cobaría fuera del encuadre inicial en 320/375 px: corregido por Maria (encuadre según la proporción del visor); Emma comprobó a 375 px que los tres marcadores se ven.
- [bloqueada] `og:url`/`og:image` absolutas: depende del dominio de publicación.

- [completada] Emma (integración, 21/12/2026): `texto.js` termina con las últimas letras asentadas; respaldo del mapa con las zonas reales en SVG; marcadores por altitud real; parque en salvia y rótulo del resguardo en crema; `?v=` en CSS/JS contra la caché; etiquetas del mapa en dos líneas en móvil. Visto a 1440 y 375 px, sin errores en consola. Sin repetir: Lighthouse.
- [completada] Emma (21/12/2026): animaciones ligadas al scroll y reversibles, motor de texto aligerado y mapa de Colombia en escritorio (detalle y mediciones en PLAN.md). Sin repetir: Lighthouse.
