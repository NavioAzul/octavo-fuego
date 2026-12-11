# Octavo Fuego — Pendientes / Estado del Proyecto

> Proyecto: Ecommerce de Medicinas Ancestrales
> Stack: Astro 6 + TailwindCSS 4 + shadcn/ui + Nanostores
> URL: www.octavofuego.com (Vercel)
> Branches: `main` (prod) ← `develop` (wip)

---

## 📊 Estado General

| Fase | Progreso | Status |
|------|----------|--------|
| 01 Estrategia | ██████████ 100% | ✅ Completado |
| 02 Diseño | ██████████ 100% | ✅ Completado |
| 03 Desarrollo (Core) | ██████████ 100% | ✅ Completado (v0.13.0 + JD) |
| 04 Marketing/SEO | ██████████ 100% | ✅ Completado (v0.12.0) |
| 05 Testing & Polish | ████████░░ 80% | 🔄 En progreso |
| 06 Lanzamiento | ██████████ 100% | ✅ Completado |
| 07 Monorepo + Medusa | █░░░░░░░░░ 0% | ⏳ Planificado |

---

## 🔴 Pasarelas de Pago — Pendiente Legal

- [x] **T4.1 WhatsApp Provider**: guardar orden, copy honesto, clearCart() post-orden
- [x] **T4.2 Bold Provider**: redirect + webhook (CO) — código listo (MockBoldAdapter default, espera aprobación legal para activar)
- [ ] **T4.3 Stripe Provider**: Pix/Boleto (BR), card (INT) — espera aprobación legal
- [ ] **T4.4 Mercado Pago (CO+BR)**: opcional

---

## ✅ COMPLETADO 12-13 Julio 2026

### ✅ CR-01/02: Admin routing bug — Links sin `/page`
> Fix: Añadido `/page` a 8 links en CustomerTableClient, OrderTableClient, pagos/[id], actividad/index, NotificationDropdown, pagos/index.astro, service.ts
> JD: Dual blind review → APPROVED por ambos jueces

### ✅ CR-03: Mock data cleanup — Datos de Pipod removidos
> 5 files modificados: ProductTableClient, ProductForm, service.ts, producto-servicio.ts, types/admin.ts
> Build: ✅ pasa

### ✅ W-04: Dashboard dinámico — API endpoint + date filters
> `GET /api/admin/dashboard?periodo=1m|3m|12m` con JWT auth + date filter en domain service
> Cliente JS: fetch reemplaza innerHTML de charts al cambiar período
> Build: ✅ pasa

### ✅ Cannibalización OF — 5 PRs completos
> **PR1**: Security headers (vercel.json) + Performance (content-visibility, fetchpriority)  
> **PR2**: llms.txt + llms-full.txt × 3 locales (es/en/pt) — 30 tests  
> **PR3**: BoldAdapter + MockBoldAdapter + factory (default: mock)  
> **PR4**: Webhook Bold HMAC + eventBus — 12 tests  
> **PR5**: Checkout Bold-first + WhatsApp fallback + i18n (15 keys × 3 locales)  
> Build: ✅ pasa en todos los PRs

### ✅ SEO Global Plan — Phase 1-2 código
> PersonJsonLd.astro + onpage-validator.ts + OrganizationJsonLd sameAs expandido  
> Blog routes expandidas a EN/PT (12 static paths) + Keystatic locale config  
> Meta titles/descriptions de 15 productos expandidos a 120-155 chars  
> Build: ✅ pasa

### ✅ Vitest setup — 33 tests
> vitest 4.1.10 + jsdom 29, 4 suites: utils, formatCurrency (13), i18n (10), cartStore (6)
> JD: APPROVED por ambos jueces

### ✅ og-image cleanup
> OgImage.astro + OGBrandedImage.astro eliminados (152 líneas de dead code)
> Default revertido a `/images/og-default.svg` (seguro, existe el archivo)
> JD: APPROVED por ambos jueces

### 🟡 Admin — Warnings (restantes)

- [ ] **W-05: Supabase placeholder keys** — credenciales faltantes solo dan console.warn
- [ ] **W-06: Credenciales auth hardcodeadas** — email/password en source code
- [ ] **W-07: AdminLayout elementos decorativos** — search bar sin funcionalidad, badge "3" hardcodeado
- [ ] **W-08: Iniciales de usuario hardcodeadas** — "JD" en vez del usuario autenticado

### 🟢 Admin — Sugerencias (restantes)

- [ ] **S-09: Sidebar usa SVG inline en vez de astro-icon** — inconsistente con tienda pública
- [ ] **S-11: Tipo Cliente incluye regiones no operadas** — 'EU' y 'US' en tipos

---

## ✅ COMPLETADO 13 Julio 2026 (Fixes post-auditorías)

### ✅ SEO Fase A — Foundation
- [x] **AI Nugget + Prove-It + Not For You** → código creado pero **REVERTido** (no gustó visual). Código guardado en SeoContentBlocks.astro para futuro tabs UI
- [x] **Fast-scan comparison table** → **REVERTIDO** a cards (se prefirió diseño anterior)
- [x] **FAQPage schema** en home + tienda (invisible, solo schema)
- [x] **Pillar page** 8k+ palabras (guia-completa-rape) con EN/PT locale-aware
- [x] **Blog drafts** 5 artículos ES + calidad seobuild
- [x] **llms.txt × 3 locales** expandidos (Products, Docs, Key Facts, Contact)
- [x] **Middleware logging** para llms.txt
- [x] **OAI-SearchBot** en robots.txt
- [x] **Schema Person** (Josué + Edison como coautores)
- [x] **Meta descriptions** 120-155 chars (tienda: 26→137, EN: 28→144, PT: 27→154)

### ✅ Security & Performance
- [x] **CSP enforce** (Report-Only → enforced, dedup _headers)
- [x] **Sitemap filter** (0 admin URLs, 97 públicas)
- [x] **OAI-SearchBot Disallow** /admin, /checkout, /carrito

### ✅ Admin Accesibilidad (3 fixes)
- [x] Search label con `<label class="sr-only">`
- [x] Quick-create dropdown: keyboard Enter/Space/Escape/Arrow
- [x] Sidebar inert en mobile (< 1024px, cerrada)

### ✅ Token Cleanup (0 cambio visual)
- [x] **Card.tsx** radius default agregado (rounded-[var(--radius-card)])
- [x] **--color-text-secondary** alineado a --ceniza (#6B6F73)
- [x] **text-tabaco** → text-[var(--color-action-primary)] (95 occs, 32 files)

## 🟡 SEO + Assets — Pendientes

> **Engram**: `seo/bigschool-vs-skill-analysis` (#2549)

### Código (puedo hacer ya)
- [ ] **Not For You en PDP** — pendiente decisión: ¿en tab FAQ o tab Uso? (el AI Nugget ya lo cubre la descripción del producto, Prove-It ya está en badges/texto)
- [ ] **5 islands admin** `client:load` → `client:idle` (ToasterClient, NotificationDropdown, 3 tables)
- [ ] **3 React componentes huérfanos** (CartDrawer.tsx, AddToCartButton.tsx, WhatsAppButton.tsx)
- [ ] **StatusBadge** raw Tailwind colors → functional tokens
- [ ] **12 páginas informativas** con ES hardcodeado para todos los locales (privacidad, terminos, nosotros, faq, envios, etc.)
- [ ] **Route conflicts** root vs `[locale]/` (16 páginas duplicadas)
- [ ] **`/en/carrito` y `/en/checkout`** dan 404

### Procesos (requieren acción humana)
- [ ] **GSC setup** — verificar propiedad en search.google.com
- [ ] **Imágenes reales de productos** — E5: lo más crítico del sitio hoy
- [ ] **Google Ads + Keyword Planner** — necesita tarjeta de crédito
- [ ] **Cloudflare Free delante de Vercel** — monitoreo de bots
- [ ] **Bing Webmaster Tools** — someter sitemap
- [ ] **Content roadmap** — 15-20 artículos, ≥5 por locale
- [ ] **GBP + Wikidata** — reclamar perfil
- [ ] **Tributary Trust** — 4+ Tier 1 assets (Medium, LinkedIn, Reddit)
- [ ] **Hub EN** (portal mayorista B2B)
- [ ] **Hub BR** (contenido portugués)

---

## 🟢 Infraestructura

- [ ] **@astrojs/vercel i18n routing bug**: v10 no genera rutas root para [locale] dinámicos con `prefixDefaultLocale:false`. Fix actual: redirects manuales (PR #51). Evaluar si v11 lo resuelve.
- [ ] **Product page 404 en dev/preview server**: Las rutas `/tienda/rape/[slug]` funcionan en producción pero no en dev server. Bug de Astro 6.1.3.
- [ ] **Monorepo + Medusa Server**: Fase 7 del roadmap. Pendiente de planificar.

> ⚠️ **Lección aprendida:** Tailwind 4 usa `@layer` directives que NO son compatibles con CSS inlinado (`<style>` inline o extractores como `@playform/inline`/beasties). El browser no parsea correctamente las reglas dentro de `@layer` cuando hay conflictos entre inline y external CSS. **No intentar inlining de CSS con Tailwind 4** hasta que Astro/Tailwind tengan soporte nativo para critical CSS extraction que maneje `@layer` correctamente.

---

## 📋 Judgment Day — Postergados (v0.9.0+)

> Issues que no bloquean el funcionamiento actual. Revisar cuando haya data real y múltiples usuarios.

| # | Issue | Archivo | Cuándo revisar |
|---|-------|---------|----------------|
| 1 | N+1 queries en contabilidad (tablas vacías) | `contabilidad.ts`, `service.ts` | Cuando haya +100 transacciones |
| 2 | KpiCard color class no se aplica | `KpiCard.astro:29` | Cuando contabilidad tenga data real |
| 3 | NotificationDropdown circular import | `NotificationDropdown.astro` | Cuando se implementen notificaciones reales |
| 4 | Stats hardcodeadas en órdenes page | `ordenes/index.astro:41-54` | Cuando haya órdenes reales |
| 5 | Configuración mock save | `configuracion/index.astro` | Cuando haya settings que persistir |
| 6 | Legacy SHA-256 token path | `middleware/auth.ts` | Cuando haya multi-rol |
| 7 | `base.ts` CUD inconsistency | `base.ts:90,106,120` | Cuando se implementen tests |
| 8 | Resize listener leak en Layout | `Layout.astro:93-104` | Cuando se reporten issues de performance |
| 9 | EventTimeline path mismatch | `EventTimeline.astro` | Refactor general |
| 10 | CartStore React island redundante | `carrito/index.astro` | Post-lanzamiento |
| 11 | Imágenes placeholder compartidas | `data/products.ts` | Cuando se tengan fotos de producto |
| 12 | sitemap `lastmod` artificial | `astro.config.mjs` | Cuando haya contenido indexable |
| 13 | Ruta duplicada `pages/tienda/rape/[product].astro` | `pages/tienda/rape/` | Puede romper build con actualizaciones de Astro |
| 14 | Escape key listener stacking en View Transitions | `ReviewModal.astro` | Baja prioridad |
| 15 | Focus trap modal reseñas | `ReviewModal.astro` | Mejora WCAG, no blocker |
| 16 | Meta descriptions USD/BRL vs precios COP | `data/products.ts` | Decisión multi-mercado |
| 17 | og:image JPG real | `public/images/` | Temporal SVG. Reemplazar con asset gráfico. |
| 18 | Home text SEO — redacción definitiva | `HomeContent.astro` | Owner debe dar tono de marca final |
| 19 | Verificar SVGs payment icons en Vercel | `public/images/payment/` | Falso positivo de Lighthouse, verificado en local OK |

## 🟢 Vanguardia / Estratégico

- [ ] **Redefinir locale EN como B2B/Wholesale**: Actualmente `/en/` replica la tienda B2C en inglés. Convertirlo en portal mayorista (precios bulk, registro B2B, sin carrito B2C). Implica replantear contenido, navegación y checkout para EN.
- [ ] **Rutas localizadas por idioma** (ej. `/en/shop/`, `/pt/loja/`): SEO benefit menor vs esfuerzo (~40+ archivos). Aplazar hasta que haya tráfico real o reestructuración B2B.

---

## ✅ Completado — Sprint Lanzamiento Web (Agosto 8-9, 2026)

### Publicación e Indexación
- [x] Hotfix claims engañosos: reseñas falsas eliminadas, superlativos fuera, envío honesto, legales ×3
- [x] Stack de medición env-gated: GSC + Clarity + Meta + GA4 + GTM (PR #63)
- [x] Fix schema GSC: OrganizationJsonLd hasOfferCatalog eliminado (5 errores corregidos)
- [x] Dominio canónico www alineado en sitemap y código
- [x] GSC verificado + sitemap 95 páginas
- [x] Bing Webmaster verificado + sitemap + IndexNow activo (key 0c9593e6...)
- [x] Pipod analytics adaptation: preconnects + TikTok Pixel env-gated (PR #68)
- [x] JD measurement stack: APPROVED (2 jueces ciegos, 0 CRITICAL)
- [x] Blog migration separada a rama feature/content-collections-migration (22 archivos, locale fallback)

### 🔴 Pendiente Post-Lanzamiento

### Medición (IDs reales — código listo, espera cuentas)
- [x] Setear PUBLIC_CLARITY_ID=xziwkncxt5 en Vercel + redeploy — ✅ Dic 6, 2026: verificado en vivo en www.octavofuego.com (bootstrap Clarity corre con el ID correcto)
- [ ] Crear/Obtener IDs GA4 (G-XXXX) y GTM (GTM-XXXX) — Pipeline Pipod usa GTM-KT7MTVGS
- [ ] Setear PUBLIC_GA4_ID, PUBLIC_GTM_ID en Vercel
- [ ] Checklist GTM web-config manual (9 pasos — lección Pipod #2986: sin esto, GA4 muestra CERO datos)
- [ ] Crear/Obtener Meta Pixel ID y TikTok Pixel ID
- [ ] Checklist GTM: mandatar UNO de pre-seed gtag vs tag GA4 nativo (JD WARNING — doble page_view)

### Contenido y Legal
- [ ] Rellenar 11 rutas root SSR con copy honesto (/faq, /terminos, /envios, /privacidad, /nosotros, /contacto, /que-es-el-rape, /rape-do-acre-origen, /como-usar-el-rape, /profecia, /mayoristas)
- [ ] Fotos reales de los 5 rapés (hoy placeholder bobinsana)
- [ ] Decidir claims médicos fuera de products.ts: OrganizationJsonLd.astro:64 "descalcificación pineal" (todas las páginas), WholesaleStoreJsonLd.astro:84

### Infraestructura
- [ ] Rotar GitHub PAT (ghp_... rotado Ago 9, verificar limpieza)
- [ ] SSH multi-cuenta (ninguna llave asociada a octavofuegostore — push usa workaround token)
- [ ] Estrechar gitignore glob: .env + .env.*.local (hoy .env* force-trackea .env.example)
- [ ] Términos/privacy/envios: pipod-code adaptado (copiado de ~/Astro-Ecommerce, copy propio OF). Legend todavía sugiere un review final.

### Blog
- [ ] Decidir integración de feature/content-collections-migration (22 archivos, locale fallback)
- [ ] Si se integra: asegurar conveniencia de contenido EN/PT para el blog

### Growth / Plan Completo (SDD publish-superpowers #3163)
- [ ] PR ① checkout core: persistir orden en Supabase (pendiente-whatsapp) ANTES de redirect (el de mayor valor)
- [ ] PR ② migration 011: FK reservas repoint + CHECK estados canónicos + pendiente-whatsapp admin
- [ ] PR ③a routing + contenido: [locale]/carrito + [locale]/checkout + placeholders + Nosotros
- [ ] PR ③b hardening + email/PDF confirmación (react-pdf → Brevo)
- [ ] PR ④ medición completa: GA4 + GTM + consent-mode v2 + event catalog server-side
- [ ] PR ⑤a 11 páginas SEO (6 trust + 5 landings)
- [ ] PR ⑤b Hub EN B2B + wholesale price groups
- [ ] PR ⑥ automatización admin: CI, deploy hook, notificaciones, stock alerts

---

## 🔀 Migración a NavioAzul — Diciembre 6, 2026

> Repo, deploy y dominio movidos a la organización NavioAzul. Ver `LOGROS.md` → sección Migración a NavioAzul.
> Repo: `NavioAzul/octavo-fuego` · Team Vercel: `navio-azul` · Dominio: team `navio-azul`

### 🔴 Supabase — estado y lo que falta

> El proyecto `knxykgrifhaawrdoszzx` **existe**: estaba pausado y quedó reactivado. GoTrue v2.199.0 responde.
> Los valores originales del proyecto Vercel viejo son irrecuperables (`type: sensitive` en Vercel = write-only; no los devuelve ni el token del dueño), así que se rearmó la configuración a mano.

- [x] **`PUBLIC_SUPABASE_URL`** = `https://knxykgrifhaawrdoszzx.supabase.co` — cargada en production + preview + development
- [x] **`PUBLIC_SUPABASE_ANON_KEY`** = `sb_publishable_562tp8X0WqEEceEUZAIu6A_g74AwCEb` — cargada en los 3 environments
- [x] **`SUPABASE_SERVICE_ROLE_KEY`** — cargada en production + preview + development (`sb_secret_...`, `type: sensitive` = write-only por diseño). `SUPABASE_CONFIGURED` pasa a `true`.
  - Dónde: `https://supabase.com/dashboard/project/knxykgrifhaawrdoszzx/settings/api-keys` → pestaña **API Keys** → `sb_secret_...`
  - Alternativa: pestaña **Legacy API keys** → `service_role` (JWT `eyJ...`). El código acepta ambos formatos.
  - ⚠️ **Saltea RLS por completo** (acceso root a la base). Solo servidor, nunca en `PUBLIC_*`.
- [x] Redeploy hecho después de cargarla (varios deploys posteriores, último `bab9592`)

### 🟡 Supabase — bug de RLS preexistente (latente, NO bloquea hoy)

> Corregido tras verificar el camino real de datos: la app **nunca** usa la anon key.
> `getSupabaseClient()` (el único que la usaría) tiene **cero imports** — es código muerto.
> Todo acceso pasa por `import { supabase }` → **service role key**, que saltea RLS por completo. Por eso el bug no se manifiesta en la app.

- [ ] **`42P17 infinite recursion detected in policy for relation "usuarios"`**
  - Se reproduce con la key **publishable/anon**: `productos` y `ordenes` devuelven **500**. `clientes` responde `[]` (200), así que el esquema está sano y el problema es solo de policies.
  - Con la **service role key** no aparece: ese rol tiene `BYPASSRLS`, las policies no se evalúan.
  - Causa: una policy sobre `usuarios` hace `SELECT ... FROM usuarios` dentro de su propia definición → Postgres aborta.
  - Patrón típico a buscar:
    ```sql
    create policy "..." on usuarios for select
      using (exists (select 1 from usuarios where id = auth.uid() and rol = 'admin'));
    ```
  - Fix: función `security definer` que consulte la tabla fuera del contexto de RLS, y la policy la invoca.
  - **NO lo causó la migración** — está en la base desde antes.
  - Cuándo muerde: si algún día se habilita acceso client-side con la anon key, o si alguien consulta la REST API directo. Hoy no hay path.
  - Pasos para arreglarlo igual: `supabase login` → `supabase link --project-ref knxykgrifhaawrdoszzx` → `supabase db pull` para traer el esquema y todas las policies reales antes de escribir la migración.
  - Impacto actual: **ninguno**. Storefront en mock, admin en service_role.

### 🔴 Admin login — NO funciona con las credenciales documentadas

- [ ] **`admin@octavofuego.com` / `octavo2026` → "Credenciales inválidas"** en el proyecto nuevo (Dic 6, 2026)
  - **Fix desplegado** (PR #71 → `main` `ece3dfb`, deploy READY). Pendiente: **verificar el login en producción**.
  - Tras el primer login exitoso, la fila se rehashea sola: `select email, left(password_hash,10) from usuarios;` debe mostrar `pbkdf2:sha` en vez de `$2a$10$e9F`.
- ✅ **CAUSA CONFIRMADA (Dic 6, 2026)**: la tabla `usuarios` tiene **bcrypt**, y el código solo acepta `pbkdf2:`.
  ```
  admin@octavofuego.com   $2a$10$e9F…   60 chars   activo = true
  edison@octavofuego.com  $2b$10$gFW…   60 chars   activo = true
  ```
  Las contraseñas están bien y los usuarios también. `verifyPassword()` devuelve `false` para **cualquier** formato que no empiece con `pbkdf2:` (ver `src-astro/src/lib/auth.ts:186-197`), así que el login falla con la contraseña correcta.
- **Origen**: la migración a Web Crypto (`641c033`, v0.10.0 — ADR v2) reemplazó bcrypt por PBKDF2 en el código pero **nunca rehasheó las filas existentes**. Desde ese deploy nadie pudo loguearse.
- **Opciones de arreglo**:
  - **A (recomendada)** — soportar ambos formatos en `verifyPassword()`: si empieza con `$2a$`/`$2b$`/`$2y$` → `bcryptjs.compare()`; si empieza con `pbkdf2:` → Web Crypto. Requiere agregar `bcryptjs` (pure JS, el runtime es Node). Bonus: rehashear a pbkdf2 en el primer login exitoso, migración progresiva.
  - **B (sin código)** — rehashear las 2 filas a `pbkdf2:sha256:600000:{salt}:{hash}` con la contraseña documentada `octavo2026`. Asume que nadie cambió la contraseña. Verificable antes con `select crypt('octavo2026', password_hash) = password_hash from usuarios;` (pgcrypto).
- Nota: el fallback de credenciales hardcodeadas (`ADMIN_EMAIL`/`ADMIN_PASSWORD`) **ya no existe** en el código — la única vía es la tabla `usuarios`
- ⚠️ Rate limit del login: 3 intentos, bloqueo de 30 s

### 🟡 Seguridad de la org

- [x] **Permiso `write` de `octavofuegostore` sobre el repo — QUITADO** (Dic 7). No venía del permiso base (la org ya estaba en `read`): era un grant **explícito de colaborador**. Removido vía API (`DELETE /repos/{owner}/{repo}/collaborators/{user}` → 204). Ahora hereda `read`.
- [x] **Permiso base de la org** — ya estaba en `read`, no requería cambio
- [ ] **Remover `octavofuegostore` de la org NavioAzul** — sigue como miembro activo. `DELETE /orgs/NavioAzul/members/octavofuegostore` devuelve **404** con el token actual (falta `admin:org`). Requiere web UI (`github.com/orgs/NavioAzul/people`) o `gh auth refresh -h github.com -s admin:org`
- [ ] **Revocar token Vercel de la cuenta `octavofuegostore`** (`vercel.com/account/tokens`) — el archivo local se borró, pero el token sigue válido en Vercel. Solo se revoca desde el dashboard de esa cuenta
- [ ] **Borrar los dominios del proyecto Vercel viejo** (`octavofuegostore-5021` / `prj_nAYclfhka5oMYF3lKqbC0rnR4ZY7`) — todavía lista `octavofuego.com` y `www.octavofuego.com` aunque ya los sirve el proyecto nuevo. No afecta el sitio, pero deja el estado ambiguo

### 🟢 Plan y activación

- [ ] **Plan Hobby → Pro**: el team `navio-azul` está en Hobby. Un sitio comercial en Hobby viola los ToS de Vercel
- [ ] Revisar `BOLD_*`: las cargadas son **sandbox**. Si se activa Bold, reemplazar por credenciales de producción (el provider sigue en `mock`, así que hoy son inertes)
- [ ] `PUBLIC_GA4_ID` / `PUBLIC_GTM_ID` / `PUBLIC_META_PIXEL_ID` / `PUBLIC_TIKTOK_PIXEL_ID`: nunca estuvieron en el proyecto viejo. El código las soporta env-gated, pero no hay IDs reales

---

## 🔍 Auditoría total — estado de fases

> Plan completo en `06-auditoria/00-plan.md`. Estrategia de negocio en `06-auditoria/07-estrategia-gtm.md`. Retomar por acá.

### 🔴 Bloqueantes de la estrategia GTM (Fase 0 legal)

- [ ] **¿Alguna pasarela acepta tabaco en Colombia?** (Bold, Wompi, MercadoPago). Si ninguna, no hay checkout online posible y la venta es presencial/transferencia. Gatea toda la Fase 1.
- [ ] **Verificar si WhatsApp Business prohíbe vender tabaco.** Si es así, el canal de venta actual cae y hay que migrar a otro mecanismo de pedido.
- [x] **Canales sociales — RESUELTO**: Facebook Marketplace, Tiendas, Instagram, TikTok y grupos **no sirven** para vender ni promocionar tabaco, incluidos los kuripes. Tampoco anuncios pagos. Sin palabras en clave ni "escribe al DM". Lo único permitido en redes es escuchar. Consecuencia: **las redes no son canal de adquisición**; el crecimiento sale de recompra + mayoristas autorizados.
- [ ] **Contenido educativo: ¿cuenta como promoción?** Los 7 artículos del plan son informativos, pero si funcionan como gancho de venta podrían ser promoción de tabaco. Revisar con abogado antes de publicar. **Los artículos de Brasil sobre "é droga" y "faz mal" quedan en pausa.**
- [ ] **No llamarlo "medicina" ni "incienso".** En Colombia las reglas de tabaco excluyen solo lo que el INVIMA reconozca como medicamento o tecnología en salud; una tradición no otorga ese reconocimiento, y "medicina" suma un segundo problema de afirmaciones de salud.
- [ ] **Reescribir portada y fichas de producto** con enfoque de origen (quién lo prepara, dónde, con qué), mención explícita de tabaco y nicotina, sin promesas de efectos.
- [ ] **Estatus legal del rapé por país** (ES, PT, NL, DE, US-CA/NY) antes de cualquier plan de exportación.
- [ ] **Anvisa**: registro de marca y estructura legal en Brasil como fabricante o importador.
- [ ] **EE.UU. fuera** mientras no haya autorización de la FDA.
- [ ] **Reparto de beneficios por conocimiento tradicional** con las comunidades del Acre — documentarlo.
- [ ] **Pausar Sananga** hasta aclarar riesgo y registro sanitario (son gotas oftálmicas: dispositivo médico o medicamento).

| Fase | Estado | Entregable |
|---|---|---|
| 0 Línea base | ✅ | — |
| 1 Técnico | ✅ | `06-auditoria/01-tecnico.md` |
| 2 Competencia | ⏳ | `02-competencia.md` (requiere créditos + seeds) |
| 3 GEO / LLMs | ⏳ | `03-geo-llm.md` (requiere créditos) |
| 4 CRO | ⏳ | `04-cro.md` |
| 5 Marca y UVP | ✅ | `06-auditoria/05-marca.md` |
| 6 Copy | ⏳ | `06-copy.md` — depende de 5 validada |

### 🔴 Datos que faltan para validar la persona (Fase 5)

La persona "El Practicante con Criterio" tiene confianza **Media**: se derivó de documentos internos, no de clientes. Para subirla a Alta hacen falta:

- [ ] ¿Quién compra hoy? Edad, ciudad y canal de llegada, de pedidos reales
- [ ] ¿Cuál es la objeción textual que más se escucha por WhatsApp?
- [ ] ¿Contra quién compara el cliente, en sus palabras?
- [ ] Ticket promedio y frecuencia de recompra

### 🟡 UVP propuesta — sin validar

> Rapé del Acre, directo y con el precio por gramo a la vista. Trazabilidad real, sin aduana y sin letra chica.

Reemplaza a "Medicina ancestral para el alma moderna", que no diferencia (lo puede decir cualquier competidor). **Marcada como hipótesis** hasta tener los datos de arriba.

---

## 🔍 SEO — Pendientes de la auditoría OpenSEO (Diciembre 6, 2026)

> Proyecto OpenSEO: `94cea301-1688-4788-9fb9-2d6f8df094ae` · https://app.openseo.so/p/94cea301-1688-4788-9fb9-2d6f8df094ae
> Línea base: 353 issues en 188 páginas (audit #2, con Lighthouse).

### ✅ Bug preexistente RESUELTO — canonical de producto apuntaba a un 404

- [x] **`/tienda/rape/<slug>/` daba 404 y era el canonical declarado** — resuelto en PR #74 (`bab9592`, Dic 6 2026)
  - La ruta root `src/pages/tienda/rape/[product].astro` fue **eliminada** en `0cbcae5` (PR #49, "remove duplicate route file")
  - Desde entonces: `/tienda/rape/tsunu` → **301** → `/es/tienda/rape/tsunu` (200), pero el canonical decía `/tienda/rape/tsunu/` → **404**
  - **NO lo causó la migración a NavioAzul** — venía de PR #49
  - Fix: `Layout.astro` acepta `canonicalOverride`; la página de producto (y `ProductJsonLd.url`) apuntan a `/<locale>/tienda/rape/<slug>`, que es a donde apunta el redirect y devuelve 200
  - Verificado en vivo: los 5 productos canonicalizan a URLs con **200**. Audit posterior: **0 broken-page** (eran 5)
  - Deuda que queda: los productos ES llevan prefijo `/es/` en el canonical mientras el resto del sitio no. Correcto pero inconsistente; se resuelve restaurando la ruta root (refactor aparte)

### ⚠️ Incidente operativo — producción quedó pineada a un deployment viejo

- [x] Durante el intento de rollback del PR #73, Vercel **fijó el alias de producción** a `dpl_AVZPxj...` (`2bee0e4`). Los deployments posteriores se construían y quedaban `READY` con `target: production`, pero **el dominio seguía sirviendo el viejo**. Por eso el fix del PR #74 parecía no aplicarse.
- Detectado comparando `targets.production.id` del proyecto contra el último deployment, no por los logs.
- Resuelto con `vercel promote <url> --yes`. Ahora `targets.production.id` coincide con el último deploy.
- **Regla para el futuro:** después de un rollback, verificar `GET /v9/projects/{id}` → `targets.production.id`. Si no coincide con el último commit, la promoción automática está desactivada.

> Números del **audit final** (Dic 6, 2026 — 188 páginas, 348 issues). Entre paréntesis, lo que se consiguió con el intento de trailing slashes (revertido): es el objetivo alcanzable.

### ✅ Sitemap con URLs canónicas — RESUELTO (Dic 7, `1056a2d`)

- [x] **81 de 83 `<loc>` usaban prefijo `/es/`** mientras los canonical apuntan a la raíz
  - `@astrojs/sitemap` solo ve archivos prerenderizados; las versiones `/es/` son las que existen en disco y las root son SSR
  - Fix: `serialize` reescribe `/es/...` → `.../`; `filter` descarta el `/es/` raíz que colapsaba a `/` y generaba duplicado
  - Resultado: **82 locs, 0 con `/es/`, 0 duplicados**, cada una coincide con su canonical

### ✅ Trailing slashes y rutas root de producto — RESUELTO (Dic 7, `391b131` + `7630a8f` + `6f97506`)

- [x] `trailingSlash: 'always'` + ruta root `/tienda/rape/[product].astro`
  - Causa del fracaso anterior: los redirects de `astro.config.mjs` se registran con **prioridad superior a cualquier ruta**
  - Verificado primero en preview con el bypass de automatización, después en producción
- [x] Sitemap ↔ canonical alineados
- [x] Jerarquía de headings: 19 → **0** (`ProductCard` + `QuickReferenceTable`)

**Resultado global de la auditoría: 348 → 141 issues (‑59%).** `orphan-page` 78→0, `heading-order-skip` 19→0, canonical+orphan ‑85% (criterio del spec: ‑80% ✅). Detalle en `openspec/changes/seo-url-consistency/verify-report.md`.

### 🟠 Trailing slashes — historial (cerrado)

- [ ] Volver a `trailingSlash: 'always'` **solo después** de resolver el bug de producto
  - Se aplicó en PR #73 y se revirtió (`a5901ea` en main, `1cbd43b` en develop) porque los 5 productos pasaron a 404
  - Beneficio medido: 353 → 185 issues (**‑107 canonicalized, ‑66 orphan**)
  - Antes de reintentar: test de redirects por cada ruta dinámica, no solo las estáticas
  - **Y después de cualquier rollback: verificar `targets.production.id`**, o los deploys nuevos no toman el dominio

### 🟡 Contenido — títulos y descripciones duplicados entre locales

- [ ] **34 `duplicate-title`** — `/blog`, `/en/blog/` y `/pt/blog/` comparten el mismo `<title>`
- [ ] **27 `duplicate-meta-description`** — ídem
  - Es el mismo contenido en 3 idiomas con el mismo título. Si el contenido **está** traducido, el título debería estarlo también
  - `hreflang` está bien puesto, así que Google no lo trata como duplicado puro, pero pierde la señal de unicidad

### 🟡 Contenido — longitud y estructura

- [ ] **46 títulos demasiado largos** (se truncan en SERP) — *(27 con trailing slashes)*
- [ ] **42 meta descriptions demasiado largas** — *(24 con trailing slashes)*
- [ ] **19 saltos en jerarquía de headings** (`h2` → `h4`) — *(17 con trailing slashes)*
- [ ] **78 orphan pages** (sin links internos) — *(12 con trailing slashes)*: casi todas son la versión con barra de URL que los links internos no usan
