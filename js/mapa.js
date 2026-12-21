/* ==========================================================================
   js/mapa.js — Mapa 3D de la Sierra Nevada del Cocuy (estilo gokyo.lu)
   ==========================================================================
   Módulo ES (type="module": ya es estricto y no crea globales).

   Se construye en DOS capas para que la sección funcione siempre:

   1. UI sin Three.js (siempre):
      - Marcadores [data-mapa-marcador] = los tres mundos del relato. Al cargar
        no hay ninguno activo y la ficha muestra la sierra (texto del HTML); al
        pulsar uno: mapa__marcador--activo + aria-pressed solo en él, y la ficha
        [data-ficha-titulo]/[data-ficha-texto] con su título y descripción.
      (La barra «Mitología» abre el glosario: eso lo hace comun.js.)
      - Modo respaldo: coloca los marcadores con --mapa-x/--mapa-y (px) a partir
        de data-x/data-y (% del .mapa__visor) y los recoloca al redimensionar.

   2. Relieve 3D con WebGL (si hay WebGL2 y carga la CDN):
      - Arranca solo cuando el mapa está a menos de una pantalla (rendimiento:
        no compite con la carga inicial). El trabajo pesado se trocea cediendo
        el hilo entre fases y los shaders se compilan con compileAsync.
      - Three.js por import() dinámico.
      - Modelo de elevación real del territorio: assets/terreno/territorio-uwa-terrarium.png
        (400 × 575 px, Terrain Tiles z10, codificación Terrarium:
        alt = R·256 + G + B/256 − 32768; 175–5.309 m).
      - Zonas reales (assets/terreno/zonas-uwa.json, límites de OpenStreetMap):
        Resguardo Unido U’wa y PNN El Cocuy, rasterizadas en una textura
        máscara (canal R = resguardo, G = parque). El shader pinta un relleno
        tenue y un contorno nítido por zona; los botones [data-mapa-zona]
        (aria-pressed) las resaltan o atenúan. La lectura bajo el puntero
        añade el nombre de la zona.
      - Malla con un vértice por píxel y un ShaderMaterial propio: fondo tinta,
        curvas de nivel cada 200 m y 1.000 m (las finas se atenúan donde se amontonan), luz que sube desde los valles hasta
        las cumbres al entrar el mapa en pantalla, nieve tenue en las cumbres,
        halo luminoso alrededor del puntero y resalte de la franja de altitud
        del mundo elegido (ver «Franjas de los mundos»).
      - Cámara inclinada con deriva lenta, parallax con el puntero, arrastre
        para orbitar un poco y vuelo hacia el marcador elegido. La vista por
        defecto encuadra todo el territorio según la proporción del visor.
      - Marcadores HTML proyectados desde 3D cada fotograma (--mapa-x/--mapa-y,
        mapa__marcador--oculto + tabindex="-1", mapa__marcador--invertido si la
        etiqueta no cabe a la derecha) y lectura de coordenadas bajo el puntero.
      - Añade mapa--listo a .mapa tras el primer render (el CSS oculta el
        respaldo y muestra el canvas). Si algo falla, se queda el respaldo.

   Con prefers-reduced-motion: sin deriva ni parallax de cámara, y las
   transiciones (vuelo, luz) son inmediatas.
   ========================================================================== */

/* --------------------------------------------------------------------------
   Datos fijos del terreno
   -------------------------------------------------------------------------- */

/** CDN de Three.js (versión fijada para que no cambie sin avisar). */
const URL_THREE = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';

/** Imagen del modelo de elevación, relativa a este archivo (js/ → assets/). */
const URL_TERRENO = new URL('../assets/terreno/territorio-uwa-terrarium.png', import.meta.url);

/** Zonas del territorio (GeoJSON simplificado: anillos de [lon, lat]). */
const URL_ZONAS = new URL('../assets/terreno/zonas-uwa.json', import.meta.url);

/** Límites geográficos de la imagen (grados). A esta escala basta interpolar linealmente. */
const LIMITES = { norte: 7.15, sur: 6.05, oeste: -72.56, este: -71.79 };

/** Tamaño real del recorte en km (1 unidad de la escena = 1 km):
    0,77° de longitud × 111,32 × cos(6,6°) ≈ 85,1 km; 1,1° de latitud × 110,57 ≈ 121,6 km. */
const TAMANO = { ancho: 85.1, alto: 121.6 };

/** Exageración vertical del relieve (1 = real). Con 120 km de recorte hace
    falta más que antes para que la sierra se siga leyendo. */
const EXAGERACION = 2.2;

/** Nombre corto de cada zona para la lectura bajo el puntero. */
const NOMBRES_ZONA = { resguardo: 'Resguardo Unido U’wa', parque: 'PNN El Cocuy' };

/** Intensidad de una zona «atenuada» con su botón (no desaparece del todo). */
const ZONA_ATENUADA = 0.15;

/** Resolución de la máscara de zonas respecto a la del terreno (más nítida). */
const ESCALA_MASCARA = 2;

/** Colores por defecto si faltan los tokens CSS --mapa-*. */
const COLORES_POR_DEFECTO = {
  fondo: '#1d1d1b',
  linea: '#fcead7',
  luz: '#f2b27a',
  acento: '#9b2f22',
  nieve: '#f7f7f5',
  'zona-resguardo': '#e2704f',
  'zona-parque': '#f2b179'
};

/** Consulta de «reducir movimiento» (se lee en vivo). */
const consultaReducir = window.matchMedia('(prefers-reduced-motion: reduce)');
const movimientoReducido = () => consultaReducir.matches;

/* --------------------------------------------------------------------------
   Utilidades
   -------------------------------------------------------------------------- */

const limitar = (valor, minimo, maximo) => Math.min(Math.max(valor, minimo), maximo);

/** Cede el hilo principal un momento (una tarea nueva) para trocear el trabajo
    pesado y no bloquear la página más de unas decenas de milisegundos seguidos. */
const cederHilo = () => new Promise((resolver) => setTimeout(resolver, 0));


/** Números en español con separador de miles también en 4 cifras: 5330 → «5.330». */
const formatoMetros = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 0, useGrouping: 'always' });

/** Grados decimales → «6°29′» (grados y minutos redondeados). */
const gradosMinutos = (valor) => {
  const absoluto = Math.abs(valor);
  let grados = Math.floor(absoluto);
  let minutos = Math.round((absoluto - grados) * 60);
  if (minutos === 60) {
    grados += 1;
    minutos = 0;
  }
  return `${grados}°${String(minutos).padStart(2, '0')}′`;
};

/** Texto de lectura: «6°29′ N · 72°18′ O · 5.330 m» (altitud opcional). */
const formatearCoordenadas = (lat, lon, altitud) => {
  const partes = [
    `${gradosMinutos(lat)} ${lat >= 0 ? 'N' : 'S'}`,
    `${gradosMinutos(lon)} ${lon >= 0 ? 'E' : 'O'}`
  ];
  if (Number.isFinite(altitud)) partes.push(`${formatoMetros.format(altitud)} m`);
  return partes.join(' · ');
};

/* ==========================================================================
   1. UI SIN THREE.JS
   Devuelve un objeto «ui» con el estado (marcador activo o null) y un gancho
   que la parte 3D rellena (alCambiarMarcador) para reaccionar.
   ========================================================================== */
const iniciarInterfaz = (mapa) => {
  const visor = mapa.querySelector('.mapa__visor');
  const marcadores = [...mapa.querySelectorAll('[data-mapa-marcador]')];
  const fichaTitulo = mapa.querySelector('[data-ficha-titulo]');
  const fichaTexto = mapa.querySelector('[data-ficha-texto]');
  const lectura = mapa.querySelector('[data-mapa-coordenadas]');
  const lecturaInicial = lectura?.textContent.trim() ?? ''; // texto del HTML (sin marcador activo)

  if (!visor) console.warn('[mapa.js] Falta .mapa__visor.');
  if (!marcadores.length) console.warn('[mapa.js] No hay marcadores [data-mapa-marcador].');
  if (!fichaTitulo || !fichaTexto) console.warn('[mapa.js] Falta [data-ficha-titulo] o [data-ficha-texto].');

  // Datos numéricos de cada marcador, leídos una vez del HTML.
  const datos = new Map(marcadores.map((boton) => [boton, {
    lat: Number.parseFloat(boton.dataset.lat),
    lon: Number.parseFloat(boton.dataset.lon),
    x: Number.parseFloat(boton.dataset.x),
    y: Number.parseFloat(boton.dataset.y),
    titulo: boton.dataset.titulo ?? '',
    descripcion: boton.dataset.descripcion ?? ''
  }]));

  const ui = {
    visor,
    marcadores,
    datos,
    lectura,
    modo3D: false,
    // Al cargar normalmente no hay ninguno (la ficha muestra la sierra completa).
    activo: marcadores.find((b) => b.getAttribute('aria-pressed') === 'true') ?? null,
    /** La parte 3D sustituye esta función para reaccionar a la UI. */
    alCambiarMarcador: () => {},
    /** La parte 3D la sustituye para añadir la altitud real a la lectura. */
    altitudEn: () => Number.NaN
  };

  /** Texto de lectura sin puntero encima: el del marcador activo o, si no hay, el del HTML. */
  ui.textoActivo = () => {
    const d = ui.activo && datos.get(ui.activo);
    if (!d || !Number.isFinite(d.lat) || !Number.isFinite(d.lon)) return lecturaInicial;
    return formatearCoordenadas(d.lat, d.lon, ui.altitudEn(d.lat, d.lon));
  };

  /** Escribe la lectura de coordenadas (solo si cambia). */
  ui.escribirLectura = (texto) => {
    if (lectura && lectura.textContent !== texto) lectura.textContent = texto;
  };

  /** Activa un marcador: clase y aria-pressed solo en él, y ficha actualizada. */
  const activarMarcador = (boton) => {
    ui.activo = boton;
    marcadores.forEach((otro) => {
      const esActivo = otro === boton;
      otro.classList.toggle('mapa__marcador--activo', esActivo);
      otro.setAttribute('aria-pressed', String(esActivo));
    });
    const d = datos.get(boton);
    if (fichaTitulo) fichaTitulo.textContent = d.titulo;
    if (fichaTexto) fichaTexto.textContent = d.descripcion;
    ui.escribirLectura(ui.textoActivo());
    ui.alCambiarMarcador(boton, d);
  };

  marcadores.forEach((boton) => boton.addEventListener('click', () => activarMarcador(boton)));

  /** Botones de zona [data-mapa-zona="resguardo|parque"]: interruptores
      (aria-pressed alterna). Funcionan también sin WebGL: solo cambian su
      estado; la parte 3D sustituye ui.alCambiarZona para resaltar o atenuar. */
  ui.alCambiarZona = () => {};
  ui.zonas = new Map();
  mapa.querySelectorAll('[data-mapa-zona]').forEach((boton) => {
    const id = boton.dataset.mapaZona;
    ui.zonas.set(id, boton.getAttribute('aria-pressed') !== 'false');
    boton.addEventListener('click', () => {
      const activa = boton.getAttribute('aria-pressed') !== 'true';
      boton.setAttribute('aria-pressed', String(activa));
      ui.zonas.set(id, activa);
      ui.alCambiarZona(id, activa);
    });
  });

  /** Estado de un marcador según su posición:
      - oculto → mapa__marcador--oculto y tabindex="-1" (Tab no llega a un botón invisible);
        al volver a verse se quita el tabindex.
      - invertido → mapa__marcador--invertido cuando la etiqueta se saldría por la
        derecha del visor (el CSS la pone a la izquierda del punto). */
  ui.ajustarMarcador = (boton, oculto, invertido) => {
    boton.classList.toggle('mapa__marcador--oculto', oculto);
    boton.classList.toggle('mapa__marcador--invertido', invertido);
    if (oculto) boton.setAttribute('tabindex', '-1');
    else boton.removeAttribute('tabindex');
  };

  /** Modo respaldo: posiciones en px desde data-x/data-y (% del visor). */
  ui.colocarRespaldo = () => {
    if (!visor || ui.modo3D) return;
    const ancho = visor.clientWidth;
    const alto = visor.clientHeight;
    const anchos = marcadores.map((boton) => boton.offsetWidth); // lecturas antes de escribir
    marcadores.forEach((boton, indice) => {
      const d = datos.get(boton);
      if (!Number.isFinite(d.x) || !Number.isFinite(d.y)) return;
      const x = (d.x / 100) * ancho;
      ui.ajustarMarcador(boton, false, x + anchos[indice] > ancho);
      boton.style.setProperty('--mapa-x', `${x.toFixed(1)}px`);
      boton.style.setProperty('--mapa-y', `${((d.y / 100) * alto).toFixed(1)}px`);
    });
  };

  /** Lista de funciones que se llaman cuando cambia el tamaño del visor. */
  ui.alRedimensionar = [() => ui.colocarRespaldo()];
  const redimensionar = () => ui.alRedimensionar.forEach((funcion) => funcion());
  if (visor && 'ResizeObserver' in window) {
    new ResizeObserver(redimensionar).observe(visor);
  } else {
    window.addEventListener('resize', redimensionar, { passive: true });
  }

  ui.colocarRespaldo();
  ui.escribirLectura(ui.textoActivo());
  return ui;
};

/* ==========================================================================
   2. RELIEVE 3D (WebGL + Three.js)
   ========================================================================== */

/** true si el navegador puede crear un contexto WebGL2 (Three r170 lo exige). */
const hayWebGL2 = () => {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'));
  } catch {
    return false;
  }
};

/** Carga el PNG del terreno y lo decodifica a alturas en metros (Float32Array).
    Devuelve { alturas, ancho, alto, minimo, maximo } en píxeles y metros. */
const cargarAlturas = async () => {
  const imagen = new Image();
  imagen.src = URL_TERRENO.href;
  await imagen.decode();

  const ancho = imagen.naturalWidth;
  const alto = imagen.naturalHeight;
  const lienzo = document.createElement('canvas');
  lienzo.width = ancho;
  lienzo.height = alto;
  const contexto = lienzo.getContext('2d', { willReadFrequently: true });
  contexto.drawImage(imagen, 0, 0);
  const { data } = contexto.getImageData(0, 0, ancho, alto);
  await cederHilo();

  const alturas = new Float32Array(ancho * alto);
  let minimo = Infinity;
  let maximo = -Infinity;
  for (let i = 0; i < alturas.length; i += 1) {
    const r = data[i * 4];
    const g = data[i * 4 + 1];
    const b = data[i * 4 + 2];
    const altura = r * 256 + g + b / 256 - 32768; // codificación Terrarium
    alturas[i] = altura;
    if (altura < minimo) minimo = altura;
    if (altura > maximo) maximo = altura;
  }
  return { alturas, ancho, alto, minimo, maximo };
};

/** Carga las zonas y las rasteriza en un canvas máscara alineado con el
    terreno (canal R = resguardo, G = parque; con mezcla «lighter» un punto
    dentro de las dos queda en amarillo). Devuelve { lienzo, datos, ancho, alto }
    o null si no se pudo (el mapa sigue sin zonas). */
const cargarZonas = async (anchoTerreno, altoTerreno) => {
  try {
    const respuesta = await fetch(URL_ZONAS);
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    const { limites, zonas } = await respuesta.json();
    const ancho = anchoTerreno * ESCALA_MASCARA;
    const alto = altoTerreno * ESCALA_MASCARA;
    const lienzo = document.createElement('canvas');
    lienzo.width = ancho;
    lienzo.height = alto;
    const contexto = lienzo.getContext('2d', { willReadFrequently: true });
    contexto.globalCompositeOperation = 'lighter';
    const COLOR_CANAL = { resguardo: '#ff0000', parque: '#00ff00' };
    const aPixel = ([lon, lat]) => [
      ((lon - limites.oeste) / (limites.este - limites.oeste)) * ancho,
      ((lat - limites.norte) / (limites.sur - limites.norte)) * alto
    ];
    const puntosGeo = []; // vértices (uno de cada 4) para encuadrar las zonas
    zonas.forEach(({ id, anillos }) => {
      anillos.forEach((anillo) => anillo.forEach((punto, i) => {
        if (i % 4 === 0) puntosGeo.push(punto);
      }));
      if (!COLOR_CANAL[id]) return;
      contexto.fillStyle = COLOR_CANAL[id];
      contexto.beginPath();
      anillos.forEach((anillo) => anillo.forEach((punto, i) => {
        const [x, y] = aPixel(punto);
        if (i === 0) contexto.moveTo(x, y);
        else contexto.lineTo(x, y);
      }));
      contexto.fill('evenodd'); // evenodd: los anillos interiores serían huecos
    });
    // Datos nítidos para saber en CPU si un punto está dentro de una zona.
    const { data } = contexto.getImageData(0, 0, ancho, alto);
    // Copia difuminada para la textura: el paso de 0 a 1 ocupa varios texels,
    // así el shader puede dibujar un contorno de 2–3 px aunque el mapa esté
    // lejos (con la máscara nítida el borde mediría menos de 1 px).
    const difuminado = document.createElement('canvas');
    difuminado.width = ancho;
    difuminado.height = alto;
    const contextoDifuminado = difuminado.getContext('2d');
    contextoDifuminado.filter = `blur(${2 * ESCALA_MASCARA}px)`; // si no hay soporte, queda nítido (borde fino)
    contextoDifuminado.drawImage(lienzo, 0, 0);
    return { lienzo: difuminado, datos: data, ancho, alto, puntosGeo };
  } catch (error) {
    console.warn('[mapa.js] No se pudieron cargar las zonas; el mapa sigue sin ellas.', error);
    return null;
  }
};

/** Lee los colores del mapa desde los tokens CSS (--mapa-*) con valores por defecto. */
const leerColores = (THREE) => {
  const estilos = getComputedStyle(document.documentElement);
  return Object.fromEntries(Object.entries(COLORES_POR_DEFECTO).map(([nombre, porDefecto]) => {
    const valor = estilos.getPropertyValue(`--mapa-${nombre}`).trim();
    const clave = nombre.replace(/-(\w)/g, (_, letra) => letra.toUpperCase()); // zona-parque → zonaParque
    return [clave, new THREE.Color(valor || porDefecto)];
  }));
};

/* --------------------------------------------------------------------------
   Shaders del relieve
   La altura real (metros) llega como attribute aAltura → varying vAltura.
   -------------------------------------------------------------------------- */
const SOMBREADOR_VERTICES = /* glsl */ `
  attribute float aAltura;
  varying float vAltura;      // altura real en metros
  varying vec3 vNormal;       // normal (el plano no se transforma: mundo = local)
  varying vec3 vPosicion;     // posición en km
  varying vec2 vUv;           // 0–1 sobre el recorte (para difuminar los bordes)
  varying float vDistancia;   // distancia a la cámara (niebla)

  void main() {
    vAltura = aAltura;
    vNormal = normal;
    vPosicion = position;
    vUv = uv;
    vec4 posicionVista = modelViewMatrix * vec4(position, 1.0);
    vDistancia = length(posicionVista.xyz);
    gl_Position = projectionMatrix * posicionVista;
  }
`;

const SOMBREADOR_FRAGMENTOS = /* glsl */ `
  uniform float uRevelado;      // 0–1: qué parte del rango de altitud está iluminada
  uniform float uAltMin;        // altitud mínima del modelo (m)
  uniform float uAltMax;        // altitud máxima del modelo (m)
  uniform float uTiempo;        // segundos (anima el frente de luz)
  uniform vec3 uCursor;         // punto del terreno bajo el puntero (km)
  uniform float uCursorActivo;  // 0–1: intensidad del halo del puntero
  uniform vec2 uTamano;         // ancho y alto del recorte (km)
  uniform vec2 uNiebla;         // distancia de inicio y fin de la niebla
  uniform vec3 uFondo;
  uniform vec3 uLinea;
  uniform vec3 uLuz;
  uniform vec3 uAcento;
  uniform vec3 uNieve;
  uniform vec2 uFranja;         // franja de altitud (m) del mundo elegido: mínimo y máximo
  uniform vec3 uFranjaColor;    // color con que se resaltan sus curvas
  uniform float uFranjaActiva;  // 0–1: intensidad del resalte (0 = ningún mundo elegido)
  uniform float uRadioHalo;     // radio del halo del puntero (km; crece al alejarse)
  uniform sampler2D uZonas;     // máscara de zonas: R = resguardo, G = parque
  uniform float uZonaResguardo; // 0–1: intensidad de cada zona (botones de la leyenda)
  uniform float uZonaParque;
  uniform vec3 uColorResguardo;
  uniform vec3 uColorParque;
  uniform float uZonasEntrada;  // 0–1: aparición de las zonas al llegar el mapa a pantalla

  varying float vAltura;
  varying vec3 vNormal;
  varying vec3 vPosicion;
  varying vec2 vUv;
  varying float vDistancia;

  // Curva de nivel con antialias: 1 sobre la línea, 0 lejos.
  // «paso» = equidistancia (m), «grosor» = ancho en píxeles de pantalla.
  float curva(float altura, float paso, float grosor) {
    float v = altura / paso;
    float distancia = abs(fract(v - 0.5) - 0.5);   // distancia a la curva más cercana
    float ancho = fwidth(v);                        // cuánto cambia v en un píxel
    return 1.0 - smoothstep(grosor * ancho, (grosor + 1.0) * ancho, distancia);
  }

  void main() {
    // Sombreado suave del relieve (luz desde el noroeste).
    vec3 normal = normalize(vNormal);
    float difusa = clamp(dot(normal, normalize(vec3(-0.5, 0.8, -0.3))), 0.0, 1.0);
    vec3 color = uFondo * (0.55 + 0.9 * difusa) + uLinea * 0.025 * difusa;

    // Nieve muy suave por encima de ~4.900 m.
    float nieve = smoothstep(4850.0, 5050.0, vAltura);
    color = mix(color, uNieve * (0.35 + 0.5 * difusa), nieve * 0.12);

    // Umbral de altitud iluminada: sube de los valles (0) a las cumbres (1) al
    // entrar el mapa en pantalla (algo más allá de los extremos).
    float umbral = mix(uAltMin - 60.0, uAltMax + 60.0, uRevelado);
    float encendida = 1.0 - smoothstep(umbral - 30.0, umbral, vAltura);

    // Frente de luz animado en el borde del umbral (solo mientras la luz no lo cubre todo).
    float subiendo = step(0.001, uRevelado) * step(uRevelado, 0.999);
    float frente = exp(-pow((vAltura - umbral) / 70.0, 2.0)) * (0.75 + 0.25 * sin(uTiempo * 1.6 + vPosicion.x * 0.7));
    frente *= subiendo;

    // Color de la luz: cálido; justo por debajo del frente (lo recién revelado)
    // se mezcla con el rojo de la portada, como brasas.
    float reciente = smoothstep(umbral - 500.0, umbral - 60.0, vAltura) * subiendo;
    vec3 luz = mix(uLuz, uAcento, reciente * 0.7);

    // Halo del puntero (radio ~2 km).
    float halo = (1.0 - smoothstep(0.0, uRadioHalo, distance(vPosicion.xz, uCursor.xz))) * uCursorActivo;

    // Curvas de nivel.
    // Donde las curvas se amontonan en pantalla (laderas lejanas), las finas se
    // atenúan solas según su densidad (fwidth): sin esto el relieve se satura.
    // Con 120 km de territorio: finas cada 200 m y gruesas cada 1.000 m.
    float fina = curva(vAltura, 200.0, 0.5) * (1.0 - smoothstep(0.08, 0.25, fwidth(vAltura / 200.0)));
    float gruesa = curva(vAltura, 1000.0, 0.8) * (1.0 - 0.6 * smoothstep(0.12, 0.35, fwidth(vAltura / 1000.0)));
    // Fuerza de cada trazo: tenue sin luz, viva con luz; el frente y el halo la suben.
    float fuerzaFina = mix(0.05, 0.2, encendida) + frente * 0.5 + halo * 0.6;
    float fuerzaGruesa = mix(0.13, 0.6, encendida) + frente * 0.8 + halo;
    float trazo = max(fina * fuerzaFina, gruesa * fuerzaGruesa);

    // Franja del mundo elegido: sus curvas brillan con su color y las demás se apagan a la mitad.
    float enFranja = smoothstep(uFranja.x - 40.0, uFranja.x, vAltura) *
      (1.0 - smoothstep(uFranja.y, uFranja.y + 40.0, vAltura));
    trazo *= 1.0 - 0.5 * uFranjaActiva * (1.0 - enFranja);
    trazo += max(fina * 0.35, gruesa * 0.6) * enFranja * uFranjaActiva;

    vec3 tono = mix(uLinea, luz, encendida);
    tono = mix(tono, uLinea, halo * (1.0 - encendida)); // sin luz, el halo enciende en crema
    tono = mix(tono, uFranjaColor, enFranja * uFranjaActiva);
    color = mix(color, tono, clamp(trazo, 0.0, 1.0));

    // Resplandor de relleno del frente y del halo.
    color += uLuz * (frente * 0.05 + halo * 0.04);

    // Bordes del recorte fundidos con el fondo (≈ 1,5 km) y niebla de distancia.
    float borde = min(min(vUv.x, 1.0 - vUv.x) * uTamano.x, min(vUv.y, 1.0 - vUv.y) * uTamano.y);
    color = mix(uFondo, color, smoothstep(0.0, 3.0, borde));
    float niebla = smoothstep(uNiebla.x, uNiebla.y, vDistancia);
    color = mix(color, uFondo, niebla);

    // ---- Zonas (después de la niebla, para que el resguardo se lea entero) ----
    // La máscara viene difuminada: el borde es donde cruza 0,5. Dividiendo por
    // fwidth se obtiene la distancia al borde en píxeles de pantalla, y con
    // ella un contorno de grosor fijo a cualquier distancia de la cámara.
    vec2 zona = texture2D(uZonas, vUv).rg;
    vec2 dentro = smoothstep(0.45, 0.55, zona);                       // relleno nítido
    vec2 pixelesAlBorde = abs(zona - 0.5) / max(fwidth(zona), vec2(0.0001));
    float bordeResguardo = 1.0 - smoothstep(1.4, 2.4, pixelesAlBorde.r); // ≈ 3 px
    float brilloResguardo = 1.0 - smoothstep(0.0, 9.0, pixelesAlBorde.r); // halo suave alrededor
    float bordeParque = 1.0 - smoothstep(0.5, 1.3, pixelesAlBorde.g);     // ≈ 1,5 px
    float resguardo = uZonaResguardo * uZonasEntrada * (1.0 - 0.6 * niebla);
    float parque = uZonaParque * uZonasEntrada * (1.0 - 0.6 * niebla);

    // Parque primero (discreto) y resguardo encima (protagonista).
    color = mix(color, uColorParque, dentro.g * 0.14 * parque);
    color = mix(color, uColorParque, bordeParque * 0.75 * parque);
    color = mix(color, uColorResguardo, dentro.r * 0.3 * resguardo);
    // Curvas de nivel dentro del resguardo teñidas de su color.
    color = mix(color, uColorResguardo, dentro.r * trazo * 0.5 * resguardo);
    color += uColorResguardo * brilloResguardo * 0.12 * resguardo;
    color = mix(color, uColorResguardo, bordeResguardo * resguardo);

    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

/** Arranca el relieve 3D. Lanza un error si algo falla (el llamador deja el respaldo). */
const iniciar3D = async (mapa, ui) => {
  const lienzo = mapa.querySelector('[data-mapa-lienzo]');
  if (!lienzo || !ui.visor) throw new Error('falta [data-mapa-lienzo] o .mapa__visor');
  if (!hayWebGL2()) throw new Error('el navegador no tiene WebGL2');

  // Three.js y el modelo de elevación se cargan a la vez; luego, las zonas.
  const [THREE, terreno] = await Promise.all([import(URL_THREE), cargarAlturas()]);
  const { alturas, ancho: W, alto: H, minimo, maximo } = terreno;
  await cederHilo();
  const mascara = await cargarZonas(W, H);
  await cederHilo();

  /* ---------- Conversión entre coordenadas geográficas, píxeles y escena ----------
     Escena: x = este (+), z = sur (+), y = altura. Norte = −z (arriba en pantalla). */
  const lonAColumna = (lon) => ((lon - LIMITES.oeste) / (LIMITES.este - LIMITES.oeste)) * (W - 1);
  const latAFila = (lat) => ((lat - LIMITES.norte) / (LIMITES.sur - LIMITES.norte)) * (H - 1);
  const xAColumna = (x) => ((x + TAMANO.ancho / 2) / TAMANO.ancho) * (W - 1);
  const zAFila = (z) => ((z + TAMANO.alto / 2) / TAMANO.alto) * (H - 1);
  const columnaAX = (columna) => (columna / (W - 1)) * TAMANO.ancho - TAMANO.ancho / 2;
  const filaAZ = (fila) => (fila / (H - 1)) * TAMANO.alto - TAMANO.alto / 2;
  const metrosAY = (metros) => ((metros - minimo) / 1000) * EXAGERACION;

  /** Altura en metros en una posición de píxel (interpolación bilineal), o NaN fuera. */
  const alturaEnPixel = (columna, fila) => {
    if (columna < 0 || fila < 0 || columna > W - 1 || fila > H - 1) return Number.NaN;
    const c0 = Math.floor(columna);
    const f0 = Math.floor(fila);
    const c1 = Math.min(c0 + 1, W - 1);
    const f1 = Math.min(f0 + 1, H - 1);
    const tc = columna - c0;
    const tf = fila - f0;
    const arriba = alturas[f0 * W + c0] * (1 - tc) + alturas[f0 * W + c1] * tc;
    const abajo = alturas[f1 * W + c0] * (1 - tc) + alturas[f1 * W + c1] * tc;
    return arriba * (1 - tf) + abajo * tf;
  };

  ui.altitudEn = (lat, lon) => alturaEnPixel(lonAColumna(lon), latAFila(lat));

  /** Punto 3D (km) de una latitud/longitud, apoyado sobre el relieve. */
  const puntoGeografico = (lat, lon) => {
    const columna = lonAColumna(lon);
    const fila = latAFila(lat);
    const metros = alturaEnPixel(columna, fila);
    return new THREE.Vector3(columnaAX(columna), metrosAY(Number.isFinite(metros) ? metros : minimo) + 0.05, filaAZ(fila));
  };

  /* ---------- Malla: un vértice por píxel ----------
     Trabajo pesado troceado en fases: entre una y otra se cede el hilo
     principal (cederHilo) para que ninguna tarea bloquee mucho tiempo seguido. */
  await cederHilo();
  const geometria = new THREE.PlaneGeometry(TAMANO.ancho, TAMANO.alto, W - 1, H - 1);
  geometria.rotateX(-Math.PI / 2); // del plano XY al suelo XZ (el norte queda en −z)
  await cederHilo();
  const posiciones = geometria.attributes.position;
  for (let i = 0; i < posiciones.count; i += 1) posiciones.setY(i, metrosAY(alturas[i]));
  geometria.setAttribute('aAltura', new THREE.BufferAttribute(alturas, 1));
  await cederHilo();
  geometria.computeVertexNormals();
  await cederHilo();

  const colores = leerColores(THREE);
  const uniformes = {
    uRevelado: { value: 0 },
    uAltMin: { value: minimo },
    uAltMax: { value: maximo },
    uTiempo: { value: 0 },
    uCursor: { value: new THREE.Vector3() },
    uCursorActivo: { value: 0 },
    uTamano: { value: new THREE.Vector2(TAMANO.ancho, TAMANO.alto) },
    uNiebla: { value: new THREE.Vector2(32, 75) },
    uFondo: { value: colores.fondo },
    uLinea: { value: colores.linea },
    uLuz: { value: colores.luz },
    uAcento: { value: colores.acento },
    uNieve: { value: colores.nieve },
    uFranja: { value: new THREE.Vector2(0, 0) },
    uFranjaColor: { value: colores.linea.clone() },
    uFranjaActiva: { value: 0 },
    uRadioHalo: { value: 2 },
    uZonas: { value: null },
    uZonaResguardo: { value: ui.zonas.get('resguardo') === false ? ZONA_ATENUADA : 1 },
    uZonaParque: { value: ui.zonas.get('parque') === false ? ZONA_ATENUADA : 1 },
    uColorResguardo: { value: colores.zonaResguardo },
    uColorParque: { value: colores.zonaParque },
    uZonasEntrada: { value: 0 }
  };

  // Textura de la máscara de zonas (si no cargó, una textura vacía 1 × 1).
  const texturaZonas = mascara
    ? new THREE.CanvasTexture(mascara.lienzo)
    : new THREE.DataTexture(new Uint8Array(4), 1, 1);
  texturaZonas.generateMipmaps = false;
  texturaZonas.minFilter = THREE.LinearFilter;
  texturaZonas.magFilter = THREE.LinearFilter;
  texturaZonas.needsUpdate = true;
  uniformes.uZonas.value = texturaZonas;
  const material = new THREE.ShaderMaterial({
    uniforms: uniformes,
    vertexShader: SOMBREADOR_VERTICES,
    fragmentShader: SOMBREADOR_FRAGMENTOS
  });
  const relieve = new THREE.Mesh(geometria, material);

  const escena = new THREE.Scene();
  escena.background = colores.fondo.clone();
  escena.add(relieve);

  /* ---------- Renderizador y cámara ---------- */
  const renderizador = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true });
  renderizador.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const camara = new THREE.PerspectiveCamera(35, 1, 0.5, 1200);
  await cederHilo();

  /** Ajusta el canvas y la cámara al tamaño del visor (sin estilos en línea: los pone el CSS).
      Protección: si el CSS no saca el canvas del flujo (position: static), su
      altura empujaría al visor y el ResizeObserver entraría en bucle; en ese
      caso se usa una proporción fija 4:3. */
  const ajustarTamano = () => {
    const ancho = ui.visor.clientWidth;
    const enFlujo = getComputedStyle(lienzo).position === 'static';
    const alto = enFlujo ? Math.round(ancho * 0.75) : ui.visor.clientHeight;
    if (!ancho || !alto) return;
    renderizador.setSize(ancho, alto, false);
    camara.aspect = ancho / alto;
    camara.updateProjectionMatrix();
  };
  ajustarTamano();
  ui.alRedimensionar.push(ajustarTamano);

  /* ---------- Estado de la cámara ----------
     La cámara orbita alrededor de «objetivo» a una «distancia», con un
     acimut (giro horizontal, 0 = mirando al norte desde el sur) y una
     elevación (~62° sobre el horizonte: casi cenital, aprovecha la altura del
     visor). Los valores «destino» se alcanzan con un suavizado exponencial
     (lerp con easing de salida). */
  const ELEVACION_BASE = THREE.MathUtils.degToRad(62);
  const DISTANCIA_GENERAL = 40;  // mínimo de la vista general (luego se ajusta para que quepan las zonas)
  const DISTANCIA_CERCA = 26;    // mínimo al volar a un marcador
  const centro = new THREE.Vector3(0, metrosAY(minimo + (maximo - minimo) * 0.25), 0);
  const camaraEstado = {
    objetivo: centro.clone(),
    objetivoDestino: centro.clone(),
    distancia: DISTANCIA_GENERAL,
    distanciaDestino: DISTANCIA_GENERAL,
    arrastreAcimut: 0,     // giro añadido arrastrando (limitado)
    arrastreElevacion: 0,
    puntero: new THREE.Vector2(0, 0),         // −1..1 sobre el visor (parallax)
    punteroSuave: new THREE.Vector2(0, 0),
    // Desplazamiento de la imagen (px, setViewOffset) para centrar el encuadre
    // en la zona del visor que no tapa la ficha.
    desplazamiento: new THREE.Vector2(0, 0),
    desplazamientoDestino: new THREE.Vector2(0, 0)
  };

  /** Coloca la cámara según el estado y el tiempo (deriva idle). */
  const colocarCamara = (tiempo) => {
    const quieto = movimientoReducido();
    const deriva = quieto ? 0 : Math.sin(tiempo * 0.12) * 0.12;
    const parallaxX = quieto ? 0 : camaraEstado.punteroSuave.x * 0.08;
    const parallaxY = quieto ? 0 : camaraEstado.punteroSuave.y * 0.04;
    const acimut = deriva + parallaxX + camaraEstado.arrastreAcimut;
    const elevacion = limitar(ELEVACION_BASE + parallaxY + camaraEstado.arrastreElevacion,
      THREE.MathUtils.degToRad(35), THREE.MathUtils.degToRad(80));
    const d = camaraEstado.distancia;
    const o = camaraEstado.objetivo;
    camara.position.set(
      o.x + d * Math.cos(elevacion) * Math.sin(acimut),
      o.y + d * Math.sin(elevacion),
      o.z + d * Math.cos(elevacion) * Math.cos(acimut)
    );
    camara.lookAt(o);
    const ancho = lienzo.clientWidth;
    const alto = lienzo.clientHeight;
    if (ancho && alto) {
      camara.setViewOffset(ancho, alto, camaraEstado.desplazamiento.x, camaraEstado.desplazamiento.y, ancho, alto);
    }
  };

  /* ---------- Marcadores proyectados ---------- */
  const puntosMarcador = new Map(ui.marcadores
    .filter((boton) => Number.isFinite(ui.datos.get(boton).lat) && Number.isFinite(ui.datos.get(boton).lon))
    .map((boton) => {
      const { lat, lon } = ui.datos.get(boton);
      return [boton, { punto: puntoGeografico(lat, lon), x: '', y: '', oculto: null, invertido: null }];
    }));
  const proyectado = new THREE.Vector3();

  /* ---------- Encuadre según la proporción del visor ----------
     - Vista general: encuadra las DOS ZONAS (resguardo y parque) con poco
       margen, no el rectángulo entero del terreno.
     - Vuelo a un marcador: se acerca a él, pero sin dejar fuera a los otros
       marcadores (en móvil no se orbita con el dedo: quedarían inalcanzables).
     - Si la ficha está superpuesta al mapa (escritorio), el encuadre se hace
       en la zona libre más grande (encima o a la derecha de la ficha) y la
       imagen se desplaza con camera.setViewOffset para centrarlo allí, así la
       ficha no pisa el resguardo. En móvil (ficha debajo) se usa todo el ancho.
     Se busca la distancia mínima a la que la caja proyectada de los puntos
     cabe en esa zona libre. Se recalcula al redimensionar. */
  // Márgenes (px) dentro de la zona libre; arriba más, por la lectura de
  // coordenadas y la leyenda de altitud superpuestas al mapa.
  const MARGEN = { izq: 24, der: 24, arr: 60, aba: 24 };
  const DISTANCIA_MAXIMA = 600;
  const camaraPrueba = new THREE.PerspectiveCamera(35, 1, 0.5, 1200);
  const puntosZonas = (mascara?.puntosGeo ?? []).map(([lon, lat]) => puntoGeografico(lat, lon));
  const puntosDeMarcadores = () => [...puntosMarcador.values()].map(({ punto }) => punto);
  const ficha = mapa.querySelector('[data-mapa-ficha]');
  let marcadorEnfocado = null; // null = vista general; si no, el botón al que voló la cámara

  /** Zonas libres candidatas del canvas (px relativos al canvas). */
  const zonasLibres = () => {
    const caja = lienzo.getBoundingClientRect();
    const todo = { izq: 0, arr: 0, der: caja.width, aba: caja.height };
    if (!ficha) return [todo];
    const f = ficha.getBoundingClientRect();
    const solapa = f.width && f.right > caja.left && f.left < caja.right && f.bottom > caja.top && f.top < caja.bottom;
    if (!solapa) return [todo];
    const HUECO = 12;
    return [
      { ...todo, aba: f.top - caja.top - HUECO },   // encima de la ficha
      { ...todo, izq: f.right - caja.left + HUECO }, // a la derecha de la ficha
      { ...todo, arr: f.bottom - caja.top + HUECO }  // debajo (si la ficha va arriba)
    ].filter((r) => r.der - r.izq > 120 && r.aba - r.arr > 120);
  };

  /** Distancia mínima (≥ minima) a la que la caja de los «puntos» cabe en la
      zona «libre», y el desplazamiento que la centra allí. */
  const encajar = (objetivo, minima, puntos, libre) => {
    const ancho = lienzo.clientWidth;
    const alto = lienzo.clientHeight;
    const sinCambio = { distancia: minima, desplazamiento: new THREE.Vector2() };
    if (!ancho || !alto || !puntos.length) return sinCambio;
    camaraPrueba.aspect = ancho / alto;
    camaraPrueba.updateProjectionMatrix();
    const anchoLibre = libre.der - libre.izq - MARGEN.izq - MARGEN.der;
    const altoLibre = libre.aba - libre.arr - MARGEN.arr - MARGEN.aba;
    const centroLibreX = (libre.izq + MARGEN.izq + libre.der - MARGEN.der) / 2;
    const centroLibreY = (libre.arr + MARGEN.arr + libre.aba - MARGEN.aba) / 2;
    let ultimo = sinCambio;
    // Pasos del 2 % (mínimo 1 km): unas 100 pruebas como mucho.
    for (let d = minima; d < DISTANCIA_MAXIMA; d += Math.max(1, d * 0.02)) {
      camaraPrueba.position.set(objetivo.x, objetivo.y + d * Math.sin(ELEVACION_BASE), objetivo.z + d * Math.cos(ELEVACION_BASE));
      camaraPrueba.lookAt(objetivo);
      camaraPrueba.updateMatrixWorld();
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      let detras = false;
      puntos.forEach((punto) => {
        proyectado.copy(punto).project(camaraPrueba);
        if (proyectado.z > 1) detras = true;
        const x = ((proyectado.x + 1) / 2) * ancho;
        const y = ((1 - proyectado.y) / 2) * alto;
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);
      });
      // setViewOffset desplaza la imagen sin deformarla: basta centrar la caja.
      ultimo = {
        distancia: d,
        desplazamiento: new THREE.Vector2((minX + maxX) / 2 - centroLibreX, (minY + maxY) / 2 - centroLibreY)
      };
      if (!detras && maxX - minX <= anchoLibre && maxY - minY <= altoLibre) return ultimo;
    }
    return ultimo;
  };

  /** Fija el destino de la cámara (vista general o marcador enfocado) ajustado
      al visor. inmediato = sin vuelo (al iniciar o con reducir movimiento). */
  const encuadrar = (inmediato = false) => {
    const enfocado = marcadorEnfocado && puntosMarcador.get(marcadorEnfocado);
    const objetivo = enfocado ? enfocado.punto : centro;
    const puntosGenerales = puntosZonas.length ? puntosZonas : puntosDeMarcadores();
    const puntos = enfocado ? puntosDeMarcadores() : puntosGenerales;
    const minima = enfocado ? DISTANCIA_CERCA : DISTANCIA_GENERAL;
    // Se prueba cada zona libre y se queda la que permite acercarse más.
    const mejor = zonasLibres()
      .map((libre) => encajar(objetivo, minima, puntos, libre))
      .reduce((a, b) => (b.distancia < a.distancia ? b : a));
    camaraEstado.objetivoDestino.copy(objetivo);
    camaraEstado.distanciaDestino = mejor.distancia;
    camaraEstado.desplazamientoDestino.copy(mejor.desplazamiento);
    if (inmediato || movimientoReducido()) {
      camaraEstado.objetivo.copy(camaraEstado.objetivoDestino);
      camaraEstado.distancia = camaraEstado.distanciaDestino;
      camaraEstado.desplazamiento.copy(camaraEstado.desplazamientoDestino);
    }
  };
  encuadrar(true);
  ui.alRedimensionar.push(() => encuadrar()); // después de ajustarTamano (ya en la lista)

  /** Escribe --mapa-x/--mapa-y de cada marcador; los oculta si quedan detrás o
      fuera (con tabindex="-1") y los invierte si su etiqueta cabe mejor a la
      izquierda. Usa las medidas que leerCajas() tomó al empezar el fotograma. */
  const proyectarMarcadores = () => {
    // Tamaño real del canvas en pantalla (coincide con el visor cuando el CSS lo ocupa entero).
    const ancho = lienzo.clientWidth;
    const alto = lienzo.clientHeight;
    const anchoVisor = ui.visor.clientWidth;
    puntosMarcador.forEach((estado, boton) => {
      proyectado.copy(estado.punto).project(camara);
      const oculto = proyectado.z > 1 || Math.abs(proyectado.x) > 1.05 || Math.abs(proyectado.y) > 1.05;
      const xPx = ((proyectado.x + 1) / 2) * ancho;
      // Se invierte solo si la etiqueta no cabe a la derecha y a la izquierda hay más sitio.
      const anchoBoton = estado.anchoCaja ?? boton.offsetWidth;
      const sitioDerecha = anchoVisor - xPx + 16;
      const sitioIzquierda = xPx + 16;
      const invertido = !oculto && anchoBoton > sitioDerecha && sitioIzquierda > sitioDerecha;
      if (oculto !== estado.oculto || invertido !== estado.invertido) {
        ui.ajustarMarcador(boton, oculto, invertido);
        estado.oculto = oculto;
        estado.invertido = invertido;
      }
      if (oculto) {
        estado.caja = null;
        return;
      }
      const yPx = ((1 - proyectado.y) / 2) * alto;
      // Caja (punto + etiqueta) para que los rótulos de zona no la tapen: la
      // real del fotograma anterior desplazada a la nueva posición o, si aún
      // no hay medida, una aproximación.
      estado.caja = estado.desfase
        ? { izq: xPx + estado.desfase.izq, der: xPx + estado.desfase.der, arr: yPx + estado.desfase.arr, aba: yPx + estado.desfase.aba }
        : (invertido
          ? { izq: xPx + 16 - anchoBoton, der: xPx + 16, arr: yPx - 16, aba: yPx + 16 }
          : { izq: xPx - 16, der: xPx - 16 + anchoBoton, arr: yPx - 16, aba: yPx + 16 });
      const x = `${xPx.toFixed(1)}px`;
      const y = `${yPx.toFixed(1)}px`;
      if (x !== estado.x) boton.style.setProperty('--mapa-x', x);
      if (y !== estado.y) boton.style.setProperty('--mapa-y', y);
      estado.x = x;
      estado.y = y;
      estado.xNum = xPx;
      estado.yNum = yPx;
    });
  };

  /* ---------- Rótulos de zona [data-mapa-rotulo="resguardo|parque"] ----------
     Se proyectan como los marcadores desde un punto interior de su zona (el
     del resguardo, fuera del solape con el parque). mapa__rotulo--oculto si
     su zona está atenuada, si sale del encuadre o si choca con un marcador.
     Si el HTML aún no tiene rótulos, no se hace nada. */
  /** Punto interior de una zona: el píxel que cumple la condición más cercano
      al centroide de todos los que la cumplen (muestreo cada 4 píxeles). */
  const puntoInterior = (cumple) => {
    if (!mascara) return null;
    const { datos, ancho, alto } = mascara;
    const PASO_MUESTRA = 4;
    const candidatos = [];
    let sumaX = 0;
    let sumaY = 0;
    for (let fila = 0; fila < alto; fila += PASO_MUESTRA) {
      for (let columna = 0; columna < ancho; columna += PASO_MUESTRA) {
        const i = (fila * ancho + columna) * 4;
        if (!cumple(datos[i] > 127, datos[i + 1] > 127)) continue;
        candidatos.push([columna, fila]);
        sumaX += columna;
        sumaY += fila;
      }
    }
    if (!candidatos.length) return null;
    const cx = sumaX / candidatos.length;
    const cy = sumaY / candidatos.length;
    const [columna, fila] = candidatos.reduce((mejor, c) =>
      ((c[0] - cx) ** 2 + (c[1] - cy) ** 2 < (mejor[0] - cx) ** 2 + (mejor[1] - cy) ** 2 ? c : mejor));
    const x = (columna / (ancho - 1)) * TAMANO.ancho - TAMANO.ancho / 2;
    const z = (fila / (alto - 1)) * TAMANO.alto - TAMANO.alto / 2;
    const metros = alturaEnPixel(xAColumna(x), zAFila(z));
    return new THREE.Vector3(x, metrosAY(Number.isFinite(metros) ? metros : minimo) + 0.1, z);
  };
  const CONDICION_ROTULO = {
    resguardo: (enResguardo, enParque) => enResguardo && !enParque,
    parque: (enResguardo, enParque) => enParque
  };
  const rotulos = new Map([...ui.visor.querySelectorAll('[data-mapa-rotulo]')]
    .map((rotulo) => {
      const id = rotulo.dataset.mapaRotulo;
      const punto = CONDICION_ROTULO[id] ? puntoInterior(CONDICION_ROTULO[id]) : null;
      if (!punto) rotulo.classList.add('mapa__rotulo--oculto');
      return [rotulo, { id, punto, x: '', y: '', oculto: !punto, ancho: 0, alto: 0 }];
    })
    .filter(([, estado]) => estado.punto));

  /** Lee las cajas reales de marcadores y rótulos AL EMPEZAR el fotograma (la
      maquetación aún está limpia: sin reflujos forzados) y guarda su desfase
      respecto al punto que se les escribió. Así los choques no dependen de
      cómo ancle el CSS cada etiqueta. */
  const leerCajas = () => {
    const base = lienzo.getBoundingClientRect();
    // Los marcadores ocultos no actualizan su posición (su caja no valdría);
    // los rótulos sí, también ocultos, y así no parpadean al decidir si chocan.
    const leer = (elemento, estado, conPosicionSiempre = false) => {
      const r = elemento.getBoundingClientRect();
      estado.anchoCaja = r.width;
      estado.altoCaja = r.height;
      estado.desfase = (r.width && estado.xNum !== undefined && (conPosicionSiempre || !estado.oculto))
        ? {
          izq: r.left - base.left - estado.xNum,
          der: r.right - base.left - estado.xNum,
          arr: r.top - base.top - estado.yNum,
          aba: r.bottom - base.top - estado.yNum
        }
        : null;
    };
    puntosMarcador.forEach((estado, boton) => leer(boton, estado));
    rotulos.forEach((estado, rotulo) => leer(rotulo, estado, true));
  };

  /** Coloca los rótulos (después de proyectarMarcadores, que deja sus cajas). */
  const proyectarRotulos = () => {
    if (!rotulos.size) return;
    const ancho = lienzo.clientWidth;
    const alto = lienzo.clientHeight;
    const cajas = [...puntosMarcador.values()].map(({ caja }) => caja).filter(Boolean);
    rotulos.forEach((estado, rotulo) => {
      proyectado.copy(estado.punto).project(camara);
      const xPx = ((proyectado.x + 1) / 2) * ancho;
      const yPx = ((1 - proyectado.y) / 2) * alto;
      // Caja del rótulo: la real desplazada o, sin medida aún, centrada en su punto.
      const caja = estado.desfase
        ? { izq: xPx + estado.desfase.izq, der: xPx + estado.desfase.der, arr: yPx + estado.desfase.arr, aba: yPx + estado.desfase.aba }
        : { izq: xPx - (estado.anchoCaja || 0) / 2, der: xPx + (estado.anchoCaja || 0) / 2, arr: yPx - 12, aba: yPx + 12 };
      const HOLGURA = 6;
      const choca = cajas.some((c) => caja.izq - HOLGURA < c.der && caja.der + HOLGURA > c.izq &&
        caja.arr - HOLGURA < c.aba && caja.aba + HOLGURA > c.arr);
      const fuera = proyectado.z > 1 || Math.abs(proyectado.x) > 0.95 || Math.abs(proyectado.y) > 0.95;
      const oculto = fuera || choca || ui.zonas.get(estado.id) === false;
      if (oculto !== estado.oculto) {
        rotulo.classList.toggle('mapa__rotulo--oculto', oculto);
        estado.oculto = oculto;
      }
      // La posición se escribe también oculto, para poder medir su caja.
      const x = `${xPx.toFixed(1)}px`;
      const y = `${yPx.toFixed(1)}px`;
      if (x !== estado.x) rotulo.style.setProperty('--mapa-x', x);
      if (y !== estado.y) rotulo.style.setProperty('--mapa-y', y);
      estado.x = x;
      estado.y = y;
      estado.xNum = xPx;
      estado.yNum = yPx;
    });
  };

  /* ---------- Puntero: halo, lectura de coordenadas, parallax y arrastre ---------- */
  const rayo = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const alturaMaximaEscena = metrosAY(maximo);
  let punteroDentro = false;
  let punteroMovido = false;
  let arrastre = null; // { x, y, acimut, elevacion } mientras se arrastra con el ratón

  /** Intersección rayo–relieve por avance sobre el mapa de alturas (mucho más
      barato que un raycast contra 350.000 triángulos). Devuelve Vector3 o null. */
  const tocarRelieve = (origen, direccion) => {
    let t = 0;
    if (origen.y > alturaMaximaEscena) {
      if (direccion.y >= 0) return null;
      t = (origen.y - alturaMaximaEscena) / -direccion.y;
    }
    const PASO = 0.15;
    const punto = new THREE.Vector3();
    const alturaEn = (p) => metrosAY(alturaEnPixel(xAColumna(p.x), zAFila(p.z)));
    for (let recorrido = 0; recorrido < 1500; recorrido += PASO, t += PASO) {
      punto.copy(direccion).multiplyScalar(t).add(origen);
      if (punto.y < -0.1) return null;
      const suelo = alturaEn(punto);
      if (Number.isFinite(suelo) && punto.y <= suelo) {
        // Afinado por bisección entre el paso anterior y este.
        let a = t - PASO;
        let b = t;
        for (let i = 0; i < 8; i += 1) {
          const medio = (a + b) / 2;
          punto.copy(direccion).multiplyScalar(medio).add(origen);
          const sueloMedio = alturaEn(punto);
          if (Number.isFinite(sueloMedio) && punto.y <= sueloMedio) b = medio;
          else a = medio;
        }
        return punto.copy(direccion).multiplyScalar(b).add(origen);
      }
    }
    return null;
  };

  /** Zonas que contienen un punto de la escena (muestreo de la máscara en CPU). */
  const zonasEn = (punto) => {
    if (!mascara) return [];
    const columna = Math.round(((punto.x + TAMANO.ancho / 2) / TAMANO.ancho) * (mascara.ancho - 1));
    const fila = Math.round(((punto.z + TAMANO.alto / 2) / TAMANO.alto) * (mascara.alto - 1));
    if (columna < 0 || fila < 0 || columna >= mascara.ancho || fila >= mascara.alto) return [];
    const i = (fila * mascara.ancho + columna) * 4;
    const dentro = [];
    if (mascara.datos[i] > 127) dentro.push('resguardo');
    if (mascara.datos[i + 1] > 127) dentro.push('parque');
    return dentro;
  };

  /** Actualiza el halo y la lectura de coordenadas con la posición del puntero. */
  const actualizarPuntero = () => {
    rayo.setFromCamera(ndc, camara);
    const punto = tocarRelieve(rayo.ray.origin, rayo.ray.direction);
    if (!punto) {
      ui.escribirLectura(ui.textoActivo());
      return false;
    }
    uniformes.uCursor.value.copy(punto);
    const lon = LIMITES.oeste + ((punto.x + TAMANO.ancho / 2) / TAMANO.ancho) * (LIMITES.este - LIMITES.oeste);
    const lat = LIMITES.norte + ((punto.z + TAMANO.alto / 2) / TAMANO.alto) * (LIMITES.sur - LIMITES.norte);
    const nombresZona = zonasEn(punto).map((id) => ` · ${NOMBRES_ZONA[id]}`).join('');
    ui.escribirLectura(formatearCoordenadas(lat, lon, alturaEnPixel(xAColumna(punto.x), zAFila(punto.z))) + nombresZona);
    return true;
  };
  let cursorSobreRelieve = false;

  ui.visor.addEventListener('pointermove', (evento) => {
    const caja = lienzo.getBoundingClientRect();
    if (!caja.width || !caja.height) return;
    ndc.set(((evento.clientX - caja.left) / caja.width) * 2 - 1, -((evento.clientY - caja.top) / caja.height) * 2 + 1);
    camaraEstado.puntero.copy(ndc);
    punteroDentro = true;
    punteroMovido = true;

    if (arrastre) {
      camaraEstado.arrastreAcimut = limitar(arrastre.acimut - (evento.clientX - arrastre.x) * 0.005, -0.6, 0.6);
      camaraEstado.arrastreElevacion = limitar(arrastre.elevacion + (evento.clientY - arrastre.y) * 0.003, -0.35, 0.4);
    }
  }, { passive: true });

  ui.visor.addEventListener('pointerleave', () => {
    punteroDentro = false;
    camaraEstado.puntero.set(0, 0);
    ui.escribirLectura(ui.textoActivo());
  });

  // Arrastrar para orbitar: solo ratón o lápiz y solo sobre el canvas. El
  // táctil no se captura para no bloquear el scroll; la rueda tampoco.
  lienzo.addEventListener('pointerdown', (evento) => {
    if (evento.pointerType === 'touch' || evento.button !== 0) return;
    arrastre = {
      x: evento.clientX,
      y: evento.clientY,
      acimut: camaraEstado.arrastreAcimut,
      elevacion: camaraEstado.arrastreElevacion
    };
    lienzo.setPointerCapture(evento.pointerId);
  });
  const soltar = () => {
    arrastre = null;
  };
  lienzo.addEventListener('pointerup', soltar);
  lienzo.addEventListener('pointercancel', soltar);

  /* ---------- Revelado de la luz (uRevelado) ----------
     La luz sube de los valles a las cumbres según baja la página y vuelve a
     apagarse al subir: «de la oscuridad a la luz». Con el mapa centrado ya
     está todo iluminado. */
  const luzSegunScroll = () => {
    if (movimientoReducido()) return 1;
    const caja = mapa.getBoundingClientRect();
    const alto = window.innerHeight;
    // 0 al asomar por abajo; 1 con el mapa centrado (o su borde superior arriba, si no cabe entero).
    const fin = Math.max((alto - caja.height) / 2, alto * 0.12);
    return limitar((alto * 0.85 - caja.top) / (alto * 0.85 - fin), 0, 1);
  };

  /* ---------- Franjas de los mundos (INTERPRETACIÓN, no dato etnográfico) ----------
     El relato habla de un mundo blanco arriba, uno rojo abajo y uno intermedio
     entre ambos. Para el mapa se traducen a franjas de altitud del relieve real
     del territorio (175–5.309 m):
       blanco > 4.000 m (nieves y cumbres) · intermedio 1.200–4.000 m · rojo < 1.200 m (piedemonte).
     Cada marcador cae en la suya por la altitud de su punto (5.309, 2.332 y 466 m). */
  const FRANJAS = [
    { desde: 4000, hasta: Infinity, color: colores.nieve },   // mundo blanco de arriba
    { desde: 1200, hasta: 4000, color: colores.linea },       // mundo intermedio (crema: se distingue de la luz cálida)
    { desde: -Infinity, hasta: 1200, color: colores.acento }  // mundo rojo de abajo
  ];
  const franjaDe = (boton) => {
    const { lat, lon } = ui.datos.get(boton);
    const altitud = ui.altitudEn(lat, lon);
    return FRANJAS.find(({ desde, hasta }) => altitud >= desde && altitud < hasta) ?? null;
  };
  let franjaDestino = 0; // intensidad objetivo del resalte (0 sin mundo elegido)

  /** Resalta la franja de altitud del marcador elegido. */
  const resaltarFranja = (boton) => {
    const franja = franjaDe(boton);
    if (!franja) return;
    uniformes.uFranja.value.set(Math.max(franja.desde, minimo - 100), Math.min(franja.hasta, maximo + 100));
    uniformes.uFranjaColor.value.copy(franja.color);
    franjaDestino = 1;
  };

  /* ---------- Zonas: entrada y botones de la leyenda ---------- */
  const zonaDestino = {
    resguardo: uniformes.uZonaResguardo.value,
    parque: uniformes.uZonaParque.value
  };
  ui.alCambiarZona = (id, activa) => {
    if (!(id in zonaDestino)) return;
    zonaDestino[id] = activa ? 1 : ZONA_ATENUADA;
  };

  /* ---------- Vuelo hacia un marcador ---------- */
  ui.alCambiarMarcador = (boton) => {
    if (!puntosMarcador.has(boton)) return;
    // Se acerca hasta DISTANCIA_CERCA, pero sin dejar fuera a los otros marcadores
    // (en móvil, sin órbita táctil, quedarían inalcanzables).
    marcadorEnfocado = boton;
    encuadrar();
    resaltarFranja(boton);
  };
  // Si se eligió un mundo antes de que arrancara el 3D, se aplica ahora.
  if (ui.activo) ui.alCambiarMarcador(ui.activo);

  /* ---------- Bucle de render (solo con el mapa visible y la pestaña activa) ---------- */
  let visible = false;
  let idFotograma = 0;
  let ultimo = performance.now();
  let tiempo = 0;
  let listo = false;

  const fotograma = (ahora) => {
    idFotograma = 0;
    try {
      leerCajas(); // lecturas del DOM antes de cualquier escritura del fotograma
      const dt = Math.min((ahora - ultimo) / 1000, 0.1);
      ultimo = ahora;
      if (!movimientoReducido()) tiempo += dt;
      uniformes.uTiempo.value = tiempo;

      // Suavizados (cuanto mayor el factor, más rápido llega).
      const suave = (velocidad) => 1 - Math.exp(-dt * velocidad);
      camaraEstado.objetivo.lerp(camaraEstado.objetivoDestino, suave(2.2));
      camaraEstado.distancia += (camaraEstado.distanciaDestino - camaraEstado.distancia) * suave(2.2);
      camaraEstado.punteroSuave.lerp(camaraEstado.puntero, suave(3));
      camaraEstado.desplazamiento.lerp(camaraEstado.desplazamientoDestino, suave(2.2));
      // La niebla y el halo acompañan a la distancia de la cámara.
      uniformes.uNiebla.value.set(camaraEstado.distancia * 0.9, camaraEstado.distancia * 2.2);
      uniformes.uRadioHalo.value = limitar(camaraEstado.distancia * 0.03, 2, 6);
      const luz = luzSegunScroll();
      uniformes.uRevelado.value += (luz - uniformes.uRevelado.value) * (movimientoReducido() ? 1 : suave(6));
      if (Math.abs(luz - uniformes.uRevelado.value) < 0.0005) uniformes.uRevelado.value = luz;

      colocarCamara(tiempo);
      camara.updateMatrixWorld();

      if (punteroDentro && (punteroMovido || !movimientoReducido())) {
        cursorSobreRelieve = actualizarPuntero();
        punteroMovido = false;
      } else if (!punteroDentro) {
        cursorSobreRelieve = false;
      }
      const haloDestino = punteroDentro && cursorSobreRelieve ? 1 : 0;
      uniformes.uCursorActivo.value += (haloDestino - uniformes.uCursorActivo.value) *
        (movimientoReducido() ? 1 : suave(8));
      uniformes.uFranjaActiva.value += (franjaDestino - uniformes.uFranjaActiva.value) *
        (movimientoReducido() ? 1 : suave(4));
      uniformes.uZonaResguardo.value += (zonaDestino.resguardo - uniformes.uZonaResguardo.value) *
        (movimientoReducido() ? 1 : suave(5));
      uniformes.uZonaParque.value += (zonaDestino.parque - uniformes.uZonaParque.value) *
        (movimientoReducido() ? 1 : suave(5));
      // Las zonas aparecen en la primera mitad del recorrido de la luz.
      uniformes.uZonasEntrada.value = limitar(uniformes.uRevelado.value * 2, 0, 1);

      proyectarMarcadores();
      proyectarRotulos();
      renderizador.render(escena, camara);

      if (!listo) {
        listo = true;
        ui.modo3D = true;
        mapa.classList.add('mapa--listo');
      }
    } catch (error) {
      console.warn('[mapa.js] Error al dibujar el mapa 3D; se vuelve al respaldo 2D.', error);
      detener();
      volverAlRespaldo(mapa, ui);
      return;
    }
    programar();
  };

  const programar = () => {
    if (!idFotograma && visible && !document.hidden) idFotograma = requestAnimationFrame(fotograma);
  };
  const detener = () => {
    if (idFotograma) cancelAnimationFrame(idFotograma);
    idFotograma = 0;
  };

  document.addEventListener('visibilitychange', () => {
    ultimo = performance.now();
    if (document.hidden) detener();
    else programar();
  });

  // Cámara inicial y lectura con altitud. Los shaders se compilan en paralelo
  // (compileAsync) antes del primer render para no bloquear el hilo principal.
  colocarCamara(0);
  ui.escribirLectura(ui.textoActivo());
  ajustarTamano();
  if (typeof renderizador.compileAsync === 'function') await renderizador.compileAsync(escena, camara);
  await cederHilo();

  const observador = new IntersectionObserver(([entrada]) => {
    visible = entrada.isIntersecting;
    if (!visible) {
      detener();
      return;
    }
    ultimo = performance.now();
    programar();
  }, { rootMargin: '100px 0px' });
  observador.observe(mapa);
};

/** Si el 3D falla: quita mapa--listo y vuelve a colocar los marcadores en 2D. */
const volverAlRespaldo = (mapa, ui) => {
  mapa.classList.remove('mapa--listo');
  ui.modo3D = false;
  ui.alCambiarMarcador = () => {};
  ui.alCambiarZona = () => {};
  ui.colocarRespaldo();
};

/* ==========================================================================
   Arranque
   ========================================================================== */
/* La UI se inicia ya; el 3D (Three.js, PNG, malla y shaders: lo más pesado de
   la página) espera a que el mapa esté a menos de una pantalla de distancia,
   para no competir con la carga inicial. */
const mapa = document.querySelector('[data-mapa]');
if (!mapa) {
  console.warn('[mapa.js] No hay [data-mapa] en la página: no se inicia el mapa.');
} else {
  const ui = iniciarInterfaz(mapa);

  const arrancar3D = async () => {
    try {
      await iniciar3D(mapa, ui);
    } catch (error) {
      console.warn('[mapa.js] Relieve 3D no disponible; se usa el respaldo 2D.', error);
      volverAlRespaldo(mapa, ui);
    }
  };

  if ('IntersectionObserver' in window) {
    const vigia = new IntersectionObserver((entradas) => {
      if (!entradas.some((entrada) => entrada.isIntersecting)) return;
      vigia.disconnect(); // una sola vez
      arrancar3D();
    }, { rootMargin: '100% 0px' });
    vigia.observe(mapa);
  } else {
    arrancar3D();
  }
}
