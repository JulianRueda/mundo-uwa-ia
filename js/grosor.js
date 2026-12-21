/* ==========================================================================
   js/grosor.js — Las letras engordan al acercar el ratón (fuente variable)
   ==========================================================================
   Script clásico (defer, DESPUÉS de texto.js, que trocea los títulos en
   letras) en una IIFE con 'use strict'.

   Newsreader es una fuente variable: su grosor es un eje continuo, no archivos
   distintos. La letra bajo el puntero llega a --peso-cerca y las vecinas la
   acompañan según la distancia (--alcance-peso). Al alejarse, vuelven solas.

   Una letra más gruesa también es más ancha: se compensa con un margen
   negativo a cada lado, para que ni la palabra ni la línea se muevan.
   Excepción: el título del hero va tan apretado que las letras se montarían;
   ahí la palabra se ensancha (cada línea va sola y no empuja a nadie).

   Solo con ratón y sin «reducir movimiento»: en táctil no hay puntero cercano.
   ========================================================================== */
(() => {
  'use strict';

  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  // Con «reducir movimiento» texto.js no trocea los títulos: no hay letras.
  const textos = document.querySelectorAll('.texto--letras, .texto--escritura');
  if (!textos.length) return;

  const estilos = getComputedStyle(document.documentElement);
  const token = (nombre, porDefecto) => Number.parseFloat(estilos.getPropertyValue(nombre)) || porDefecto;
  const PESO_CERCA = token('--peso-cerca', 760);
  const ALCANCE = token('--alcance-peso', 1.3); // en tamaños de letra
  const SUAVIZADO = 90; // ms

  const puntero = { x: 0, y: 0 };
  const activos = new Set(); // textos con el puntero encima o volviendo a su grosor
  let enMarcha = false;
  let ultimo = 0;

  /** Mide, una vez por texto, cuánto se ensancha cada letra (en em). */
  const preparar = (elemento) => {
    const letras = [...elemento.querySelectorAll('.texto__letra')];
    const libre = elemento.matches('.hero__titulo');
    const tamano = Number.parseFloat(getComputedStyle(letras[0]).fontSize);
    const base = Number.parseFloat(getComputedStyle(letras[0]).fontWeight);
    const anchos = () => letras.map((letra) => letra.offsetWidth && Number.parseFloat(getComputedStyle(letra).width));
    const normal = anchos();
    letras.forEach((letra) => { letra.style.fontWeight = PESO_CERCA; });
    const grueso = anchos();
    letras.forEach((letra) => { letra.style.fontWeight = ''; });
    return {
      base,
      dentro: false,
      letras: letras.map((nodo, n) => ({ nodo, nivel: 0, extra: libre ? 0 : (grueso[n] - normal[n]) / tamano }))
    };
  };

  const fotograma = (ahora) => {
    const paso = 1 - Math.exp(-Math.min(ahora - ultimo, 64) / SUAVIZADO);
    ultimo = ahora;
    activos.forEach((texto) => {
      // Primero todas las lecturas y después las escrituras.
      const destinos = texto.letras.map(({ nodo }) => {
        if (!texto.dentro) return 0;
        const caja = nodo.getBoundingClientRect();
        const radio = caja.height * ALCANCE;
        const lejos = Math.hypot(puntero.x - (caja.left + caja.right) / 2, puntero.y - (caja.top + caja.bottom) / 2);
        const cerca = Math.max(0, 1 - lejos / radio);
        return cerca * cerca * (3 - 2 * cerca);
      });
      let quieto = true;
      texto.letras.forEach((letra, n) => {
        const resto = destinos[n] - letra.nivel;
        if (resto === 0) return;
        letra.nivel = Math.abs(resto) < 0.004 ? destinos[n] : letra.nivel + resto * paso;
        if (letra.nivel !== destinos[n]) quieto = false;
        const { style } = letra.nodo;
        style.fontWeight = letra.nivel ? Math.round(texto.base + (PESO_CERCA - texto.base) * letra.nivel) : '';
        style.marginInline = letra.nivel ? `${(-letra.extra * letra.nivel / 2).toFixed(4)}em` : '';
      });
      if (quieto) activos.delete(texto);
    });
    enMarcha = activos.size > 0;
    if (enMarcha) window.requestAnimationFrame(fotograma);
  };

  const arrancar = (texto) => {
    activos.add(texto);
    if (enMarcha) return;
    enMarcha = true;
    ultimo = performance.now();
    window.requestAnimationFrame(fotograma);
  };

  document.fonts.ready.then(() => textos.forEach((elemento) => {
    let texto = null;
    const mover = (evento) => {
      if (evento.pointerType !== 'mouse') return;
      texto ??= preparar(elemento);
      texto.dentro = true;
      puntero.x = evento.clientX;
      puntero.y = evento.clientY;
      arrancar(texto);
    };
    elemento.addEventListener('pointerenter', mover);
    elemento.addEventListener('pointermove', mover);
    elemento.addEventListener('pointerleave', () => {
      if (!texto) return;
      texto.dentro = false;
      arrancar(texto);
    });
  }));
})();
