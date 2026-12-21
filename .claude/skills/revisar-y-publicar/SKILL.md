---
name: revisar-y-publicar
description: Revisa Mundo U'wa con la rúbrica de la entrega y publica los cambios en GitHub Pages. Úsala antes de cada push o de entregar.
---

# Revisar y publicar

## 1. Revisar
- [ ] Un solo `h1`, encabezados sin saltos, `id` y `title` sin repetir.
- [ ] Clases BEM sin números; sin `onclick`, `style`, `<br>` ni `<hr>`.
- [ ] CSS sin `!important` y con los colores en `tokens.css`.
- [ ] `node --check` en `js/comun.js` y `js/texto.js`; `node --input-type=module --check < js/mapa.js`.
- [ ] Sin errores en la consola ni scroll horizontal a 375, 768 y 1440 px.
- [ ] Animaciones correctas al bajar y al subir; «Ocultar texto» funciona.
- [ ] Imágenes de menos de 900 KB y 2.000 px, con `alt`.
- [ ] Lighthouse en móvil y escritorio. Anota las puntuaciones reales y su fecha.

La rúbrica completa está en `.github/agents/kevin.agent.md`.

## 2. Documentar
- Añade una fila al «Historial del proyecto» de `PLAN.md` y la tarea a `TASK.md`.
- Si el cambio es del alumno, apúntalo en «Cambios realizados manualmente» del README.

## 3. Publicar
1. Sube el `?v=` de `index.html` si tocaste CSS o JS.
2. Haz un commit por cambio, con los prefijos de `GIT.md`.
3. `git push`. Pages tarda uno o dos minutos en actualizarse.
4. Abre https://julianrueda.github.io/mundo-uwa-ia/ y comprueba el cambio en la web publicada.
