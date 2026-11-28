# Rubén Ramos · sitio web profesional (PWA)

Sitio estático en español e inglés (`/en/`) para presentar servicios de procesos, software a medida, ciberseguridad y dirección técnica de proyectos TI.

- **PWA:** se puede instalar y las páginas visitadas funcionan sin conexión (`manifest.webmanifest`, `sw.js`, `offline.html`).
- **Paletas:** 11 paletas de color en `assets/danze.css` (A por defecto, G estilo Danze). Se aplican con el atributo `data-palette` en `<html>`.
- **Sin compilación:** HTML, CSS y JS puros; las rutas son relativas, así que funciona en cualquier subcarpeta (GitHub Pages).
- **Contacto:** formulario vía FormSubmit y WhatsApp.

## Publicar
GitHub Pages desde la rama `main`, carpeta raíz. Al cambiar archivos, sube el número de versión `V` en `sw.js` para que los visitantes reciban lo nuevo.

## Nota
El panel de administración (`admin.html`) está incluido, pero solo se desbloquea dentro del sitio publicado como artefacto de Claude, con tu cuenta. En GitHub Pages muestra un aviso de acceso bloqueado y no cambia nada.
