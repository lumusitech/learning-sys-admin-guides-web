# learning-sys-admin-guides-web

Sitio de estudio para las guías de sysadmin/SRE de
[`learning-sys-admin-guides`](https://github.com/lumusitech/learning-sys-admin-guides).

**Estado:** PoC. El contenido markdown vive en `content/` como andamio temporal;
la versión final tendrá contenido propio.

## Stack

- Astro 7 + TypeScript strict
- Tailwind 4 (`@tailwindcss/vite`, tokens en `@theme`, sin `tailwind.config.js`)
- Shiki con dual theme (`github-light` / `github-dark-default`)
- Mobile-first: el celular es la superficie principal de estudio

## Desarrollo

```bash
pnpm install
pnpm dev         # http://localhost:4321
pnpm build       # genera dist/
pnpm check       # tipos
pnpm lint:icons  # coherencia de iconos en los títulos
pnpm lint:language  # español neutro (sin voseo ni regionalismos)
pnpm lint:content   # frontmatter, links internos y anclas (tras build)
pnpm test           # unitarios
pnpm test:e2e       # e2e + accesibilidad + presupuestos
pnpm verify         # toda la cadena
pnpm new:guide <section> <slug>  # scaffold de un documento
pnpm sync           # sincroniza contenido + allowlist desde upstream
pnpm migrate:content --section=guides  # migra una sección importada
pnpm sync:allowlist <sourceDir>  # refresca el allowlist de ids upstream
pnpm sync:labs <sourceDir>       # copia assets de labs a public/labs
pnpm lint:assets                 # valida links a assets de labs
pnpm check:dist                  # falla si el build supera 80 MB
pnpm labs:pack                   # genera los ZIP de labs en dist-labs/
```

Mapa de módulos, flujo de datos y ruta del contribuidor en
[`docs/architecture.md`](docs/architecture.md). Deploy, PWA y política de
actualizaciones en [`docs/deploy.md`](docs/deploy.md).

## Convenciones de contenido

- **Idioma:** español neutro, con "tú" imperativo. Reglas y tabla de conversión
  en [`docs/content-style.md`](docs/content-style.md); lo valida `pnpm lint:language`
  (corre en CI).
- **Iconos:** set canónico y reglas en [`docs/icon-system.md`](docs/icon-system.md).
  Lo valida `pnpm lint:icons` (corre en CI): todo título necesita un icono del set.
- **Guides nuevos:** usar `pnpm new:guide <section> <slug>` (scaffold desde
  [`docs/guide-template.md`](docs/guide-template.md), valida el icono y respeta `meta`).
- **Cabeceras:** los metadatos del encabezado (requisitos, herramientas, archivos,
  enlaces) van en `meta:` del frontmatter y los renderiza `DocMeta`; no se escriben
  a mano en el cuerpo.
- **Advertencias:** usar `:::callout{state=warning|tip|danger label="..."}` en vez de
  blockquotes ad-hoc.
- CI en `.github/workflows/ci.yml`: `lint:icons` + `lint:language` + `check` + `build`
  + `lint:content` + tests (unitarios, e2e, a11y y presupuestos) en cada PR.

## Flujo de trabajo

- `main` protegida: solo PR con al menos una aprobación.
- Ramas `feat/*`, `fix/*`, `content/*`, `chore/*`.
- El contenido se sincroniza con `pnpm sync` (clona el upstream) o
  `pnpm sync --source=<dir>`; reescribe links y refresca
  `scripts/pending-sync.json`. La importación masiva requiere migración de
  iconos/idioma/cabeceras y se revisa aparte.
