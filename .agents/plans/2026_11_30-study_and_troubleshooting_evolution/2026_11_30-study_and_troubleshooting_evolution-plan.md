---
name: 2026_11_30-study_and_troubleshooting_evolution
description: Plan maestro en 4 fases para evolucionar la plataforma con recursos externos curados (docs oficiales, videos, diagramas), modo guardia/troubleshooting en caliente, herramientas de estudio/autoevaluación y expansión del contenido de redes y sistemas
created_at: 2026-11-30T00:00:00Z
created_by:
  tool: opencode
  model:
    name: gemini-4-argon
    version: latest
    reasoning_effort: high
---

# Evolución a Plataforma de Estudio Profesional y Centro de Troubleshooting en Caliente

## Objetivo

Transformar `learning-sys-admin-guides-web` en una herramienta dual de máxima fiabilidad:

1. **Fuente de estudio y preparación profesional (SysAdmin / SRE / Redes):** con enlaces curados y tipados a documentación oficial, RFCs/IEEE, videos explicativos y diagramas/capturas externas (sin inflar el bundle offline), rutas de aprendizaje con seguimiento de progreso local (`localStorage`), flashcards de autoevaluación para entrevistas/guardias y cobertura completa del track de Redes L2/L3/VPN y herramientas críticas de Linux.
2. **Guía de trinchera y respuesta a incidentes (Modo Guardia / Troubleshooting):** con triaje interactivo por síntoma desde la portada, filtros activos por sección en el buscador global (`⌘K`), tablas `symptom-to-tool` y `troubleshooting-patterns` hiperconectadas directamente a los runbooks (`scenarios`) y herramientas (`guides`), y checklists interactivos en cliente para tildar pasos de diagnóstico en vivo desde el celular.

---

## Contexto y Arquitectura Actual (Lectura Obligatoria para el Modelo Ejecutor)

- **Repositorio:** `learning-sys-admin-guides-web`
- **Stack:** Astro 7 (procesador Markdown nativo Sätteri con plugins mdast/hast en `src/plugins/`) + Tailwind 4 (`@tailwindcss/vite`, tokens en `src/styles/global.css`) + TypeScript strict (`tsconfig.json`, prohibido usar `any`) + PWA offline-first (`scripts/build-pwa.mjs`, `src/scripts/pwa.ts`).
- **Base URL del sitio:** `/learning-sys-admin-guides-web` (exportada en `src/lib/site.mjs` como `SITE_BASE` y normalizada con barra final en `src/lib/base.ts` como `base`).

### Archivos Clave del Sistema

| Ruta | Responsabilidad actual |
|---|---|
| `src/content.config.ts` | Esquema Zod de la colección `docs` (`title`, `description`, `level`, `section`, `meta`, `draft`). |
| `src/components/DocMeta.astro` | Renderiza `meta` del frontmatter. Hoy `links` solo acepta `{ id: string, label?: string }` y resuelve rutas internas con `route(link.id)`. |
| `src/layouts/DocLayout.astro` | Layout de páginas de documentación (`SidebarNav`, `PageSearch`, `CardsToolbar`, `DocMeta`, `<article class="prose">`, `BottomNav`). |
| `src/layouts/BaseLayout.astro` | Layout base (`header` sticky con `TocMenu`, `SearchBar`, `ThemeToggle`, drawer móvil y carga de `src/scripts/enhance.ts`). |
| `src/pages/index.astro` | Portada con hero, contador de documentos y grilla de las 6 secciones (`guides`, `networks`, `scenarios`, `concepts`, `reference`, `labs`). |
| `src/pages/[...slug].astro` | Rutas estáticas de `content/**` + componente `LabDownload`. |
| `src/components/SearchBar.astro` | Diálogo `<dialog data-search-dialog>` de búsqueda global (`⌘K`). **Nota:** hoy renderiza las secciones como `<span>` estáticos sin comportamiento de filtro. |
| `src/scripts/search/global.ts` | Lógica cliente de búsqueda global difusa sobre `public/search-index.json`. |
| `src/scripts/search/global-view.ts` | Renderizado DOM de resultados de búsqueda global. |
| `src/scripts/enhance.ts` | Punto de entrada cliente que invoca `initX()` de cada módulo en `src/scripts/modules/`. |
| `src/styles/global.css` | Tokens de diseño (`--c-bg`, `--c-surface`, `--c-surface-2`, `--c-line`, `--c-fg`, `--c-muted`, `--c-accent`, `--c-success`, `--c-warning`, `--c-danger`) y estilos de `.prose`, `.callout`, `.sim`, `.cards`, `.toc-menu-panel`, `.search-dialog`. |

### Guardarraíles y Linters que DEBEN Pasar en Cada Fase (`pnpm verify`)

1. **`pnpm lint:icons` (`scripts/lint-icons.mjs`):**
   - Todo documento en `content/**/*.md` DEBE tener un icono al inicio del `title:` en el frontmatter, del `# H1` y de **todos** los `## H2`, seguido de un espacio normal (` `).
   - El icono DEBE pertenecer al set canónico declarado entre `<!-- icon-set:start -->` y `<!-- icon-set:end -->` en `docs/icon-system.md`. Si se introduce un icono nuevo en un `H1` o `H2`, primero hay que registrarlo en `docs/icon-system.md`.
2. **`pnpm lint:language` (`scripts/lint-language.mjs`):**
   - Escanea `content/`, `docs/` y `README.md`.
   - Falla si detecta voseo (`tenés`, `podés`, `ejecutá`, `mirá`, `fijate`, `vos`, etc.) o regionalismos (`acá`, `che`, `lindo`, `laburo`, etc.).
   - Regla: usar siempre **español neutro en segunda persona ("tú" imperativo: `ejecuta`, `verifica`, `revisa`, `aquí`)**. Ver tabla en `docs/content-style.md`.
3. **`pnpm lint:content` (`scripts/lint-content.mjs`):**
   - El `# H1` del cuerpo (sin el icono) debe coincidir **exactamente** con el `title:` del frontmatter (sin el icono).
   - `section` es obligatorio y debe coincidir con la carpeta de primer nivel (`guides`, `networks`, `scenarios`, `concepts`, `reference`, `labs`).
   - `level` es obligatorio en `guides` y `scenarios` (valores permitidos: `Básico`, `Intermedio`, `Avanzado`).
   - Todo enlace interno en el cuerpo Markdown debe ser absoluto con prefijo `/learning-sys-admin-guides-web/<section>/<slug>/` y **terminar en barra `/`**.
   - **Cuidado con `meta[].links`:** `scripts/lint-content.mjs` (línea 185) busca `^\s*-\s*id:\s*"([^"]+)"` en el YAML y valida que ese `id` exista en `content/`. Por tanto, los enlaces externos en `meta` **nunca** deben usar la clave `id:`; deben usar `href: "https://..."`.
4. **`pnpm check:dist` (`scripts/check-dist-size.mjs`) y Presupuestos E2E (`tests/e2e/quality.spec.ts`):**
   - `dist/` total debe pesar `< 80 MB`. Prohibido guardar videos pesados o imágenes binarias grandes en `public/`.
   - El CSS de entrada en `HOME` debe ser `< 90_000` bytes (90 KB) y el JS de entrada `< 300_000` bytes (300 KB).
   - Cero violaciones `critical` o `serious` de `@axe-core/playwright` en portada y páginas de documentación.
   - Cero desborde horizontal (`scrollWidth - clientWidth <= 1`) en viewports móviles de `320px` y `412px`.

### Reglas de Flujo de Trabajo para el Modelo Ejecutor

- **Ejecutar UNA SOLA FASE por sesión/PR**, a menos que el usuario pida explícitamente otra cosa.
- **Nunca hacer commit directo en `main`**: crear siempre una rama auxiliar descriptiva (`feat/phase-1-external-resources`, `feat/phase-2-hot-troubleshooting`, `feat/phase-3-study-tools`, `content/phase-4-networks-and-guides`).
- Mantener los módulos TypeScript de cliente en `src/scripts/` por debajo de ~150 líneas cada uno, con un comentario de cabecera explicando su responsabilidad y **cero `any`**.
- Al terminar una fase: correr `pnpm verify` completo, confirmar que todos los checks y tests están en verde, y hacer **STOP** para revisión o abrir la PR según indique el usuario.

---

## Fases de Implementación

---

### Fase 1: Sistema de Recursos Externos Curados (Docs Oficiales, Videos, Diagramas y Simuladores)

#### Objetivo
Permitir que cualquier guía, perfil de marca, concepto o escenario ofrezca enlaces externos verificados y clasificados visualmente (Documentación Oficial, RFC/Estándar, Video Explicativo, Diagrama/PCAP/Simulador Visual) tanto en la cabecera (`DocMeta`) como en una sección estandarizada al final del documento, sin comprometer el peso offline de la PWA.

#### Tareas Paso a Paso

1. **Extender el esquema de `meta` en `src/content.config.ts`:**
   - Actualizar el objeto dentro de `meta` para que cada item de `links` soporte enlaces internos (`id`) **o** enlaces externos (`href`), con un tipo opcional `kind`:
     ```ts
     const metaLinkSchema = z
       .object({
         id: z.string().optional(),
         href: z.string().url().optional(),
         label: z.string().optional(),
         kind: z.enum(['doc', 'video', 'visual', 'rfc', 'lab']).optional(),
       })
       .refine((link) => Boolean(link.id || link.href), {
         message: 'Cada link en meta debe tener "id" (interno) o "href" (externo).',
       });
     ```

2. **Actualizar `src/components/DocMeta.astro` para renderizar enlaces internos y externos con badges:**
   - Ampliar `MetaRow`:
     ```ts
     export type MetaLinkKind = 'doc' | 'video' | 'visual' | 'rfc' | 'lab';

     export interface MetaLink {
       id?: string;
       href?: string;
       label?: string;
       kind?: MetaLinkKind;
     }

     export interface MetaRow {
       label: string;
       value?: string;
       links?: MetaLink[];
     }
     ```
   - Mapa de etiquetas cortas por `kind` cuando es externo:
     - `doc` → `📘 Doc`
     - `video` → `🎬 Video`
     - `visual` → `🖼️ Visual`
     - `rfc` → `📐 RFC/IEEE`
     - `lab` → `🧪 Simulador`
   - Si `link.href` está definido:
     - Renderizar `<a href={link.href} target="_blank" rel="noopener noreferrer" class="doc-meta-ext" data-kind={link.kind ?? 'doc'}>`.
     - Mostrar el prefijo/badge si `link.kind` existe, el texto `link.label ?? link.href` y un indicador visual `↗` (`<span aria-hidden="true">↗</span>`).
   - Si `link.id` está definido:
     - Mantener el comportamiento exacto actual: `<a href={route(link.id)}>{link.label ?? link.id}</a>`.

3. **Validar enlaces externos en `scripts/lint-content.mjs`:**
   - Añadir una comprobación sobre el frontmatter YAML: si aparece `href:` dentro de `meta`, verificar que comience por `https://` o `http://`. Si no cumple, reportar error con `fail(...)`.
   - Asegurar que la validación existente de `id:` (línea 185) siga funcionando sin falsos positivos cuando una fila de `meta` use `href:`.

4. **Crear convención y estilos para recursos externos enriquecidos al pie de las guías:**
   - En `docs/guide-template.md`, `docs/network-guide-template.md` y `docs/brand-profile-template.md`, documentar el patrón estándar para la sección `## 🔗 Fuentes y recursos externos` (usando el icono canónico `🔗` que ya existe en `docs/icon-system.md`, evitando romper `lint:icons`):
     - Usar una tabla o lista estructurada con categorías claras:
       - **📘 Documentación oficial / Manpages:** enlace directo a la fuente primaria (`man7.org`, `kernel.org`, `docs.redhat.com`, `wiki.archlinux.org`, `help.mikrotik.com`, `cisco.com`, `kubernetes.io`, etc.).
       - **🎬 Videos y explicaciones visuales:** enlaces a explicaciones con animaciones de paquetes, topologías o demostraciones prácticas (indicando idioma `[ES]`/`[EN]` y qué observar).
       - **🖼️ Diagramas, capturas PCAP y simuladores:** enlaces a cheat sheets visuales (*PacketLife*, *Julia Evans*), capturas de paquetes públicas (*Wireshark SampleCaptures*) o demos interactivas de controladores (*UniFi Demo*, *Omada Emulator*).

5. **Curar y añadir recursos externos reales en el lote prioritario de documentos:**
   - **Track de Redes (`content/networks/`):**
     - `00-start-here.md`
     - `01-fundamentals/01-que-es-una-red.md` a `06-diagnostico-y-operacion.md` (añadir enlaces a RFCs base, Wireshark SampleCaptures, explicaciones visuales de OSI/TCP-IP, Ethernet/PoE, subnetting/DNS/DHCP, Wi-Fi canales/roaming, routing/NAT).
     - `02-switching/01-vlans.md` (convertir las menciones en texto plano de la sección `## 🔗 Fuentes y versiones` en hipervínculos reales a las guías oficiales de VLAN de Cisco IOS-XE, MikroTik Bridge VLAN Filtering, Aruba AOS-CX, Ubiquiti UniFi, TP-Link Omada, `man 8 bridge` en `man7.org`, y añadir recursos visuales sobre etiquetado 802.1Q).
     - `07-brands/01-cisco-ios-xe.md` a `11-linux-openwrt-frr.md` (verificar que todos tengan enlaces clicables a su documentación oficial, emuladores o descargas de laboratorio).
   - **Guías Core de SysAdmin (`content/guides/`):**
     - Añadir `meta` de documentación oficial y sección `## 🔗 Fuentes y recursos externos` en las 15 guías más críticas:
       1. `content/guides/ip_ss.md` (`man 8 ip`, `man 8 ss`, Red Hat Networking Guide, Baturin iproute2 cheatsheet).
       2. `content/guides/tcpdump.md` (`man 1 tcpdump`, tcpdump.org, Wireshark SampleCaptures).
       3. `content/guides/systemd.md` y `content/guides/systemd_journalctl.md` (`freedesktop.org/software/systemd/man/`, Arch Wiki systemd).
       4. `content/guides/docker.md` y `content/guides/docker_debug_container.md` (`docs.docker.com`).
       5. `content/guides/kubectl.md` (`kubernetes.io/docs/reference/kubectl/cheatsheet/`).
       6. `content/guides/nginx.md` (`nginx.org/en/docs/`, Mozilla SSL Configuration Generator).
       7. `content/guides/nftables.md` y `content/guides/iptables.md` (`wiki.nftables.org`, Netfilter packet flow diagram).
       8. `content/guides/ssh.md` (`man 1 ssh`, `man 5 sshd_config`, OpenSSH manual).
       9. `content/guides/openssl.md` y `content/guides/certbot.md` (`docs.openssl.org`, `certbot.eff.org`, Let's Encrypt how it works).
       10. `content/guides/strace.md` y `content/guides/lsof.md` (`man 1 strace`, `man 8 lsof`, Brendan Gregg Linux Performance tools diagram).

6. **Tests de la Fase 1:**
   - Añadir test en `tests/e2e/networks.spec.ts` o `tests/e2e/base.spec.ts` que verifique que una guía con enlaces externos en `DocMeta` (`a.doc-meta-ext`) los renderiza con `target="_blank"` y `rel*="noopener"`, y que los enlaces externos en la sección de fuentes son clicables y accesibles.

#### Contratos Públicos de la Fase 1
- `src/content.config.ts`: `meta[].links[]` acepta `{ id?, href?, label?, kind? }`.
- `src/components/DocMeta.astro`: clase `.doc-meta-ext` con `target="_blank" rel="noopener noreferrer"` y atributo `data-kind`.
- `scripts/lint-content.mjs`: validación de `href` con esquema `http(s)://`.

#### Criterio de Salida de la Fase 1
- `pnpm verify` pasa sin errores ni avisos nuevos (`lint:icons`, `lint:language`, `check`, `build`, `check:dist`, `lint:content`, `lint:assets`, `test`, `test:e2e`).

---

### Fase 2: Experiencia de "Troubleshooting en Caliente" (Modo Guardia / Runbook Rápido)

#### Objetivo
Permitir que un operador o administrador en medio de un incidente real encuentre en menos de 15 segundos cómo encarar el problema, qué comando ejecutar, qué NO tocar y pueda seguir una lista de verificación interactiva desde el celular.

#### Tareas Paso a Paso

1. **Filtros por sección funcionales en el Buscador Global (`SearchBar.astro` + `src/scripts/search/global.ts`):**
   - En `src/components/SearchBar.astro`:
     - Cambiar los `<span class="rounded-full ...">{section}</span>` (líneas 77-85) por botones interactivos accesibles:
       - Un primer botón `"Todo"` activo por defecto (`<button type="button" data-search-section="" aria-pressed="true" class="search-filter">Todo</button>`).
       - Un botón por cada sección usando su etiqueta legible (`sectionLabel(section)` de `src/lib/nav.ts`): `<button type="button" data-search-section={section} aria-pressed="false" class="search-filter">{sectionLabel(section)}</button>`.
   - En `src/scripts/search/global.ts`:
     - Mantener estado `let activeSection = ''`.
     - Al hacer clic en un `[data-search-section]`, actualizar `activeSection`, alternar `aria-pressed="true" / "false"` en los botones y re-ejecutar `render(input.value)`.
     - En `searchDocuments(docs, needle, activeSection)`: si `activeSection` no es vacío, filtrar `docs` donde `doc.section === activeSection` (o `doc.id.startsWith(`${activeSection}/`)`).
     - Cuando `needle` esté vacío pero haya una `activeSection` seleccionada (por ejemplo `scenarios` o `reference`), mostrar los primeros 15 documentos de esa sección para permitir exploración rápida con un solo toque.
   - En `src/styles/global.css`:
     - Estilizar `.search-filter` y `.search-filter[aria-pressed="true"]` (borde y fondo con `--c-accent`, contraste accesible WCAG AA validado por Axe).

2. **Convertir `content/reference/symptom-to-tool.md` y `content/reference/troubleshooting-patterns.md` en Hubs Hiperconectados:**
   - En `content/reference/symptom-to-tool.md`:
     - Añadir una columna `Guía / Escenario` en cada tabla (`🖥️ CPU`, `💾 Memoria`, `💽 Disco`, `🌐 Red`, `🔐 Seguridad`, `📜 Logs`, `⚙️ Servicios`) con enlaces internos directos (terminados en `/`) a las guías y escenarios correspondientes:
       - Ej. en CPU alta: enlazar a `[top](/learning-sys-admin-guides-web/guides/top/)` y `[Escenario CPU runaway](/learning-sys-admin-guides-web/scenarios/system/04-high-cpu-runaway-process/)`.
       - Ej. en OOM killer: enlazar a `[free](/learning-sys-admin-guides-web/guides/free/)`, `[dmesg](/learning-sys-admin-guides-web/guides/dmesg/)` y `[Escenario OOM](/learning-sys-admin-guides-web/scenarios/system/05-system-memory-issues-oom/)`.
       - Ej. en Inodos agotados: enlazar a `[df](/learning-sys-admin-guides-web/guides/df/)`, `[find](/learning-sys-admin-guides-web/guides/find/)` y `[Escenario disco/inodos](/learning-sys-admin-guides-web/scenarios/system/06-disk-full-inodes/)`.
     - Añadir tres tablas nuevas de alta demanda:
       1. `## 🔌 Switching, VLANs, Wi-Fi y PoE` (enlazando a `networks/02-switching/01-vlans/`, `scenarios/networks/01-vlan-pvid-mismatch/`, `guides/poe_switches_managed/`, `guides/cable_diagnostics/`, `networks/01-fundamentals/04-wifi/`).
       2. `## 📦 Contenedores, Kubernetes e IaC` (enlazando a `scenarios/system/14-docker-troubleshooting/`, `scenarios/kubernetes/01-crashloopbackoff/`, `02-oomkilled/`, `04-service-no-endpoints/`, `scenarios/iac/01-terraform-drift/`).
       3. `## 💽 Base de Datos, Correo y Boot` (enlazando a `scenarios/databases/01-postgres-connection-exhaustion/`, `03-postgres-lock-contention/`, `scenarios/email/01-mail-queue-deferred/`, `scenarios/boot-recovery/01-grub-rescue/`, `02-fstab-emergency/`).
   - En `content/reference/troubleshooting-patterns.md`:
     - Añadir enlaces directos a las guías y escenarios en cada patrón de diagnóstico (`Zombie processes`, `OOM Killer`, `High load vs High CPU`, `Swap vs Cache pressure`) y sumar los patrones `VLAN / PVID mismatch`, `Connection refused vs Connection timed out` y `DNS vs Routing`.

3. **Bloque de "Acceso Rápido por Síntoma (Modo Guardia)" en `src/pages/index.astro`:**
   - Debajo del hero en `src/pages/index.astro`, añadir una sección compacta `¿Tienes un incidente ahora? Triaje rápido` (`data-triage-panel`) con tarjetas directas a las emergencias más frecuentes:
     - 🖥️ **Servidor lento / CPU o RAM al límite** → `/reference/symptom-to-tool/#cpu` y `/scenarios/system/04-high-cpu-runaway-process/`
     - 💽 **Disco lleno / Inodos / Read-only** → `/scenarios/system/06-disk-full-inodes/` y `/reference/symptom-to-tool/#disco`
     - 🌐 **Sin red / Puerto bloqueado / DNS / VLAN** → `/networks/01-fundamentals/06-diagnostico-y-operacion/` y `/scenarios/networks/01-vlan-pvid-mismatch/`
     - 📦 **Docker / Kubernetes caído** → `/scenarios/system/14-docker-troubleshooting/` y `/scenarios/kubernetes/01-crashloopbackoff/`
     - 🔐 **SSH rechazado / Sudo roto / PAM bloqueado** → `/scenarios/identity-access/01-ssh-key-rejected/` y `/scenarios/identity-access/02-sudoers-broken/`
     - 🧯 **Servidor no arranca (Boot / GRUB / fstab)** → `/scenarios/boot-recovery/01-grub-rescue/` y `/scenarios/boot-recovery/02-fstab-emergency/`
     - 🗺️ **Mapa completo Síntoma → Herramienta** → `/reference/symptom-to-tool/`

4. **Checklists interactivos de diagnóstico en cliente (`src/scripts/modules/checklist.ts`):**
   - Crear `src/scripts/modules/checklist.ts` que exporte `initChecklists(): void` y registrarlo en `src/scripts/enhance.ts`.
   - Comportamiento:
     - Buscar listas de tareas o listas ordenadas dentro de secciones de verificación/diagnóstico, o habilitar que cualquier `<li>` con `<input type="checkbox">` (task list GFM `- [ ] paso`) dentro de `.prose` sea interactivo (quitando el atributo `disabled` que GFM suele poner en los checkboxes renderizados).
     - Guardar el estado de los checkboxes por página en `sessionStorage` bajo la clave `checklist:<pathname>` para que no se pierda si el operador recarga o navega entre la guía y el escenario durante un incidente.
     - Si una página tiene 2 o más checkboxes, inyectar un pequeño botón discreto `"Reiniciar checklist"` (`data-checklist-reset`) al final de la lista cuando al menos un ítem esté marcado.

5. **Tests de la Fase 2:**
   - En `tests/e2e/base.spec.ts`:
     - Test de filtrado por sección en la búsqueda global (`[data-search-section="scenarios"]` filtra resultados solo de `scenarios`).
     - Test del panel de triaje rápido en la portada (`[data-triage-panel]`).
     - Test de checklist interactivo (marcar un checkbox en una página con `- [ ]`, recargar y verificar estado o botón de reinicio).

#### Contratos Públicos de la Fase 2
- `SearchBar.astro`: botones `[data-search-section="<section>"]` con `aria-pressed`.
- `index.astro`: contenedor `[data-triage-panel]`.
- `src/scripts/modules/checklist.ts`: exporta `initChecklists(): void`.

#### Criterio de Salida de la Fase 2
- `pnpm verify` en verde, cero violaciones Axe de accesibilidad en los nuevos botones/filtros y presupuestos CSS/JS dentro del límite.

---

### Fase 3: Herramientas de Estudio Profesional, Progreso Local y Autoevaluación

#### Objetivo
Convertir el sitio en una plataforma de entrenamiento estructurado donde el estudiante o profesional pueda seguir rutas ordenadas por objetivo, marcar documentos como completados, guardar sus guías frecuentes en "Mi Mochila de Guardia" (favoritos) y autoevaluarse con preguntas ocultas de entrevista/guardia.

#### Tareas Paso a Paso

1. **Módulo de Progreso de Estudio y Favoritos en Cliente (`src/scripts/modules/study-tracker.ts`):**
   - Crear `src/scripts/modules/study-tracker.ts` (< 150 líneas, sin `any`) que exporte `initStudyTracker(): void` y llamarlo desde `src/scripts/enhance.ts`.
   - Claves en `localStorage`:
     - `sysadmin:completed`: JSON array de IDs de documentos completados (`string[]`).
     - `sysadmin:bookmarks`: JSON array de IDs de documentos guardados en favoritos / mochila de guardia (`string[]`).
   - En `src/layouts/DocLayout.astro`:
     - Añadir en el `<header>` del documento (junto a las píldoras de sección y nivel) dos botones compactos con `data-current-id={currentId}`:
       - `<button type="button" data-study-toggle={currentId} aria-pressed="false" class="...">✓ Marcar como aprendido</button>` (cambia a `"✓ Aprendido"` cuando está activo).
       - `<button type="button" data-bookmark-toggle={currentId} aria-pressed="false" class="...">★ Guardar en mochila</button>` (cambia a `"★ En tu mochila"` cuando está activo).
   - En `src/components/SidebarNav.astro` y `src/pages/index.astro`:
     - Añadir atributo `data-doc-id={item.id}` en los enlaces de navegación lateral para que `initStudyTracker()` marque con un indicador sutil (`data-completed="true"`) las guías ya estudiadas.
     - En `src/pages/index.astro`, añadir un contenedor `<section data-study-dashboard hidden>` que `initStudyTracker()` muestre dinámicamente si el usuario tiene documentos en su mochila (`bookmarks`) o progreso registrado (mostrando contador `"X de Y documentos completados"` y acceso directo a sus documentos guardados en la mochila de guardia).

2. **Guía Maestra de Rutas de Estudio (`content/concepts/learning-paths.md`):**
   - Crear `content/concepts/learning-paths.md` con `section: "concepts"` y título `"🗺️ Rutas de estudio y preparación profesional"` (usando iconos canónicos en cada `H2`).
   - Estructurar 4 rutas progresivas con checklists interactivos (`- [ ]`) y enlaces internos verificados:
     - `## 🧭 Ruta 1: Fundamentos Linux y Diagnóstico de Sistemas (Jr a SSR)` — Modelo mental, FHS, redirecciones, filtros de texto (`grep`, `awk`, `sed`, `jq`), procesos (`ps`, `top`, `htop`, `kill`, `lsof`, `strace`), memoria (`free`, `vmstat`), disco (`df`, `du`, `iostat`, `smartctl`), `systemd`/`journalctl`, gestores de paquetes y escenarios `system/01` al `16`.
     - `## 🌐 Ruta 2: Redes desde Cero hasta Multi-Marca (Técnico a Network Admin)` — `networks/00-start-here`, fundamentos `01` a `07`, cableado y PoE, `ip_ss`, `ping_traceroute`, `dig_curl`, `tcpdump`, switching VLAN `02-switching/01-vlans`, perfiles de marca `07-brands`, Rosetta `09-reference/01-brand-rosetta` y casos reales de sitio `06-sites`.
     - `## 🛠️ Ruta 3: Guardias SRE, Contenedores y Producción (SSR a Senior)` — `sre-fundamentals`, `baseline-and-anomalies`, `blast-radius`, `idempotency`, `post-mortem-blameless`, `docker`, `kubectl`, `nginx`, `openssl`/`certbot`, escenarios de `databases`, `web`, `kubernetes`, `iac`, `time`, `email`, `boot-recovery` y el `capstone/01-night-shift`.
     - `## 🔐 Ruta 4: Seguridad, Identidad y Hardening` — `defense-in-depth`, `ssh`, `nmap`, `iptables`, `nftables`, escenarios de `identity-access` (`01` a `05`) y `security` (`01` a `07`).
   - Enlazar esta guía destacada desde el hero de `src/pages/index.astro` (botón `"Ver rutas de estudio"`).

3. **Autoevaluación Interactiva / Flashcards de Guardia y Entrevista:**
   - En los escenarios y guías principales que tienen `## 🎓 Modo docente` (o añadiendo la sección `## 🎓 Autoevaluación y preguntas de guardia` en las guías clave), estructurar las preguntas con bloques `<details>` estilizados para que la respuesta no se vea de inmediato y obligue a pensar (active recall):
     ```markdown
     <details>
     <summary><strong>Pregunta 1:</strong> ¿Cómo diferencias un proceso runaway de un cuello de botella de I/O cuando el Load Average es alto?</summary>

     En `top` o `vmstat 1`, un proceso runaway eleva `%us` (CPU de usuario) o `%sy` con procesos en estado `R` (Running). Un cuello de botella de disco eleva `%wa` (I/O wait) y acumula procesos en estado `D` (Uninterruptible sleep), aunque el uso de CPU de usuario sea bajo.
     </details>
     ```
   - Añadir estilos en `src/styles/global.css` para `.prose details:not(.sim)` (borde limpio, padding cómodo en móvil, cursor pointer en `summary`) para que cualquier bloque de autoevaluación o comparativa por marca con `<details>` luzca de primera calidad.

4. **Tests de la Fase 3:**
   - Test unitario o E2E en `tests/e2e/base.spec.ts` para `study-tracker`:
     - Hacer clic en `[data-study-toggle]` y `[data-bookmark-toggle]` en una guía.
     - Verificar que `aria-pressed` pasa a `"true"` y que al recargar la página persiste desde `localStorage`.
     - Ir a `HOME` y verificar que `[data-study-dashboard]` es visible y lista el documento guardado en la mochila.

#### Contratos Públicos de la Fase 3
- `src/scripts/modules/study-tracker.ts`: exporta `initStudyTracker(): void`.
- Claves `localStorage`: `sysadmin:completed`, `sysadmin:bookmarks`.
- Atributos DOM: `[data-study-toggle]`, `[data-bookmark-toggle]`, `[data-study-dashboard]`, `[data-doc-id]`.
- Nuevo documento: `content/concepts/learning-paths.md`.

#### Criterio de Salida de la Fase 3
- `pnpm verify` en verde, tests de persistencia en `localStorage` pasando en Playwright y cero errores de accesibilidad.

---

### Fase 4: Expansión de Contenido Técnico (Completar Track de Redes L2/L3/VPN y Guías Críticas de SysAdmin)

#### Objetivo
Cerrar las brechas de contenido detectadas en la auditoría: completar los módulos multi-marca prometidos en `content/networks/00-start-here.md` (STP/Loops, LACP, Routing/WAN/CGNAT, Servicios DHCP/NAT, VPN) con sus respectivos escenarios de troubleshooting, y añadir las guías de administración de sistemas faltantes (LVM/discos en caliente y MTR/iPerf3).

#### Tareas Paso a Paso

1. **Nuevas Guías Multi-Marca en `content/networks/` (siguiendo `docs/network-guide-template.md`):**
   - `content/networks/02-switching/02-stp-y-prevencion-de-loops.md`
     - `title: "🧩 STP, RSTP y prevención de loops: concepto y configuración por marca"`
     - `level: "Intermedio"`, `section: "networks"`
     - Contenido: tormentas de broadcast, elección de Root Bridge, estados de puerto, RSTP (802.1w), PortFast/Edge, BPDU Guard, Loop Protect en Cisco IOS-XE, MikroTik RouterOS 7, Aruba AOS-CX, UniFi, Omada y Linux bridge.
   - `content/networks/02-switching/03-lacp-y-agregacion-de-enlaces.md`
     - `title: "🧩 LACP (802.3ad) y agregación de enlaces: capacidad y redundancia"`
     - `level: "Intermedio"`, `section: "networks"`
     - Contenido: por qué 2×1 Gbps no es un tubo de 2 Gbps para un solo flujo TCP (algoritmos de hashing L2/L3/L4), active vs passive, Port-channel (Cisco), bonding 802.3ad (MikroTik y Linux), LAG (Aruba/UniFi/Omada), trampas con VLANs sobre LAG.
   - `content/networks/03-routing/01-rutas-estaticas-wan-y-cgnat.md`
     - `title: "🌐 Rutas estáticas, salida WAN, doble NAT y CGNAT"`
     - `level: "Intermedio"`, `section: "networks"`
     - Contenido: tabla de rutas, longest prefix match, distancia administrativa/métrica, failover WAN con check-gateway/IP SLA, cómo detectar si el ISP te entrega IP pública o CGNAT (`100.64.0.0/10`), impacto del doble NAT y cómo resolverlo (modo bridge, DMZ o VPN outbound).
   - `content/networks/03-routing/02-ospf-y-routing-dinamico.md`
     - `title: "🌐 OSPF básico: cuándo y cómo pasar de rutas estáticas a dinámicas"`
     - `level: "Avanzado"`, `section: "networks"`
     - Contenido: adyacencias OSPF, área 0, Router ID, interfaces pasivas, costo por ancho de banda, configuración y verificación en Cisco IOS-XE, MikroTik RouterOS 7, Aruba AOS-CX, Fortinet y Linux FRRouting (`vtysh`).
   - `content/networks/04-services/01-dhcp-snooping-relay-y-nat.md`
     - `title: "🛠️ Servicios de red: DHCP Relay, DHCP Snooping y Port Forwarding (DNAT)"`
     - `level: "Intermedio"`, `section: "networks"`
     - Contenido: flujo DORA a través de VLANs (`ip helper-address` / DHCP Relay), servidores DHCP piratas en escuelas/oficinas y cómo frenarlos con DHCP Snooping (puertos trusted vs untrusted), Source NAT (Masquerade), Destination NAT (Port Forwarding) y Hairpin NAT.
   - `content/networks/05-security-vpn/01-vpn-wireguard-e-ipsec.md`
     - `title: "🔐 VPN para administradores: WireGuard e IPsec site-to-site y acceso remoto"`
     - `level: "Avanzado"`, `section: "networks"`
     - Contenido: diferencia entre VPN de acceso remoto (road-warrior) y sede-a-sede, por qué nunca exponer WinBox/SSH/WebUI directo a WAN, configuración de WireGuard en Linux, MikroTik RouterOS 7, pfSense/OPNsense y UniFi, problemas de MTU/MSS clamping en túneles.

2. **Nuevos Escenarios de Troubleshooting de Redes en `content/scenarios/networks/`:**
   - `content/scenarios/networks/02-loop-switching-broadcast-storm.md`
     - `title: "🧩 Escenario: Red caída o intermitente por loop físico entre switches"`
     - `level: "Intermedio"`, `section: "scenarios"`
     - Runbook: cómo identificar una tormenta de broadcast cuando la red se congela (luces parpadeando al unísono, contadores de broadcast/multicast disparados, MAC flapping en los logs del switch), cómo aislar la rama afectada puerto por puerto y cómo activar RSTP + BPDU Guard / Loop Protect.
   - `content/scenarios/networks/03-rogue-dhcp-router-mal-conectado.md`
     - `title: "🧩 Escenario: Clientes reciben IP 192.168.0.x sin internet por router conectado por LAN"`
     - `level: "Intermedio"`, `section: "scenarios"`
     - Runbook: caso clásico en escuelas y oficinas donde alguien enchufa un router hogareño por su boca LAN a la pared y levanta un DHCP pirata. Cómo encontrar la MAC e interfaz exacta en el switch (`ip neigh`, captura de DHCP Offer con `tcpdump`, tabla MAC del switch) y bloquearlo con DHCP Snooping.
   - `content/scenarios/networks/04-poe-budget-ap-reboot.md`
     - `title: "🧩 Escenario: Puntos de acceso Wi-Fi que se reinician solos bajo carga (PoE)"`
     - `level: "Intermedio"`, `section: "scenarios"`
     - Runbook: diagnóstico de presupuesto PoE agotado, caída de tensión por cable CCA o tirada larga (>90 m) y discrepancia entre 802.3af, 802.3at y PoE pasivo 24V.

3. **Nuevas Guías Críticas de SysAdmin en `content/guides/`:**
   - `content/guides/lvm.md`
     - `title: "💽 lvm — Gestión de volúmenes lógicos y ampliación de discos en caliente"`
     - `level: "Intermedio"`, `section: "guides"`
     - Contenido: modelo mental (PV → VG → LV → Filesystem), comandos `pvs`/`vgs`/`lvs`, ampliar un disco en producción sin downtime (`lvextend -r -L +10G`), snapshots de LVM antes de un cambio riesgoso, simulaciones `:::sim` de éxito y error (`Insufficient free space: X extents needed`), y recursos externos oficiales (Red Hat LVM Guide, `man 8 lvm`).
   - `content/guides/mtr_iperf3.md`
     - `title: "🌐 mtr e iperf3 — Diagnóstico de pérdida por salto y medición real de ancho de banda"`
     - `level: "Intermedio"`, `section: "guides"`
     - Contenido: cómo leer `mtr` sin caer en la trampa del ICMP rate-limiting de routers intermedios (diferenciar pérdida en un salto intermedio vs pérdida que se arrastra hasta el destino final), medición de throughput TCP y jitter/pérdida UDP con `iperf3 -s` / `iperf3 -c`, simulaciones `:::sim` y enlaces externos oficiales.

4. **Actualizar Índices, Navegación y Tests:**
   - Actualizar `content/networks/00-start-here.md`, `content/networks/09-reference/01-brand-rosetta.md`, `content/reference/symptom-to-tool.md` y `content/concepts/learning-paths.md` para enlazar los nuevos documentos de `networks/`, `scenarios/networks/` y `guides/`.
   - Añadir tests en `tests/e2e/networks.spec.ts` que verifiquen el renderizado de las nuevas guías de switching, routing, VPN y los nuevos escenarios de red.

#### Contratos Públicos de la Fase 4
- 6 nuevas guías en `content/networks/` (`02-switching/02-*`, `02-switching/03-*`, `03-routing/01-*`, `03-routing/02-*`, `04-services/01-*`, `05-security-vpn/01-*`).
- 3 nuevos escenarios en `content/scenarios/networks/` (`02-*`, `03-*`, `04-*`).
- 2 nuevas guías en `content/guides/` (`lvm.md`, `mtr_iperf3.md`).

#### Criterio de Salida de la Fase 4
- `pnpm verify` 100% en verde (`lint:icons`, `lint:language`, `check`, `build`, `check:dist`, `lint:content`, `lint:assets`, `test`, `test:e2e`).

---

## Checklist de Verificación por Fase (Para el Agente Ejecutor)

Antes de dar por cerrada cualquier fase y abrir su PR, ejecuta en orden:

```bash
pnpm lint:icons
pnpm lint:language
pnpm check
pnpm build
pnpm check:dist
pnpm lint:content
pnpm lint:assets
pnpm test
pnpm test:e2e
```

O el comando unificado:

```bash
pnpm verify
```

Si algún paso falla:
- **Fallo en `lint:icons`:** revisa que el `title:` del frontmatter, el `# H1` y todos los `## H2` empiecen con un emoji presente en `docs/icon-system.md` seguido de un espacio.
- **Fallo en `lint:language`:** reemplaza cualquier forma de voseo o regionalismo por español neutro ("tú" imperativo: `ejecuta`, `revisa`, `verifica`, `aquí`).
- **Fallo en `lint:content`:** verifica que el `# H1` coincida con `title:`, que todos los links internos empiecen con `/learning-sys-admin-guides-web/` y terminen con `/`, que los enlaces externos en `meta` usen `href:` (nunca `id:`), y que las anclas `#...` existan en el HTML construido en `dist/`.
- **Fallo en `quality.spec.ts`:** verifica contraste de colores con Axe y que el JS/CSS de entrada no supere 300 KB / 90 KB.
