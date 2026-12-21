# GIT.md — Flujo de Git del proyecto

## Repositorio
- Rama principal: `main` (publicada en GitHub Pages desde la raíz).
- [`.gitignore`](.gitignore): deja fuera archivos del sistema, dependencias y la configuración local de Claude Code (las skills del proyecto sí se suben).
- [`.gitattributes`](.gitattributes): finales de línea LF en todos los equipos, imágenes tratadas como binarios y diffs legibles por tipo de archivo.
- Los recursos pesados se optimizan antes de subirlos: la portada original (14,6 MB) no está en el repositorio, solo sus versiones WebP/JPG de 640 y 1000 px.

## Convención de commits
Mensajes en español, en imperativo, con un prefijo de tipo:

| Prefijo | Uso |
|---|---|
| `docs:` | PLAN, TASK, AGENTS, SKILLS, GIT, README |
| `feat:` | nueva sección o interacción |
| `style:` | CSS y tokens |
| `fix:` | corrección (por ejemplo, las de la revisión de Kevin) |
| `chore:` | configuración y recursos |

Cuando un commit contiene código generado por IA, el mensaje lo indica con la línea `Co-Authored-By` del asistente.

## Historial inicial
El proyecto se construyó antes de crear el repositorio, así que los primeros commits se hicieron juntos el 21/12/2026 y agrupan los archivos por área, no por fecha de trabajo. El orden real de cada tarea está en `TASK.md` y `PLAN.md`.

Después, un commit por cada cambio manual (ilustraciones, textos definitivos, coordenadas confirmadas…) para que se vea qué partes son del alumno.

## Publicación
- Repositorio: https://github.com/JulianRueda/mundo-uwa-ia
- GitHub Pages desde `main` / raíz: https://julianrueda.github.io/mundo-uwa-ia/
- Cada `git push` a `main` vuelve a publicar la web en uno o dos minutos. Si cambias un CSS o un JS, sube su `?v=` en `index.html`.
