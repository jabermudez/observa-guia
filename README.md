# Observa · Prometheus y Grafana

Guía estática en español. Recorrido de 20 horas con Ubuntu Server 24.04 LTS, Prometheus, Node Exporter, Grafana OSS y Alertmanager. Incluye preparación de la VM, servicios, una aplicación de prueba, receptor de notificaciones, proyecto final y publicación.

## Abrir

Abre index.html en un navegador. No requiere compilación ni conexión para leer el contenido. Los enlaces oficiales y las instalaciones del laboratorio sí requieren Internet. Para vista local por HTTP, desde esta carpeta ejecuta `python -m http.server 8765` y abre `http://localhost:8765`.

## Archivos

- index.html: guía completa.
- style.css: estilos responsivos e impresión.
- app.js: navegación, búsqueda, copia y progreso local.
- laboratorio/: archivos completos de ejemplo y tablero importable.
- laboratorio.zip: copia descargable del material de laboratorio.
- .nojekyll: publicación directa sin procesador Jekyll.

## GitHub Pages desde main

1. Crea una cuenta de GitHub, verifica el correo e inicia sesión.
2. Crea un repositorio público llamado observa-guia y añade un README.
3. Comprueba que la rama predeterminada sea main. Si no, renómbrala desde la vista de ramas.
4. En Add file > Upload files, sube el contenido de esta carpeta a la raíz, incluyendo laboratorio como carpeta. No subas solamente el ZIP ni una carpeta superior que encierre index.html.
5. Confirma los cambios en main. Si no pudiste subir .nojekyll, créalo con Add file > Create new file.
6. En Settings > Pages, selecciona Deploy from a branch, main y /(root). Guarda.
7. Espera a que pages build and deployment termine en verde en Actions.
8. Usa Visit site en Settings > Pages. La URL contiene tu nombre de usuario y /observa-guia/. Puede tardar hasta diez minutos.
9. Comprueba navegación, estilos, copia y descargas en una ventana privada y en móvil.

GitHub Pages publica la guía; no ejecuta Prometheus ni los programas Python. No publiques credenciales, bases de datos o capturas que contengan información privada. El progreso se guarda únicamente en el navegador.

## Alcance

El recorrido principal usa Windows x86-64 como anfitrión y una VM Ubuntu amd64. Los servicios escuchan en loopback de Ubuntu y se acceden mediante túneles SSH. No se necesita Docker, una cuenta de Grafana Cloud ni hardware de red físico.

Referencias y versiones verificadas documentalmente el 1 de diciembre de 2026. Los nombres de menús pueden cambiar. Las instrucciones de validación de cada componente forman parte del recorrido; la disponibilidad de descargas futuras no está garantizada.
