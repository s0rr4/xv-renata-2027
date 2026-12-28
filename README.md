# XV de Renata Sinai

Invitación hecha con Astro y Tailwind CSS. La dirección artística mezcla Talavera azul y blanca con una noche isleña de verano. Las animaciones son ligeras y respetan la preferencia del dispositivo por reducir movimiento.

## Desarrollo

Necesitas Node.js 22.23.4 o superior.

```sh
npm install
npm run dev
```

Para comprobar la versión que se publica:

```sh
npm run build
npm run preview
```

## Personalización

- Cambia nombre, textos y recuerdos en `src/pages/index.astro`.
- Actualiza fecha y hora en ese archivo y en `src/layouts/BaseLayout.astro`. La cuenta regresiva usa inicialmente la zona horaria del centro de México (UTC−6).
- Cambia el lugar cuando esté confirmado.
- La galería usa archivos dentro de `public/media/`; se acomoda a distintos tamaños de pantalla y los videos no se descargan hasta que alguien presiona reproducir.
- Las copias publicables de `public/media/` se optimizaron y se limpiaron de metadatos. La carpeta original `fotos y videos/` se queda local y está ignorada por Git para no subir esos archivos originales al repositorio.
- Las fotos y videos incluidos son ejemplos familiares. Antes de publicar el enlace, confirma que Renata y su familia estén de acuerdo con compartirlos públicamente.
- El clip original `3GP` se preparó como MP4 para que los navegadores puedan reproducirlo.

## Guardar confirmaciones en Google Sheets

El proyecto incluye `apps-script/Code.gs`. Cuando se autorice, registra fecha, nombre y número de personas en una pestaña llamada `Confirmaciones` de la hoja de Renata.

1. Abre la hoja con una cuenta que tenga permiso de **Editor**. El enlace compartido que pude abrir aparece como acceso anónimo de lectura, así que no pude añadir el script desde aquí.
2. En la hoja, elige **Extensiones → Apps Script**, pega el contenido de `apps-script/Code.gs` y guarda.
3. En Apps Script, elige **Implementar → Nueva implementación → Aplicación web**. Ejecutar como: **tu cuenta**; acceso: **Cualquier persona**. Google te pedirá autorizar el acceso a la hoja.
4. Copia la URL de la aplicación web que termina en `/exec`.
5. Pégala en `APPS_SCRIPT_URL` dentro del script al final de `src/pages/index.astro`, y vuelve a publicar.

No pongas contraseñas ni tokens en el sitio. La aplicación web queda accesible públicamente para registrar respuestas; comparte la invitación solo con los invitados y revisa la hoja antes del evento. Si no quieres publicar ese endpoint, deja la URL vacía: el formulario avisará que aún no está conectado.

## Publicar con GitHub Pages

El flujo `.github/workflows/deploy.yml` compila y publica el sitio automáticamente al subir cambios a `main`.

1. Sube el proyecto a un repositorio de GitHub.
2. En **Settings → Pages**, elige **GitHub Actions** como fuente de publicación.
3. Espera a que termine el workflow **Deploy invitation to GitHub Pages**. GitHub mostrará el enlace público en esa sección.

La configuración adapta automáticamente las rutas de imágenes y videos al nombre del repositorio.
