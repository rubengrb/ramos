# Rubén Ramos · sitio web profesional (PWA)

Sitio estático en español e inglés (`/en/`) para presentar servicios de procesos, software a medida, ciberseguridad y dirección técnica de proyectos TI.

- **PWA:** se puede instalar y las páginas visitadas funcionan sin conexión (`manifest.webmanifest`, `sw.js`, `offline.html`).
- **Paletas:** 11 paletas de color en `assets/danze.css` (A por defecto, G estilo Danze). Se aplican con el atributo `data-palette` en `<html>`.
- **Sin compilación:** HTML, CSS y JS puros; las rutas son relativas, así que funciona en cualquier subcarpeta (GitHub Pages).
- **Contacto:** formulario vía FormSubmit y WhatsApp.

## Publicar
GitHub Pages desde la rama `main`, carpeta raíz. Al cambiar archivos, sube el número de versión `V` en `sw.js` para que los visitantes reciban lo nuevo.

## Configuración (`config.json`)
Paleta de color (A–K), WhatsApp y enlace de agenda. Abre `admin.html` en el sitio publicado, elige las opciones, pulsa **Copiar** y pega el resultado en `config.json` (botón *Editar en GitHub*). Al terminar de publicar GitHub Pages, los visitantes ven el cambio al recargar.

## Nota
El panel de administración (`admin.html`) en GitHub Pages funciona en modo archivo (genera `config.json`, no guarda nada por sí solo); dentro del sitio publicado como artefacto de Claude guarda directo con tu cuenta.
