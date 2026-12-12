# Informes de Inteligencia — web en GitHub Pages

Web estática (Jekyll) que GitHub construye y publica sola. No necesitas instalar nada en tu ordenador.

## Publicar la web por primera vez

1. En GitHub, crea un repositorio **público** (p. ej. `almenara`). Si lo llamas `TU_USUARIO.github.io`, la web quedará en la raíz `https://TU_USUARIO.github.io/`.
2. Sube estos archivos (arrastrándolos en *Add file → Upload files*, o con `git push`).
3. Ve a **Settings → Pages**, en *Source* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y guarda.
4. En 1–2 minutos estará en `https://TU_USUARIO.github.io/almenara/`.

## Añadir un informe

1. Copia `PLANTILLA.md` a `_informes/AAAA-MM-DD-titulo-corto.md`.
2. Rellena la cabecera (título, fecha, resumen, TLP, confianza, región, etiquetas) y escribe el cuerpo en Markdown.
3. Si tienes PDF, súbelo a `assets/pdf/` y pon su ruta en `pdf:`. Se mostrará un botón de descarga y el PDF incrustado.
4. Haz commit. GitHub reconstruye la web automáticamente.

Se puede hacer todo desde la web de GitHub (botón *Add file*), sin usar la terminal.

## Personalizar

- Título, descripción y autor: `_config.yml`
- Página "Acerca de": `acerca.md`
- Colores y tipografía: `assets/css/style.css`
- Borra `_informes/2026-12-12-informe-de-ejemplo.md` cuando tengas tu primer informe.

## ⚠️ Antes de publicar

El repositorio y la web son **públicos**. No subas nada con TLP:AMBER/RED, datos personales de terceros ni metadatos sensibles (revisa las propiedades de los PDF: autor, rutas, software).
