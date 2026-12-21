/* ==========================================================================
   js/comun.js — Comportamiento común de la landing «Mundo U’wa»
   ==========================================================================
   Script clásico (se carga con defer) encapsulado en una IIFE con
   'use strict': no crea variables globales.

   Regla del proyecto: el JS solo cambia CLASES en contenedores o CUSTOM
   PROPERTIES (--algo); el aspecto lo decide el CSS (ver «Contrato de estados
   CSS ⇄ JS» en PLAN.md). Cada módulo comprueba que sus elementos existen y,
   si falta algo esencial, avisa con console.warn y no hace nada más.

   Módulos (en el orden en que se inician, al final del archivo):
     1. Menú móvil ........... cabecera--menu-abierto, aria-expanded, html.sin-scroll, inert
     2. Bucle de scroll ...... html --progreso-pagina, cabecera--sobre-oscuro,
                               scrollspy (aria-current="true"), parallax (--progreso)
     3. Revelados ............ están en js/texto.js (ligados al scroll)
     4. Escenas .............. escena--texto-oculto, texto y title del botón, tecla T (foco dentro)
     5. Cursor ............... div.cursor, cursor--visible, cursor--sobre-enlace
     6. Magnético ............ --magnetico-x / --magnetico-y en [data-magnetico]
     7. Inclinación .......... --inclinar-x / --inclinar-y en [data-inclinar]
     8. Cargador ............. cargador--saliendo y quita html.con-cargador
     9. Diálogos ............. showModal() / close() del <dialog> (glosario) y
                               término destacado (glosario__termino--destacado)
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Utilidades compartidas
     ------------------------------------------------------------------------ */

  /** <html>: aquí viven con-js, con-cargador y sin-scroll. */
  const raiz = document.documentElement;

  /** Consultas de medios que usan varios módulos. Se leen en vivo (.matches). */
  const consultaReducir = window.matchMedia('(prefers-reduced-motion: reduce)');
  const consultaPunteroFino = window.matchMedia('(pointer: fine)');

  /** true si la persona ha pedido reducir el movimiento en su sistema. */
  const movimientoReducido = () => consultaReducir.matches;

  /** true si hay ratón o lápiz (no táctil) y no se pide reducir movimiento. */
  const efectosDePuntero = () => consultaPunteroFino.matches && !movimientoReducido();

  /** Limita un número entre un mínimo y un máximo. */
  const limitar = (valor, minimo, maximo) => Math.min(Math.max(valor, minimo), maximo);

  /** true si el foco está en un campo donde se escribe (no robar la tecla T). */
  const escribiendoEnCampo = (elemento) =>
    elemento instanceof HTMLElement &&
    (elemento.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(elemento.tagName));

  /** Clave de sessionStorage compartida con el script en línea del <head>. */
  const CLAVE_CARGADOR = 'mundo-uwa-cargador';

  /* ------------------------------------------------------------------------
     1. MENÚ MÓVIL
     Botón [data-menu-boton] dentro de .cabecera [data-cabecera].
     - Alterna cabecera--menu-abierto en la cabecera y aria-expanded en el botón.
     - Mientras está abierto, html.sin-scroll bloquea el scroll de la página.
     - Esc cierra y devuelve el foco al botón; pulsar un enlace también cierra.
     - Mientras está abierto, main, .pie y .saltar llevan `inert` (el foco
       no puede salir del menú).
     - Si la ventana crece a escritorio (≥ 1024 px, donde la nav va en línea)
       se cierra solo, para no dejar el scroll bloqueado.
     ------------------------------------------------------------------------ */
  const iniciarMenu = () => {
    const cabecera = document.querySelector('[data-cabecera]');
    const boton = cabecera?.querySelector('[data-menu-boton]');
    if (!cabecera || !boton) {
      console.warn('[comun.js] Menú: falta [data-cabecera] o [data-menu-boton].');
      return;
    }

    // Lo que queda detrás del panel: con el menú abierto se vuelve inerte
    // (ni foco ni clics ni lector de pantalla) para que el foco no se escape.
    const detras = [...document.querySelectorAll('main, .pie, .saltar')];

    /** Abre (true) o cierra (false) el menú y sincroniza clases, ARIA e inert. */
    const ponerAbierto = (abierto) => {
      cabecera.classList.toggle('cabecera--menu-abierto', abierto);
      raiz.classList.toggle('sin-scroll', abierto);
      boton.setAttribute('aria-expanded', String(abierto));
      detras.forEach((elemento) => {
        elemento.inert = abierto;
      });
    };
    const estaAbierto = () => boton.getAttribute('aria-expanded') === 'true';

    boton.addEventListener('click', () => ponerAbierto(!estaAbierto()));

    // Cualquier enlace de la cabecera (nav, marca o «Comprar») cierra el menú.
    cabecera.addEventListener('click', (evento) => {
      if (estaAbierto() && evento.target.closest('a')) ponerAbierto(false);
    });

    document.addEventListener('keydown', (evento) => {
      if (evento.key === 'Escape' && estaAbierto()) {
        ponerAbierto(false);
        boton.focus();
      }
    });

    window.matchMedia('(min-width: 1024px)').addEventListener('change', (consulta) => {
      if (consulta.matches) ponerAbierto(false);
    });
  };

  /* ------------------------------------------------------------------------
     2. BUCLE DE SCROLL (un único requestAnimationFrame para todo)
     Solo trabaja cuando hay scroll o cambio de tamaño (eventos pasivos) y
     solo escribe en el DOM si un valor ha cambiado. En cada fotograma:
       a) --progreso-pagina (0–1) en .hilo → la barra .hilo.
       b) cabecera--sobre-oscuro si el centro de la cabecera está sobre una
          sección [data-tema="oscuro"].
       c) Scrollspy: aria-current="true" en los enlaces de cabecera y pie que
          apuntan a la sección visible (#inicio, #historia, #universo, #autor).
       d) Parallax: --progreso (0–1) en cada .escena visible QUE TENGA capas
          .escena__capa[data-parallax] (hoy no hay ninguna: si se añaden
          ilustraciones con capas, funciona sin tocar nada). Antes, una sola
          vez, copia data-parallax a --velocidad en cada capa.
       d) no se escribe si se pide reducir el movimiento.
     ------------------------------------------------------------------------ */
  const iniciarBucleScroll = () => {
    const hilo = document.querySelector('.hilo');
    const cabecera = document.querySelector('[data-cabecera]');
    const seccionesOscuras = [...document.querySelectorAll('[data-tema="oscuro"]')];
    const escenas = [...document.querySelectorAll('.escena')]
      .filter((escena) => escena.querySelector('.escena__capa[data-parallax]'));

    // Scrollspy: cada sección de la nav con sus enlaces (cabecera + pie).
    const idsSeccion = ['inicio', 'historia', 'universo', 'autor'];
    const espias = idsSeccion
      .map((id) => ({
        seccion: document.getElementById(id),
        enlaces: [...document.querySelectorAll(
          `.cabecera__enlace[href="#${id}"], .pie__enlace[href="#${id}"]`
        )]
      }))
      .filter(({ seccion }) => seccion);
    if (espias.length < idsSeccion.length) {
      console.warn('[comun.js] Scrollspy: falta alguna sección (#inicio, #historia, #universo o #autor).');
    }

    // Parallax: la velocidad de cada capa se copia una sola vez.
    document.querySelectorAll('.escena__capa[data-parallax]').forEach((capa) => {
      const velocidad = Number.parseFloat(capa.dataset.parallax);
      if (Number.isFinite(velocidad)) capa.style.setProperty('--velocidad', String(velocidad));
    });

    // Últimos valores escritos, para no tocar el DOM si nada cambia.
    const anteriores = { pagina: '', oscuro: null, actual: null, escenas: new Map() };
    let pendiente = false;

    /** a) Progreso de lectura de toda la página. */
    const actualizarProgresoPagina = () => {
      const recorrido = raiz.scrollHeight - window.innerHeight;
      const valor = recorrido > 0 ? limitar(window.scrollY / recorrido, 0, 1).toFixed(4) : '0';
      if (valor !== anteriores.pagina) {
        hilo?.style.setProperty('--progreso-pagina', valor); // solo aquí: en <html> recalcularía toda la página
        anteriores.pagina = valor;
      }
    };

    /** b) Cabecera sobre una sección oscura. */
    const actualizarCabecera = () => {
      if (!cabecera) return;
      const caja = cabecera.getBoundingClientRect();
      const centro = (caja.top + caja.bottom) / 2;
      const sobreOscuro = seccionesOscuras.some((seccion) => {
        const r = seccion.getBoundingClientRect();
        return r.top <= centro && r.bottom >= centro;
      });
      if (sobreOscuro !== anteriores.oscuro) {
        cabecera.classList.toggle('cabecera--sobre-oscuro', sobreOscuro);
        anteriores.oscuro = sobreOscuro;
      }
    };

    /** c) Scrollspy: la sección actual es la última cuyo borde superior ha
           pasado del 40 % de la ventana. Al final de la página, la última. */
    const actualizarScrollspy = () => {
      if (!espias.length) return;
      const linea = window.innerHeight * 0.4;
      const alFinal = window.innerHeight + window.scrollY >= raiz.scrollHeight - 2;
      let actual = espias[0];
      espias.forEach((espia) => {
        if (espia.seccion.getBoundingClientRect().top <= linea) actual = espia;
      });
      if (alFinal) actual = espias[espias.length - 1];
      if (actual === anteriores.actual) return;
      espias.forEach(({ enlaces }) => enlaces.forEach((enlace) => enlace.removeAttribute('aria-current')));
      actual.enlaces.forEach((enlace) => enlace.setAttribute('aria-current', 'true'));
      anteriores.actual = actual;
    };

    /** d) Parallax: progreso de cada escena visible (0 entra por abajo, 1 sale por arriba). */
    const actualizarParallax = () => {
      if (movimientoReducido()) return;
      const alto = window.innerHeight;
      escenas.forEach((escena) => {
        const r = escena.getBoundingClientRect();
        if (r.bottom < 0 || r.top > alto) return; // fuera de pantalla: sin trabajo
        const valor = limitar((alto - r.top) / (alto + r.height), 0, 1).toFixed(4);
        if (anteriores.escenas.get(escena) !== valor) {
          escena.style.setProperty('--progreso', valor);
          anteriores.escenas.set(escena, valor);
        }
      });
    };

    /** Un fotograma: todas las lecturas y escrituras juntas. */
    const fotograma = () => {
      pendiente = false;
      actualizarProgresoPagina();
      actualizarCabecera();
      actualizarScrollspy();
      actualizarParallax();
    };

    /** Pide un fotograma si no hay ya uno pedido. */
    const programar = () => {
      if (pendiente) return;
      pendiente = true;
      window.requestAnimationFrame(fotograma);
    };

    window.addEventListener('scroll', programar, { passive: true });
    window.addEventListener('resize', programar, { passive: true });
    window.addEventListener('load', programar); // las imágenes cambian la altura total
    programar();
  };

  /* ------------------------------------------------------------------------
     4. ESCENAS — OCULTAR / MOSTRAR TEXTO
     Botón [data-escena-alternar] → alterna escena--texto-oculto en su .escena
     (el CSS lee esa clase para ocultar el texto y cambiar el icono).
     - El texto visible del botón cambia: «Ocultar texto» ↔ «Mostrar texto»
       (no se usa aria-pressed: la etiqueta ya dice la acción).
     - El title es único por escena y empieza por «Ocultar…»; al alternar solo
       cambia ese verbo inicial («Ocultar» ↔ «Mostrar») y se conserva el resto.
     - Tecla T (WCAG 2.1.4): solo actúa si el foco está DENTRO de una escena,
       y alterna esa escena. Sin modificadores y nunca en campos de texto.
     ------------------------------------------------------------------------ */
  const iniciarEscenas = () => {
    const botones = [...document.querySelectorAll('[data-escena-alternar]')];
    if (!botones.length) return;

    /** Title con el verbo inicial cambiado; si no empieza por «Ocultar», intacto. */
    const tituloSegun = (tituloOriginal, oculto) => {
      if (!tituloOriginal.startsWith('Ocultar')) return tituloOriginal;
      return oculto ? `Mostrar${tituloOriginal.slice('Ocultar'.length)}` : tituloOriginal;
    };

    botones.forEach((boton) => {
      const escena = boton.closest('.escena');
      if (!escena) {
        console.warn('[comun.js] Escenas: un botón [data-escena-alternar] no está dentro de una .escena.', boton);
        return;
      }
      const tituloOriginal = boton.title;   // se guarda una vez: de él se deriva el otro
      const etiqueta = boton.querySelector('.escena__alternar-texto');
      const contenido = escena.querySelector('.escena__contenido');

      /** Alterna el texto de la escena y sincroniza la etiqueta y el title del botón. */
      const alternar = () => {
        const oculto = escena.classList.toggle('escena--texto-oculto');
        if (etiqueta) etiqueta.textContent = oculto ? 'Mostrar texto' : 'Ocultar texto';
        boton.title = tituloSegun(tituloOriginal, oculto);
        // Si el foco estaba en el texto que se oculta, se lleva al botón para no perderlo.
        if (oculto && contenido?.contains(document.activeElement)) boton.focus();
      };

      boton.addEventListener('click', alternar);

      // El oyente está en la escena: solo recibe teclas con el foco dentro de ella.
      escena.addEventListener('keydown', (evento) => {
        if (evento.key.toLowerCase() !== 't' || evento.repeat) return;
        if (evento.ctrlKey || evento.metaKey || evento.altKey) return;
        if (escribiendoEnCampo(evento.target)) return;
        alternar();
      });
    });
  };

  /* ------------------------------------------------------------------------
     5. CURSOR PERSONALIZADO
     Solo con ratón/lápiz ((pointer: fine)) y sin reducir movimiento.
     Crea <div class="cursor" aria-hidden="true"> al final del <body>.
     - cursor--visible mientras el puntero está en la ventana.
     - cursor--sobre-enlace sobre a, button o label (el CSS lo agranda).
     - La posición se escribe en la propiedad CSS individual `translate`
       (así el CSS puede usar `transform` para centrar o escalar el anillo).
       Sigue al puntero con un pequeño retardo suave (interpolación en rAF).
     ------------------------------------------------------------------------ */
  const iniciarCursor = () => {
    if (!efectosDePuntero()) return;

    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    cursor.setAttribute('aria-hidden', 'true');
    document.body.append(cursor);

    const destino = { x: 0, y: 0 };
    const actual = { x: 0, y: 0 };
    let animando = false;

    /** Acerca el anillo al puntero un 25 % por fotograma; se para al llegar. */
    const seguir = () => {
      actual.x += (destino.x - actual.x) * 0.25;
      actual.y += (destino.y - actual.y) * 0.25;
      cursor.style.translate = `${actual.x.toFixed(1)}px ${actual.y.toFixed(1)}px`;
      const cerca = Math.abs(destino.x - actual.x) < 0.1 && Math.abs(destino.y - actual.y) < 0.1;
      animando = !cerca;
      if (animando) window.requestAnimationFrame(seguir);
    };

    document.addEventListener('pointermove', (evento) => {
      if (evento.pointerType === 'touch') return;
      destino.x = evento.clientX;
      destino.y = evento.clientY;
      if (!cursor.classList.contains('cursor--visible')) {
        // Primera aparición: se coloca directamente, sin viajar desde la esquina.
        actual.x = destino.x;
        actual.y = destino.y;
        cursor.classList.add('cursor--visible');
      }
      if (!animando) {
        animando = true;
        window.requestAnimationFrame(seguir);
      }
    }, { passive: true });

    document.addEventListener('pointerover', (evento) => {
      const sobreInteractivo = Boolean(evento.target.closest?.('a, button, label'));
      cursor.classList.toggle('cursor--sobre-enlace', sobreInteractivo);
    });

    raiz.addEventListener('pointerleave', () => cursor.classList.remove('cursor--visible'));
  };

  /* ------------------------------------------------------------------------
     6. EFECTO MAGNÉTICO
     Los elementos [data-magnetico] se desplazan un poco hacia el puntero.
     Escribe --magnetico-x / --magnetico-y (px); el CSS los aplica con
     `translate`. Al salir vuelven a 0. Solo (pointer: fine) y sin reducir
     movimiento.
     ------------------------------------------------------------------------ */
  const iniciarMagnetico = () => {
    if (!efectosDePuntero()) return;
    const FUERZA = 0.3;   // fracción de la distancia al centro
    const MAXIMO = 12;    // px de desplazamiento máximo

    document.querySelectorAll('[data-magnetico]').forEach((elemento) => {
      elemento.addEventListener('pointermove', (evento) => {
        const caja = elemento.getBoundingClientRect();
        const x = limitar((evento.clientX - (caja.left + caja.width / 2)) * FUERZA, -MAXIMO, MAXIMO);
        const y = limitar((evento.clientY - (caja.top + caja.height / 2)) * FUERZA, -MAXIMO, MAXIMO);
        elemento.style.setProperty('--magnetico-x', `${x.toFixed(1)}px`);
        elemento.style.setProperty('--magnetico-y', `${y.toFixed(1)}px`);
      });
      elemento.addEventListener('pointerleave', () => {
        elemento.style.setProperty('--magnetico-x', '0px');
        elemento.style.setProperty('--magnetico-y', '0px');
      });
    });
  };

  /* ------------------------------------------------------------------------
     7. INCLINACIÓN 3D (tilt)
     [data-inclinar] (la portada del hero) gira según la posición del puntero.
     Escribe --inclinar-x (giro horizontal, rotateY) y --inclinar-y (giro
     vertical, rotateX) en grados, máximo ±6°. Al salir vuelven a 0deg.
     ------------------------------------------------------------------------ */
  const iniciarInclinar = () => {
    if (!efectosDePuntero()) return;
    const MAXIMO_GRADOS = 6;

    document.querySelectorAll('[data-inclinar]').forEach((elemento) => {
      elemento.addEventListener('pointermove', (evento) => {
        const caja = elemento.getBoundingClientRect();
        // Posición relativa del puntero: −0,5 (izquierda/arriba) a 0,5 (derecha/abajo).
        const px = limitar((evento.clientX - caja.left) / caja.width - 0.5, -0.5, 0.5);
        const py = limitar((evento.clientY - caja.top) / caja.height - 0.5, -0.5, 0.5);
        elemento.style.setProperty('--inclinar-x', `${(px * 2 * MAXIMO_GRADOS).toFixed(2)}deg`);
        elemento.style.setProperty('--inclinar-y', `${(-py * 2 * MAXIMO_GRADOS).toFixed(2)}deg`);
      });
      elemento.addEventListener('pointerleave', () => {
        elemento.style.setProperty('--inclinar-x', '0deg');
        elemento.style.setProperty('--inclinar-y', '0deg');
      });
    });
  };

  /* ------------------------------------------------------------------------
     8. CARGADOR «De la oscuridad a la luz»
     Solo actúa si el script del <head> puso html.con-cargador (primera visita
     de la sesión y sin reducir movimiento). Tras ~1,4 s, o antes con un clic
     en el cargador o la tecla Esc, añade cargador--saliendo. Cuando termina
     la animación de salida (animationend / transitionend, con un tiempo
     máximo de seguridad) quita con-cargador y guarda la visita en
     sessionStorage para no repetirlo en la sesión.
     ------------------------------------------------------------------------ */
  const iniciarCargador = () => {
    if (!raiz.classList.contains('con-cargador')) return;

    const cargador = document.querySelector('[data-cargador]');
    const terminar = () => {
      raiz.classList.remove('con-cargador');
      try {
        sessionStorage.setItem(CLAVE_CARGADOR, '1');
      } catch (error) {
        console.warn('[comun.js] Cargador: no se pudo guardar la visita en sessionStorage.', error);
      }
    };

    if (!cargador) {
      console.warn('[comun.js] Cargador: falta [data-cargador]; se quita con-cargador.');
      terminar();
      return;
    }

    const ESPERA_MS = 1400;     // tiempo que se ve la frase
    const SEGURIDAD_MS = 1600;  // por si la animación de salida no dispara eventos
    let saliendo = false;

    const salir = () => {
      if (saliendo) return;
      saliendo = true;
      window.clearTimeout(temporizador);
      document.removeEventListener('keydown', alPulsarEsc);

      let hecho = false;
      const alAcabar = () => {
        if (hecho) return;
        hecho = true;
        window.clearTimeout(seguridad);
        terminar();
      };
      cargador.addEventListener('animationend', alAcabar, { once: true });
      cargador.addEventListener('transitionend', alAcabar, { once: true });
      const seguridad = window.setTimeout(alAcabar, SEGURIDAD_MS);
      cargador.classList.add('cargador--saliendo');
    };

    const alPulsarEsc = (evento) => {
      if (evento.key === 'Escape') salir();
    };

    const temporizador = window.setTimeout(salir, ESPERA_MS);
    cargador.addEventListener('click', salir, { once: true });
    document.addEventListener('keydown', alPulsarEsc);
  };

  /* ------------------------------------------------------------------------
     9. DIÁLOGOS (<dialog>, p. ej. el glosario)
     - [data-dialogo-abrir="id"] abre el <dialog id="id"> con showModal().
     - Si además lleva data-termino="x" (botones de «Mitología»), al abrir se
       lleva el foco y el scroll al <dt id="termino-x"> (tiene tabindex="-1")
       y se le añade glosario__termino--destacado (se quita del anterior y al
       cerrar). Sin data-termino («Abrir glosario») se abre arriba.
     - [data-dialogo-cerrar] cierra el diálogo que lo contiene.
     - Clic en el fondo (::backdrop, fuera de la caja) también cierra.
     - Esc cierra de forma nativa. Al cerrar, el foco vuelve al botón que lo
       abrió (se recuerda por diálogo, porque varios botones abren el mismo).
     - La limpieza (quitar el destacado y devolver el foco) se hace en el acto
       en nuestros cierres y, para Esc, en el evento «close». Ese evento puede
       llegar tarde (medido: hasta ~1 s en el navegador integrado), así que es
       idempotente y se ignora si el diálogo ya se ha vuelto a abrir.
     ------------------------------------------------------------------------ */
  const iniciarDialogos = () => {
    const CLASE_DESTACADO = 'glosario__termino--destacado';
    const preparados = new WeakMap(); // diálogo → { abridor, destacado, pendiente }

    /** Quita el destacado y devuelve el foco al abridor (una sola vez por apertura). */
    const limpiar = (estado) => {
      if (!estado.pendiente) return;
      estado.pendiente = false;
      estado.destacado?.classList.remove(CLASE_DESTACADO);
      estado.destacado = null;
      estado.abridor?.focus();
    };

    /** Cierra un diálogo y limpia en el acto (sin esperar al evento «close»). */
    const cerrar = (dialogo) => {
      dialogo.close();
      if (preparados.has(dialogo)) limpiar(preparados.get(dialogo));
    };

    /** Registra una sola vez los oyentes de un diálogo y devuelve su estado. */
    const preparar = (dialogo) => {
      if (preparados.has(dialogo)) return preparados.get(dialogo);
      const estado = { abridor: null, destacado: null, pendiente: false };
      preparados.set(dialogo, estado);

      // Cierre con Esc (u otro cierre nativo). Si llega tarde y el diálogo ya
      // está abierto otra vez, no se toca nada.
      dialogo.addEventListener('close', () => {
        if (!dialogo.open) limpiar(estado);
      });

      // Clic en el fondo: el evento llega al propio <dialog> pero fuera de su caja.
      dialogo.addEventListener('click', (evento) => {
        if (evento.target !== dialogo) return;
        const caja = dialogo.getBoundingClientRect();
        const fuera = evento.clientX < caja.left || evento.clientX > caja.right ||
          evento.clientY < caja.top || evento.clientY > caja.bottom;
        if (fuera) cerrar(dialogo);
      });
      return estado;
    };

    /** Lleva el foco y el scroll a un término del glosario y lo destaca. */
    const destacarTermino = (dialogo, estado, termino) => {
      const objetivo = dialogo.querySelector(`#termino-${CSS.escape(termino)}`);
      if (!objetivo) {
        console.warn(`[comun.js] Diálogos: no existe #termino-${termino} en el diálogo.`);
        return;
      }
      estado.destacado?.classList.remove(CLASE_DESTACADO);
      objetivo.classList.add(CLASE_DESTACADO);
      estado.destacado = objetivo;
      objetivo.focus({ preventScroll: true });
      objetivo.scrollIntoView({ block: 'start', behavior: movimientoReducido() ? 'auto' : 'smooth' });
    };

    document.querySelectorAll('[data-dialogo-abrir]').forEach((abridor) => {
      const dialogo = document.getElementById(abridor.dataset.dialogoAbrir);
      if (!(dialogo instanceof HTMLDialogElement) || typeof dialogo.showModal !== 'function') {
        console.warn(`[comun.js] Diálogos: no hay un <dialog id="${abridor.dataset.dialogoAbrir}"> utilizable.`);
        return;
      }
      const estado = preparar(dialogo);

      abridor.addEventListener('click', () => {
        estado.abridor = abridor;
        estado.pendiente = true;
        if (!dialogo.open) dialogo.showModal();
        if (abridor.dataset.termino) {
          destacarTermino(dialogo, estado, abridor.dataset.termino);
        } else {
          // Sin término: el glosario se abre desde arriba.
          estado.destacado?.classList.remove(CLASE_DESTACADO);
          estado.destacado = null;
          dialogo.scrollTop = 0;
          dialogo.querySelectorAll('*').forEach((hijo) => {
            if (hijo.scrollTop) hijo.scrollTop = 0;
          });
        }
      });
    });

    document.querySelectorAll('[data-dialogo-cerrar]').forEach((cerrador) => {
      cerrador.addEventListener('click', () => {
        const dialogo = cerrador.closest('dialog');
        if (dialogo) cerrar(dialogo);
      });
    });
  };

  /* ------------------------------------------------------------------------
     Arranque: el script es defer, así que el HTML ya está leído.
     ------------------------------------------------------------------------ */
  iniciarCargador();
  iniciarMenu();
  iniciarBucleScroll();
  iniciarEscenas();
  iniciarCursor();
  iniciarMagnetico();
  iniciarInclinar();
  iniciarDialogos();
})();
