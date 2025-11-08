CALENDARIO CONSUM — PWA OFFLINE

Contenido del paquete:
- Calendario_Consum_Mobile_V3.html
- manifest.json
- service-worker.js
- Logo-CONSUM-Coop..jpg

1) Probar localmente:
- Sirve la carpeta con un servidor HTTP (necesario para service worker), por ejemplo:
    python3 -m http.server 8000
- Abre en el móvil: http://TU_IP:8000/Calendario_Consum_Mobile_V3.html

2) Subir a hosting (Netlify/GitHub Pages):
- Sube todos los archivos al root del sitio (HTTPS necesario).
- Abre la URL en Android y selecciona 'Añadir a pantalla de inicio'.

3) Convertir a APK con Bubblewrap:
- Instala Node.js y Java (JDK).
- En terminal:
    npm install -g @bubblewrap/cli
    bubblewrap init --manifest=https://TU_DOMINIO/manifest.json
    bubblewrap build
- El APK se generará en la carpeta 'build'.

4) Notas:
- Icono con fondo blanco.
- Splash/theme color: #fb923c
- Orientación: vertical
- Offline: versión fija (no actualiza automáticamente)
