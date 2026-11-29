# Deploy y PWA

El sitio es estático: Astro genera `dist/` y GitHub Pages lo publica. No hay backend,
login, analítica ni base de datos.

## GitHub Pages

1. En el repositorio: **Settings → Pages → Build and deployment → Source:
   GitHub Actions**.
2. El workflow `.github/workflows/deploy.yml` se ejecuta al hacer push a `main`
   o manualmente con **Run workflow**.
3. URL: `https://lumusitech.github.io/learning-sys-admin-guides-web/`.

El workflow construye, comprueba el presupuesto de `dist` y publica el artefacto.
No publica `dist-labs/` ni los packs de los labs: esos viven en GitHub Releases.

## PWA y offline

El build genera:

- `dist/sw.js`: service worker con la lista de documentos y assets pequeños.
- `dist/version.json`: versión y política de actualización.
- `dist/manifest.webmanifest`: instalación en móvil/escritorio.

La primera visita online precarga la documentación. Después se puede leer sin
conexión. Los packs de laboratorio **no** se precachean; se descargan aparte en
PC/Mac desde la tarjeta del lab.

## Actualizaciones

Cada build calcula una versión a partir del commit y del contenido. El service
worker espera a que el usuario acepte; no activa la nueva versión por su cuenta.

- **Opcional** (por defecto): modal con “Actualizar ahora” y “Seguir con esta
  versión”. Si se pospone, se vuelve a ofrecer en otra visita.
- **Obligatoria**: `UPDATE_POLICY=required`. El modal no se puede cerrar; se usa
  para fixes de UI/UX. Se aplica cuando la app se abre con conexión.

Para un deploy manual obligatorio:

```bash
# En GitHub: Actions → Deploy a GitHub Pages → Run workflow → required
# O en local para probar:
UPDATE_POLICY=required pnpm build
```

También se puede fijar la variable de repositorio `UPDATE_POLICY=required` para
que el próximo push a `main` fuerce la actualización. Vuelve a `optional` cuando
ya no haga falta.

Limitación: sin backend no se puede forzar una actualización con la app cerrada.
El aviso aparece en la siguiente apertura/visibilidad con conexión, o cada 30
minutos mientras esté abierta.

## Instalación como app

- **iOS/iPadOS**: Safari → Compartir → Añadir a pantalla de inicio.
- **Android**: Chrome → menú → Instalar aplicación.
- **macOS**: Safari → Archivo → Añadir al Dock, o Chrome/Edge → Instalar.
- **Windows/Linux**: Chrome/Edge → Instalar aplicación.

## Comprobaciones

```bash
pnpm build
pnpm check:dist
pnpm preview
```

`check:dist` falla si el sitio supera 80 MB. Los datos de runtime de los labs
(QEMU, Terraform, state) están fuera de `public/` y no se publican.

## Dominio propio (más adelante)

Si se cambia de URL hay que actualizar:

- `site` y `base` en `astro.config.mjs`;
- `start_url` y `scope` en `public/manifest.webmanifest`;
- el `BASE` que usa el service worker (se genera desde `SITE_BASE`).

No es necesario para la beta en GitHub Pages.
