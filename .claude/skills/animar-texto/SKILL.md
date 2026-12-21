---
name: animar-texto
description: Añade o cambia la animación, el color o el gesto de un texto de Mundo U'wa. Úsala para que una palabra actúe lo que cuenta o para animar un texto nuevo con el scroll.
---

# Animar un texto

`js/texto.js` mueve todos los textos con el scroll y los deshace al subir. No hace falta escribir JavaScript: basta con marcar el HTML.

## Animar un texto entero
Añade `data-animar` al elemento, siempre que no contenga enlaces ni botones:
- `letras`: títulos grandes. `palabras`: párrafos. `escritura`: máquina de escribir. `descifrar`: etiquetas cortas.

Para que los hijos de un bloque entren escalonados: `class="revelar" data-revelar`.

## Dar color y gesto a unas palabras del relato
```html
<span class="matiz matiz--rojo matiz--sube">rojo abajo</span>
```
- Colores: `blanco`, `rojo`, `azul`, `amarillo`, `oscuro`, `mezcla`, `intermedio`.
- Gestos: `baja`, `sube`, `seca`, `fluye`, `junta`, `piensa`, `apaga`, `desvanece`, `balancea`, `quiebra`, `canta`.

El gesto debe corresponder a lo que dice el texto. Un gesto nuevo se escribe en `css/historia.css` a partir de `--p` (0 = sin llegar, 1 = en su sitio).

## Reglas
- **No cambies ni una letra del relato**: es el texto del autor. Solo se envuelven palabras.
- No atribuyas significado cultural a un color si no está en el relato o en una fuente citada.
- No escribas variables de animación en `<html>`: recalcula toda la página y rompe la fluidez.

## Comprobar
Baja y sube por el texto: debe completarse, deshacerse y volver a su estado inicial. Prueba también «Ocultar texto».
