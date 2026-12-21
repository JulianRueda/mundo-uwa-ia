/* ==========================================================================
   js/texto.js — Animaciones ligadas al scroll, con vuelta atrás
   ==========================================================================
   Script clásico (defer, cargado ANTES de comun.js) en una IIFE con
   'use strict': no crea variables globales ni depende de otros scripts.

   IDEA: nada se dispara «una vez». Cada bloque tiene un avance de 0 a 1 que
   depende de su posición en pantalla: al bajar se compone y al subir se
   deshace, letra a letra.

   Qué anima:
     - [data-animar="letras|palabras|escritura|descifrar"]: textos.
     - [data-revelar]: sus hijos directos, escalonados.

   Cómo funciona:
     1. El texto se duplica: span.texto__accesible (entero, para lectores de
        pantalla) y span.texto__visual[aria-hidden] troceado en palabras y
        letras. Los elementos internos (cursivas, matices, <cite>…) se conservan.
     2. En cada fotograma, el avance real persigue suavemente al que marca el
        scroll (así un golpe de rueda no se nota como un salto).
     3. Cada pieza (letra, palabra o hijo) recibe su propio --p (0–1). Solo se
        escriben las piezas que están en movimiento, nunca todo el texto: es lo
        que mantiene la animación fluida. El CSS decide qué hacer con --p.
     4. Tras escribirse un texto, sus palabras con gesto propio (balancea,
        quiebra, canta, apaga) reciben --despues (0–1), también según el scroll.

   Los textos de la primera pantalla (hero) no pueden depender del scroll para
   aparecer: entran solos y se deshacen al salir por arriba.
   Ritmo ajustable en css/tokens.css: --recorrido-* y --suavizado-scroll.
   Con prefers-reduced-motion (o sin JS) no se trocea nada: el texto se ve tal cual.
   ========================================================================== */
(() => {
  'use strict';

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const raiz = document.documentElement;
  const TIPOS = ['letras', 'palabras', 'escritura', 'descifrar'];
  const CON_DESPUES = '.matiz--balancea, .matiz--quiebra, .matiz--canta, .matiz--apaga';
  const SUAVIZADO_HERO = 280; // ms: la entrada del hero va con el tiempo, más pausada

  const limitar = (valor, minimo, maximo) => Math.min(Math.max(valor, minimo), maximo);
  const estilos = getComputedStyle(raiz);
  /** Lee un número de tokens.css (o usa el valor por defecto). */
  const token = (nombre, porDefecto) => Number.parseFloat(estilos.getPropertyValue(nombre)) || porDefecto;
  const SUAVIZADO = token('--suavizado-scroll', 110);

  const crearSpan = (clase) => {
    const span = document.createElement('span');
    span.className = clase;
    return span;
  };

  /** Trocea un texto y devuelve sus piezas en orden de lectura: letras, o
      palabras enteras en los párrafos (muchas menos piezas, igual de legible). */
  const trocear = (elemento, porPalabras) => {
    const accesible = crearSpan('texto__accesible visualmente-oculto');
    accesible.textContent = elemento.textContent.replace(/\s+/g, ' ').trim();
    const visual = crearSpan('texto__visual');
    visual.setAttribute('aria-hidden', 'true');
    visual.append(...elemento.childNodes);

    const piezas = [];
    const procesar = (nodo) => {
      [...nodo.childNodes].forEach((hijo) => {
        if (hijo.nodeType === Node.ELEMENT_NODE) procesar(hijo);
        if (hijo.nodeType !== Node.TEXT_NODE) return;
        const fragmento = document.createDocumentFragment();
        hijo.textContent.split(/(\s+)/).forEach((trozo) => {
          if (!trozo) return;
          if (/^\s+$/.test(trozo)) {
            fragmento.append(' '); // fuera de la palabra: permite partir línea
            return;
          }
          const palabra = crearSpan('texto__palabra');
          if (porPalabras) {
            palabra.textContent = trozo;
            piezas.push(palabra);
          } else {
            for (const caracter of trozo) {
              const letra = crearSpan('texto__letra');
              letra.textContent = caracter;
              letra.style.setProperty('--i', String(piezas.length));
              piezas.push(letra);
              palabra.append(letra);
            }
          }
          fragmento.append(palabra);
        });
        hijo.replaceWith(fragmento);
      });
    };
    procesar(visual);
    elemento.append(accesible, visual);
    return piezas;
  };

  /* ------------------------------------------------------------------------
     Descifrar: las letras que se están moviendo muestran un carácter al azar.
     ------------------------------------------------------------------------ */
  const JUEGOS = [
    [/\p{Lu}/u, 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'],
    [/\p{Ll}/u, 'abcdefghijklmnñopqrstuvwxyz'],
    [/\p{Nd}/u, '0123456789']
  ];
  const alAzar = (caracter) => {
    const juego = JUEGOS.find(([patron]) => patron.test(caracter))?.[1];
    return juego ? juego[Math.floor(Math.random() * juego.length)] : caracter;
  };

  /* ------------------------------------------------------------------------
     Bloques animados
     ------------------------------------------------------------------------ */
  const raizHero = document.querySelector('.hero');
  const bloques = [];

  const registrar = (elemento, piezas, recorrido, tipo) => {
    if (!piezas.length) return;
    piezas.forEach((pieza) => pieza.style.setProperty('--p', '0'));
    bloques.push({
      elemento,
      piezas,
      recorrido, // cuántas piezas se mueven a la vez
      tipo,
      finales: tipo === 'descifrar' ? piezas.map((pieza) => pieza.textContent) : null,
      gestos: tipo === 'revelar' ? [] : [...elemento.querySelectorAll(CON_DESPUES)],
      avance: 0,
      cabeza: 0,     // hasta qué pieza ha llegado el avance
      despues: 0,
      cursor: null,
      // Solapa la primera pantalla sin haber bajado: es del hero.
      hero: elemento.getBoundingClientRect().top + window.scrollY < window.innerHeight * 0.9
    });
  };

  document.querySelectorAll('[data-animar]').forEach((elemento) => {
    const tipo = elemento.dataset.animar;
    if (!TIPOS.includes(tipo)) {
      console.warn(`[texto.js] data-animar="${tipo}" no es válido (usa ${TIPOS.join(', ')}).`, elemento);
      return;
    }
    const piezas = trocear(elemento, tipo === 'palabras');
    elemento.classList.add('texto', `texto--${tipo}`);
    registrar(elemento, piezas, token(`--recorrido-${tipo}`, 8), tipo);
  });
  document.querySelectorAll('[data-revelar]').forEach((elemento) => {
    registrar(elemento, [...elemento.children], token('--recorrido-revelar', 2), 'revelar');
  });
  if (!bloques.length) return;

  /** Avance (0–1) y «después» (0–1) que pide el scroll para un bloque. */
  const medir = (bloque, alto, scrollMaximo) => {
    const caja = bloque.elemento.getBoundingClientRect();
    if (bloque.hero) {
      if (raiz.classList.contains('con-cargador') && !document.querySelector('.cargador--saliendo')) return [0, 0];
      // Hero fijo (js/libro.js): los textos se deshacen al empezar a abrirse el
      // libro; el título no, porque «Mundo» y «U’wa» acompañan al libro.
      if (raizHero?.classList.contains('hero--animado') && window.matchMedia('(min-width: 1024px)').matches) {
        if (bloque.elemento.matches('.hero__titulo')) return [1, 0];
        const h = raizHero.getBoundingClientRect();
        return [1 - limitar((-h.top / (h.height - alto) - 0.01) / 0.2, 0, 1), 0];
      }
      // Entero en reposo (aunque esté muy arriba) y deshecho al salir por arriba.
      const salida = alto * 0.06;
      const entero = Math.min(caja.bottom + window.scrollY, alto * 0.26);
      return [limitar((caja.bottom - salida) / Math.max(entero - salida, 1), 0, 1), 0];
    }
    const scroll = window.scrollY;
    const arriba = caja.top + scroll;
    const abajo = caja.bottom + scroll;
    // Empieza al asomar por abajo; termina con el bloque ya bien dentro de la
    // pantalla (o al final de la página, si no se puede bajar más).
    const fin = Math.min(Math.max(arriba - alto * 0.42, abajo - alto * 0.85), scrollMaximo);
    const inicio = Math.min(arriba - alto * 0.94, fin - alto * 0.2);
    return [
      limitar((scroll - inicio) / (fin - inicio), 0, 1),
      limitar((scroll - fin) / (alto * 0.34), 0, 1)
    ];
  };

  /** Coloca las piezas de un bloque según su avance. Solo escribe las que cambian. */
  const pintar = (bloque) => {
    const { piezas, recorrido, tipo } = bloque;
    const total = piezas.length;
    const cabeza = bloque.avance * (total + recorrido);
    const desde = Math.max(0, Math.floor(Math.min(cabeza, bloque.cabeza) - recorrido));
    const hasta = Math.min(total - 1, Math.ceil(Math.max(cabeza, bloque.cabeza)));
    for (let i = desde; i <= hasta; i += 1) {
      const lineal = limitar((cabeza - i) / recorrido, 0, 1);
      const p = 1 - (1 - lineal) ** 3; // llega rápido y se posa despacio
      piezas[i].style.setProperty('--p', p.toFixed(3));
      if (bloque.finales) {
        const caracter = lineal > 0 && lineal < 1 ? alAzar(bloque.finales[i]) : bloque.finales[i];
        if (piezas[i].textContent !== caracter) piezas[i].textContent = caracter;
      }
    }
    bloque.cabeza = cabeza;

    if (tipo === 'escritura') { // el cursor acompaña a la última letra escrita
      const actual = cabeza > 0 && cabeza < total ? piezas[Math.floor(cabeza)] : null;
      if (actual !== bloque.cursor) {
        bloque.cursor?.classList.remove('texto__letra--cursor');
        actual?.classList.add('texto__letra--cursor');
        bloque.cursor = actual;
      }
    }
  };

  /* ------------------------------------------------------------------------
     Bucle único: persigue al scroll y se detiene cuando todo ha llegado.
     ------------------------------------------------------------------------ */
  let enMarcha = false;
  let ultimo = 0;

  const fotograma = (ahora) => {
    const dt = Math.min(ahora - ultimo, 64);
    ultimo = ahora;
    const alto = window.innerHeight;
    const scrollMaximo = raiz.scrollHeight - alto;
    let falta = raiz.classList.contains('con-cargador'); // esperando al telón

    const destinos = bloques.map((bloque) => medir(bloque, alto, scrollMaximo)); // lecturas juntas
    bloques.forEach((bloque, n) => { // y después las escrituras
      const [avance, despues] = destinos[n];
      const paso = 1 - Math.exp(-dt / (bloque.hero ? SUAVIZADO_HERO : SUAVIZADO));
      // Persigue al destino: rápido lejos, suave cerca y con un mínimo para no eternizar el final.
      const acercar = (actual, destino) => {
        const resto = destino - actual;
        const avanceMinimo = Math.max(Math.abs(resto) * paso, dt / 2500);
        return Math.abs(resto) <= avanceMinimo ? destino : actual + Math.sign(resto) * avanceMinimo;
      };
      if (bloque.avance !== avance) {
        bloque.avance = acercar(bloque.avance, avance);
        if (bloque.avance !== avance) falta = true;
        pintar(bloque);
      }
      if (bloque.despues !== despues && bloque.gestos.length) {
        bloque.despues = acercar(bloque.despues, despues);
        if (bloque.despues !== despues) falta = true;
        bloque.gestos.forEach((gesto) => gesto.style.setProperty('--despues', bloque.despues.toFixed(3)));
      }
    });

    enMarcha = falta;
    if (falta) window.requestAnimationFrame(fotograma);
  };

  const arrancar = () => {
    if (enMarcha) return;
    enMarcha = true;
    ultimo = performance.now();
    window.requestAnimationFrame(fotograma);
  };

  window.addEventListener('scroll', arrancar, { passive: true });
  window.addEventListener('resize', arrancar, { passive: true });
  window.addEventListener('load', arrancar); // las imágenes ya ocupan su sitio
  arrancar();
})();
