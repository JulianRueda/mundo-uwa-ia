# AGENTS.md — Agentes de IA del proyecto

Este proyecto se construyó con un equipo de cinco agentes definidos por el alumno en `.github/agents/` (copia idéntica en `.opencode/agents/` para OpenCode). Cada agente es un archivo Markdown con su rol y sus reglas; Claude Code (app de escritorio, modelos Claude Opus 5.5 y 5.6) los ejecutó como subagentes reales, uno por tarea, siguiendo esas instrucciones.

| Agente | Archivo | Rol | Qué produjo en este proyecto |
|---|---|---|---|
| **Emma** | `emma.agent.md` | Analiza el diseño y coordina | Lectura del Figma (estructura, medidas, colores, tipografía), dirección de arte, contrato técnico BEM y de estados CSS ⇄ JS en `PLAN.md`, preparación de recursos (`assets/`), coordinación, integración y documentación |
| **Timmy** | `timmy.agent.md` | HTML semántico + BEM | `index.html` (landing única con anclas) y `assets/favicon.svg` |
| **Pedro** | `pedro.agent.md` | CSS a partir del análisis de Emma y el HTML de Timmy | `css/tokens.css`, `base.css`, `layout.css`, `inicio.css`, `historia.css`, `universo.css`, `autor.css` |
| **Maria** | `maria.agent.md` | JavaScript estricto (IIFE, arrow functions) | `js/comun.js`, `js/texto.js`, `js/mapa.js` (mapa 3D del territorio U’wa con Three.js). `js/compra.js` existió para el formulario simulado y se eliminó al enlazar la compra real |
| **Kevin** | `kevin.agent.md` | Revisión con la rúbrica de entrega final | Informe de revisión y correcciones delegadas a Timmy, Pedro y Maria |

## Flujo de trabajo

```
Usuario ─► Emma (análisis Figma + PLAN.md + recursos)
             │
             ▼
           Timmy (index.html)
             │
     ┌───────┴────────┐
     ▼                ▼
   Pedro (css/)     Maria (js/)      ← en paralelo, cada uno en su carpeta
     └───────┬────────┘
             ▼
           Kevin (revisión con la rúbrica) ─► correcciones a Timmy / Pedro / Maria
             │
             ▼
           Emma (integración, prueba en navegador, documentación)
```

## Reglas de coordinación

- **PLAN.md** es la fuente compartida: análisis, contrato de clases BEM, ganchos `data-*` y contrato de estados (qué clase o custom property pone el JS y cómo la pinta el CSS). Así Pedro y Maria pudieron trabajar a la vez sin pisarse.
- **TASK.md** registra las tareas de cada agente (pendiente → en curso → completada) y solo se marca «completada» tras comprobarla.
- Cada agente edita solo sus archivos y su sección de PLAN.md / TASK.md. Los cambios de HTML que necesitan Pedro o Maria se piden a Emma.
- Nada se da por verificado sin comprobarlo: los agentes indican lo que no pudieron probar.
