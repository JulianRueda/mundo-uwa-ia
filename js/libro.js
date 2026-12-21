/* ==========================================================================
   js/libro.js — El libro del hero se abre con el scroll (y se cierra al subir)
   ==========================================================================
   Script clásico (defer) en una IIFE con 'use strict'.

   ESCRITORIO (≥ 1024 px): .hero mide varias pantallas y .hero__escenario se
   queda fijo (sticky). El recorrido se reparte en tres fases:
     1. centrar: el libro va al centro; «Mundo» y «U’wa», a sus lados.
     2. abrir:   giran la tapa (páginas 1 y 2) y la hoja (3 y 4) sobre el lomo.
     3. entrar:  la página derecha crece hasta llenar la pantalla y se hace de
                 noche: empalma con la banda oscura de #historia.
   MÓVIL Y TABLETA: el hero no se fija; el libro se abre al pasar por la pantalla.

   Solo escribe translate, scale, transform y opacity (no recoloca la página).
   Los textos del hero los deshace js/texto.js. Con prefers-reduced-motion o
   sin JS no se activa nada: queda la portada quieta.
   ========================================================================== */
(() => {
  'use strict';

  const hero = document.querySelector('.hero');
  const libro = hero?.querySelector('[data-libro]');
  if (!libro) {
    console.warn('[libro.js] No se encuentra [data-libro] dentro de .hero.');
    return;
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const tomo = libro.querySelector('.hero__tomo');
  const capas = [...libro.querySelectorAll('[data-hoja]')]; // tapa y hojas, de fuera adentro
  const marcos = libro.querySelectorAll('.hero__marco');
  const lineas = [...hero.querySelectorAll('.hero__titulo-linea')];
  const entrada = hero.querySelector('.hero__entrada');
  const inicio = hero.querySelector('.hero__inicio');
  const noche = hero.querySelector('.hero__noche');
  const escritorio = window.matchMedia('(min-width: 1024px)');

  const INCLINACION = -2.9;   // grados de la portada en reposo (Figma)
  const ANCHO_ABIERTO = 0.46; // parte del ancho de pantalla que ocupa el libro abierto
  const ASOMAR = 16;          // grados que se entreabre al pasar el puntero
  const SUAVIZADO = Number.parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue('--suavizado-scroll')
  ) || 110;

  const limitar = (valor, minimo, maximo) => Math.min(Math.max(valor, minimo), maximo);
  const mezclar = (a, b, t) => a + (b - a) * t;
  /** Progreso 0–1 de un tramo del recorrido, con arranque y frenada suaves. */
  const tramo = (valor, desde, hasta) => {
    const t = limitar((valor - desde) / (hasta - desde), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const tramoLineal = (valor, desde, hasta) => limitar((valor - desde) / (hasta - desde), 0, 1);

  let medidas = null;
  let avance = 0;
  let asomo = 0;
  let asomoDestino = 0;
  let enMarcha = false;
  let ultimo = 0;

  /** Mide las posiciones de reposo (sin los desplazamientos de la animación). */
  const medir = () => {
    [libro, ...lineas].forEach((elemento) => { elemento.style.translate = ''; elemento.style.scale = ''; });
    const base = hero.querySelector('.hero__escenario').getBoundingClientRect();
    const ancho = libro.offsetWidth;
    const alto = libro.offsetHeight;
    let x = 0;
    let y = 0;
    for (let nodo = libro; nodo && !nodo.matches('.hero__escenario'); nodo = nodo.offsetParent) {
      x += nodo.offsetLeft;
      y += nodo.offsetTop;
    }
    const ventana = { ancho: document.documentElement.clientWidth, alto: window.innerHeight };
    const abierto = Math.min(1, (ventana.ancho * ANCHO_ABIERTO) / (ancho * 2));
    const lado = (ventana.ancho - ancho * 2 * abierto) / 2; // hueco a cada lado del libro abierto

    medidas = {
      ventana, ancho, abierto,
      alCentroX: ventana.ancho / 2 - (x + ancho / 2),
      alCentroY: ventana.alto / 2 - (y + alto / 2),
      lleno: Math.max(ventana.ancho / ancho, ventana.alto / alto) * 1.2,
      palabras: lineas.map((linea, n) => {
        const rango = document.createRange();
        rango.selectNodeContents(linea);
        const caja = rango.getBoundingClientRect();
        const escala = Math.min(1, (lado * 0.84) / caja.width);
        const centroX = n === 0 ? lado / 2 : ventana.ancho - lado / 2;
        const centroY = ventana.alto * (n === 0 ? 0.4 : 0.64);
        return {
          escala,
          // la línea escala desde su esquina superior izquierda
          origenX: caja.left - linea.getBoundingClientRect().left,
          x: centroX - (caja.width * escala) / 2 - (caja.left - base.left),
          y: centroY - (caja.height * escala) / 2 - (caja.top - base.top)
        };
      })
    };
  };

  /** Avance 0–1 que pide el scroll. */
  const destino = () => {
    const caja = hero.getBoundingClientRect();
    if (escritorio.matches) return limitar(-caja.top / (caja.height - window.innerHeight), 0, 1);
    const suyo = libro.getBoundingClientRect();
    const centro = (suyo.top + suyo.bottom) / 2 / window.innerHeight;
    // Empieza con el libro a dos tercios de la pantalla, o en su reposo si ya está más arriba.
    const inicioApertura = Math.min(0.66, centro + window.scrollY / window.innerHeight);
    return limitar((inicioApertura - centro) / 0.26, 0, 1);
  };

  /** Gira tapa y hojas; la hoja espera a que se vean las páginas 1 y 2. */
  const girar = (abrir, grados) => {
    capas.forEach((capa, n) => {
      const propio = tramo(abrir, n * 0.52, 0.48 + n * 0.52);
      const angulo = propio * grados + (1 - propio) * asomo * (1 - n * 0.35);
      capa.style.transform = `rotateY(${-angulo.toFixed(2)}deg) translateZ(${capas.length - n}px)`;
    });
  };

  const pintar = () => {
    const m = medidas;
    if (!escritorio.matches) {
      const abrir = tramo(avance, 0, 1);
      girar(avance, 116); // sin girar del todo: abierto a 180° no cabría a lo ancho
      libro.style.translate = `${(m.ancho * 0.13 * abrir).toFixed(1)}px 0`;
      libro.style.scale = mezclar(1, 0.8, abrir).toFixed(4);
      return;
    }
    const centrar = tramo(avance, 0.02, 0.36);
    const abrir = tramoLineal(avance, 0.22, 0.7);
    const entrar = tramo(avance, 0.74, 1);

    const reposo = mezclar(1, m.abierto, centrar);
    const escala = reposo * (m.lleno / reposo) ** entrar; // crecimiento constante a la vista
    // Abierto, se corre media página para que el lomo quede en el centro.
    const lomo = (m.ancho * m.abierto * 0.5) * tramo(abrir, 0, 0.48) * (1 - entrar);
    libro.style.translate = `${(m.alCentroX * centrar + lomo).toFixed(1)}px ${(m.alCentroY * centrar).toFixed(1)}px`;
    libro.style.scale = escala.toFixed(4);
    tomo.style.rotate = `${(INCLINACION * (1 - centrar)).toFixed(2)}deg`;
    girar(abrir, 180);

    marcos.forEach((marco) => { marco.style.opacity = (1 - tramo(avance, 0, 0.2)).toFixed(3); });
    entrada.style.opacity = (1 - tramo(avance, 0.08, 0.24)).toFixed(3); // con su línea lateral
    inicio.style.opacity = (1 - tramo(avance, 0, 0.12)).toFixed(3);
    inicio.style.visibility = avance > 0.12 ? 'hidden' : '';
    noche.style.opacity = tramo(avance, 0.86, 0.98).toFixed(3);

    lineas.forEach((linea, n) => {
      const p = m.palabras[n];
      const fuera = (n === 0 ? -1 : 1) * m.ventana.ancho * 0.5 * entrar;
      linea.style.transformOrigin = `${p.origenX}px 0`;
      linea.style.translate = `${(p.x * centrar + fuera).toFixed(1)}px ${(p.y * centrar).toFixed(1)}px`;
      linea.style.scale = mezclar(1, p.escala, centrar).toFixed(4);
    });
  };

  const fotograma = (ahora) => {
    const paso = 1 - Math.exp(-Math.min(ahora - ultimo, 64) / SUAVIZADO);
    ultimo = ahora;
    const hacia = destino();
    avance = Math.abs(hacia - avance) < 0.0005 ? hacia : avance + (hacia - avance) * paso;
    asomo = Math.abs(asomoDestino - asomo) < 0.05 ? asomoDestino : asomo + (asomoDestino - asomo) * paso * 0.6;
    pintar();
    enMarcha = avance !== hacia || asomo !== asomoDestino;
    if (enMarcha) window.requestAnimationFrame(fotograma);
  };
  const arrancar = () => {
    if (enMarcha || !medidas) return;
    enMarcha = true;
    ultimo = performance.now();
    window.requestAnimationFrame(fotograma);
  };

  /** Quita los estilos en línea (al cambiar entre móvil y escritorio) y vuelve a medir. */
  const preparar = () => {
    [libro, tomo, entrada, inicio, noche, ...capas, ...marcos, ...lineas].forEach((elemento) => elemento.removeAttribute('style'));
    medir();
    pintar();
    arrancar();
  };

  // Las páginas interiores no deben competir con la portada: se piden al primer
  // gesto del visitante o, si no lo hay, un rato después de cargar la web.
  const pedirPaginas = () => hero.classList.add('hero--paginas');
  ['scroll', 'pointermove', 'touchstart', 'keydown'].forEach((gesto) => {
    window.addEventListener(gesto, pedirPaginas, { once: true, passive: true });
  });
  window.addEventListener('load', () => window.setTimeout(pedirPaginas, 4000));

  hero.classList.add('hero--animado'); // el CSS fija el escenario
  document.fonts.ready.then(preparar); // con la fuente final: el ancho de las palabras ya es el bueno
  let anchoAnterior = window.innerWidth;
  window.addEventListener('resize', () => {
    // En móvil la barra del navegador cambia solo el alto: no hace falta volver a medir.
    if (window.innerWidth === anchoAnterior && !escritorio.matches) return;
    anchoAnterior = window.innerWidth;
    preparar();
  }, { passive: true });
  window.addEventListener('scroll', arrancar, { passive: true });
  libro.addEventListener('pointerenter', (evento) => {
    if (evento.pointerType !== 'mouse') return;
    asomoDestino = ASOMAR;
    arrancar();
  });
  libro.addEventListener('pointerleave', () => { asomoDestino = 0; arrancar(); });
})();
