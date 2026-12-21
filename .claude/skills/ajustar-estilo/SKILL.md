---
name: ajustar-estilo
description: Cambia colores, tipografía, espacios o ritmo de las animaciones de Mundo U'wa. Úsala cuando se pida modificar el aspecto o la velocidad sin cambiar la estructura.
---

# Ajustar el estilo

Todos los valores de diseño viven en `css/tokens.css`. Cambia ahí el token; no escribas valores sueltos en otras hojas.

## Qué token tocar
| Ajuste | Tokens |
|---|---|
| Colores de los mundos en el relato | `--matiz-blanco`, `--matiz-rojo`, `--matiz-azul`, `--matiz-amarillo`, `--matiz-oscuro` |
| Fuerza de los gestos del texto | `--gesto-recorrido`, `--gesto-onda`, `--gesto-lateral`, `--gesto-giro`, `--gesto-brillo`, `--gesto-desenfoque` |
| Suavidad del scroll | `--suavizado-scroll` (ms; más alto, más suave y perezoso) |
| Letras que se mueven a la vez | `--recorrido-letras`, `--recorrido-palabras`, `--recorrido-escritura`, `--recorrido-descifrar`, `--recorrido-revelar` |
| Mapa | `--mapa-*` y `--mapa-zona-*` (en HEX: `js/mapa.js` los lee) |

## Reglas
- Sin `!important`, sin `transition: all` y sin ID en los selectores.
- Medidas en `rem`, `em`, `%`, `vh` o `vw`; los `@media`, en `px`.
- Contraste mínimo: 4,5:1 en texto normal y 3:1 en los títulos grandes del relato, medido con el blanco del grabado detrás.
- Respeta `prefers-reduced-motion`.

## Al terminar
1. Actualiza el comentario del token si cambia su función.
2. Sube el número `?v=` de los CSS y JS en `index.html`; si no, el navegador usa la copia antigua.
3. Comprueba a 375 y 1440 px que no hay scroll horizontal.
