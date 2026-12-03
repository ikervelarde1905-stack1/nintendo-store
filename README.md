# Nintendo Store

Repositorio público con los archivos fuente separados del proyecto Nintendo Store. No es una publicación del sitio web.

## Estructura

- `index.html`: página principal y referencias a los archivos.
- `componentes/header.html`: encabezado.
- `componentes/main.html`: contenido principal, catálogo y carrito.
- `componentes/footer.html`: pie de página sencillo.
- `css/estilos.css`: estilos.
- `js/conector.js`: carga de componentes e interacciones.

## Abrir el proyecto

Para que el navegador permita cargar los componentes con `fetch`, ejecuta el proyecto mediante un servidor web local (no abriendo `index.html` directamente como archivo). Por ejemplo, con Python instalado, desde la carpeta del proyecto ejecuta `python -m http.server 8000` y visita `http://localhost:8000`.