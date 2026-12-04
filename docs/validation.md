# Validación de portfolio v1

Fecha: 4 de diciembre de 2026.

## Implementación

Presentación, sobre mí, siete especializaciones, seis proyectos, metodología, diez tecnologías, investigación exploratoria, experiencia, formación y contacto. Filtros, fichas `dialog`, menú móvil, avatar con fallback y CV/contactos opcionales.

Se utilizaron los datos suministrados. Problema y solución reformulan las descripciones del pedido. No se asignaron stacks ni estados desconocidos. No se accedió a repositorios empresariales ni se copiaron bases de datos o credenciales.

## Pruebas realizadas

- HTML: IDs únicos, anclas existentes y archivos referenciados presentes.
- JSON: seis proyectos con IDs únicos y todos los campos configurables.
- HTTP local: respuesta 200 de index, CSS, JS, ambos JSON y favicon.
- Navegador Chromium integrado: seis tarjetas y avatar cargados.
- Filtros: Todos = 6; Energía & datos = 4; IA & automatización = 2.
- Ficha MATER: contenido, MILP y enlace público correctos. Escape cierra y devuelve foco al botón de origen.
- Móvil: menú abre; Sobre mí actualiza el ancla y cierra el menú.
- Viewports 390 × 844, 768 × 1024 y 1440 × 1000: sin desbordamiento horizontal, comprobado mediante DOM.
- CV ausente: oculto. Contactos y demos no configurados: sin botones.
- Consola: sin errores ni advertencias durante las pruebas.
- Perfil, avatar y tesis-mater en GitHub: HTTP 200.
- Aproximadamente 34 KB de HTML, CSS, JS y JSON combinados; sin fuentes ni paquetes externos. Avatar remoto adicional.
- Accesibilidad revisada en código y navegador: idioma, títulos, navegación semántica, skip link, foco visible, nombres accesibles, aria-expanded, aria-pressed, diálogo nativo, retorno de foco y movimiento reducido.

## Limitaciones

- Se generaron e inspeccionaron capturas en la sesión; la herramienta recorta la imagen cuando el viewport de escritorio supera el panel. No se entregan como capturas completas ni como certificación visual de escritorio. El layout se midió mediante DOM.
- No se ejecutó auditoría formal WCAG/Lighthouse ni pruebas con Safari, Firefox o dispositivos físicos.
- No se proporcionaron CV ni videos, por lo que esos archivos reales no se probaron.
- La disponibilidad futura de servicios externos no está garantizada.
- Sin JavaScript permanece el contenido profesional y un enlace alternativo a MATER; el catálogo interactivo requiere JavaScript y HTTP.
- GitHub Pages no se activó ni se fusionó main.

## Revisión antes de publicar

Confirmar datos y fotografía, revisar visualmente en un navegador de escritorio de ancho completo y un móvil, y agregar solo medios autorizados. Al configurar el CV, comprobar descarga y ocultamiento cuando falte el PDF.
