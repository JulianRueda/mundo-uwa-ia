# SKILLS.md — Skills del proyecto y herramientas de IA

Una *skill* es un archivo Markdown con instrucciones para que un agente haga bien una tarea concreta.

## Skills de ajuste (propias de este proyecto)

Definen cómo hacer cada cambio en la web sin romper las decisiones ya tomadas:

| Skill | Cuándo se usa |
|---|---|
| [`ajustar-estilo`](.claude/skills/ajustar-estilo/SKILL.md) | Colores, tipografía, espacios y velocidad de las animaciones |
| [`animar-texto`](.claude/skills/animar-texto/SKILL.md) | Animación, color y gesto de los textos |
| [`ajustar-mapa`](.claude/skills/ajustar-mapa/SKILL.md) | Zonas, marcadores, relieve y mapa de Colombia |
| [`revisar-y-publicar`](.claude/skills/revisar-y-publicar/SKILL.md) | Revisión con la rúbrica y publicación en GitHub Pages |

Se escribieron al final del proyecto, a partir de lo aprendido al construirlo.

## Skills y herramientas usadas durante la construcción

Una *skill* es un paquete de instrucciones que se carga en el agente para una tarea concreta. Estas son las que se usaron en este proyecto y para qué.

| Skill / herramienta | Para qué se usó |
|---|---|
| **`/awwwards`** (skill personal del alumno, `~/.claude/skills/awwwards`) | Marco de dirección creativa: emoción, arquetipo (*Warm Editorial* que se abre a *Dark Immersive*), tipografía fluida con `clamp()`, curvas de easing, duraciones, revelados, anti-patrones a evitar y `prefers-reduced-motion` como experiencia de primera clase. Pedro y Maria leyeron sus referencias (`css-techniques.md`, `typography.md`, `motion-design.md`, `webgl-3d.md`). |
| **`figma-design-to-code`** (plugin de Figma) | Procedimiento para traducir el Figma a código: leer el contexto de diseño, usar la captura como objetivo visual, descargar los recursos y no usar URLs temporales de Figma. |
| **Figma MCP** (conector) | `get_metadata`, `get_design_context` y `get_screenshot` sobre el nodo `11:2011` para obtener estructura, medidas, colores, textos y capturas (`docs/figma/`). |
| **Navegador integrado** (Claude Browser) | Estudiar la referencia https://gokyo.lu y probar la landing en local (móvil, tablet, escritorio). |
| **Agentes del alumno** | Emma, Timmy, Pedro, Maria y Kevin (ver `AGENTS.md`). |
| **Python + Pillow** | Redimensionar la portada (2126×3028, 14,6 MB → WebP/JPG de 640 y 1000 px) y crear la imagen Open Graph y el modelo de elevación del Cocuy. |

## Datos externos

- **Relieve del territorio**: *Terrain Tiles* de AWS Open Data (Mapzen, formato Terrarium, zoom 10). Fuentes originales: SRTM y otras (NASA/USGS). Zona N 7.15 – S 6.05, O −72.56 – E −71.79, guardada como `assets/terreno/territorio-uwa-terrarium.png` (400×575 px, sin pérdida). La cima del recorte está en 6.4951 N, −72.2992 O: el Ritacuba Blanco.
- **Límites del Resguardo Unido U’wa y del PNN El Cocuy**: OpenStreetMap (relaciones 14487435 y 912564, licencia ODbL), en `assets/terreno/zonas-uwa.json`.
- **Three.js 0.170** desde jsDelivr (solo para el mapa 3D, con respaldo 2D si no carga).
- **Google Fonts**: Newsreader y Nunito Sans (las del Figma).
