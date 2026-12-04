# Matías Fusaro · Professional AI Portfolio

Web estática en español, construida con HTML5, CSS3 y JavaScript. Sin backend, paquetes, compilación ni servicios pagos. Preparada para GitHub Pages.

## Vista previa local

Ejecutar `python -m http.server 8000 --bind 127.0.0.1` desde la raíz y abrir http://127.0.0.1:8000. Detener con Ctrl+C. Abrir con `file://` no permite cargar los JSON mediante fetch.

## Archivos

- `index.html`: contenido profesional, navegación y estructura semántica.
- `styles.css`: paleta, componentes, adaptación responsive y movimiento reducido.
- `script.js`: filtros, diálogos, menú y configuración.
- `data/projects.json`: catálogo centralizado.
- `data/profile.json`: contacto y CV opcionales.
- `assets/images/`: favicon y futuras imágenes autorizadas.
- `assets/videos/`: futuros videos autorizados.
- `docs/`: documentación y futuro CV.
- `.nojekyll`: publicación estática sin procesamiento Jekyll.

## Actualizar proyectos

Editar o agregar objetos en `data/projects.json`. Usar JSON válido, sin comentarios ni comas finales.

| Campo | Contenido |
| --- | --- |
| `id` | Identificador único |
| `name`, `subtitle`, `description` | Nombre, subtítulo y resumen |
| `category` | `energy` o `ai`, define el filtro |
| `visual` | `dispatch`, `flow`, `bars`, `network`, `wave` o `agents` |
| `problem`, `solution` | Problemática y enfoque |
| `technologies` | Lista de tecnologías confirmadas; `[]` si se desconocen |
| `status` | Estado confirmado o `null` |
| `images` | Lista de objetos con `src` local y `alt` descriptivo |
| `video` | Ruta local o `null` |
| `repository`, `demo` | URL HTTPS pública verificada o `null` |

Ejemplo de imagen: `{"src":"assets/images/proyecto.webp","alt":"Descripción de la captura"}`. Comprimir imágenes y retirar información confidencial antes de agregarlas. Los SVG actuales son gráficos conceptuales, no capturas ni resultados reales. Las descripciones usan texto plano, no HTML.

Para videos, subir un MP4 autorizado a `assets/videos/` y asignar su ruta a `video`. Se usan controles nativos, carga de metadata y pausa al cerrar. Incluir subtítulos en el propio video cuando haya voz; una futura extensión puede agregar WebVTT. Los medios rotos se ocultan al fallar la carga.

## Fotografía

El retrato usa el avatar público `https://github.com/matufusaro.png?size=640`. Para una foto local, guardar un WebP/JPEG autorizado en `assets/images/` y cambiar `src` de `#portrait` en HTML, conservando dimensiones y texto alternativo. Si falla la imagen, aparecen las iniciales MF.

## Contacto y CV

En `data/profile.json`, mantener `null` para ocultar campos. Configurar `linkedin` con el perfil HTTPS autorizado y `email` con el correo que se desee publicar.

Para el CV, agregar un PDF autorizado en `docs/` y establecer `"cv": "docs/cv-matias-fusaro.pdf"`. El botón aparece solo si la ruta local responde a HEAD con tipo `application/pdf`. Los botones de demo y repositorio requieren URL HTTPS válida; verificar su disponibilidad manualmente antes de configurarlos (CORS impide garantizarla desde el navegador).

## Publicar en GitHub Pages

1. Revisar el PR de `feature/portfolio-v1` hacia `main` y fusionarlo manualmente una vez aprobado.
2. Abrir **Settings → Pages → Build and deployment** en el repositorio.
3. Seleccionar **Deploy from a branch**, rama **main**, carpeta **/(root)** y guardar.
4. Esperar el despliegue y revisar `https://matufusaro.github.io/` en móvil y escritorio.

Los recursos usan rutas relativas. No hay secretos ni bundler. El destino es GitHub Pages; esta entrega no activa hosting ni fusiona main.

## Calidad y próximos pasos

Ver [informe de validación](docs/validation.md). Mejoras futuras: capturas y demos autorizadas, CV, contacto, versión en inglés y auditoría con lectores de pantalla reales.
