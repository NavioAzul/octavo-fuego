# Tasks: SEO URL Consistency

## Estado

| # | Tarea | REQ | Estado | Commit |
|---|---|---|---|---|
| T1 | Prop `pathByLocale` en `Layout.astro` (canonical + hreflang + x-default desde una fuente) | REQ-1 | ✅ | `460c53a` |
| T2 | Pasar `pathByLocale` desde la página de producto | REQ-1 | ✅ | `460c53a` |
| T3 | Verificar en build que canonical y hreflang es coinciden | REQ-1 | ✅ | — |
| T4 | Verificar en producción que los 4 targets devuelven 200 | REQ-1 | ✅ | `7041bd7` |
| T5 | Ruta root `src/pages/tienda/rape/[product].astro` (wrapper SSG sobre la página `[locale]`) | REQ-2 | ✅ | `1a5371a` |
| T6 | Eliminar los 5 redirects `/tienda/rape/<slug>` → `/es/...` de `astro.config.mjs` | REQ-2 | ✅ | `1a5371a` |
| T7 | Quitar `pathByLocale` de producto (el comportamiento por defecto ya es correcto) | REQ-2 | ✅ | `1a5371a` |
| T8 | Normalizar canonical y hreflang con barra final en `Layout` | REQ-3 | ✅ | `1a5371a` |
| T9 | Aplicar `trailingSlash: 'always'` | REQ-3 | ✅ | `1a5371a` |
| T10 | Verificar en **preview** todas las rutas dinámicas (productos, blog, admin) | REQ-3 | ✅ | — |
| T11 | Verificar que archivos estáticos no redirigen | REQ-3 | ✅ | — |
| T12 | Verificar `targets.production.id` = último deploy después del merge | REQ-3 | ✅ | `391b131` |
| T13 | Verificar producción post-deploy | REQ-3 | ✅ | `391b131` |
| T14 | Localizar las 19 páginas con salto de heading | REQ-4 | ⏳ | — |
| T15 | Corregir jerarquía en los componentes afectados | REQ-4 | ⏳ | — |

## Desviaciones del diseño

- **T5**: no se extrajo `ProductDetail.astro`. La ruta root es un wrapper de ~15 líneas que renderiza la página `[locale]` existente. El build confirma que funciona: Astro resuelve `Astro.params.product` y `Astro.currentLocale` (fallback `'es'`) desde el contexto de la ruta root. Evita mover 459 líneas.
- La causa real del conflicto no era la prioridad de rutas de Astro sino que los **redirects de `astro.config.mjs`** se registran como rutas con prioridad superior. Quitarlos fue condición necesaria.

## Nuevo hallazgo (no estaba en el spec)

- **T16** — ⏳ El sitemap lista 81 de 83 URLs con prefijo `/es/`, pero los canonical apuntan a la raíz. `@astrojs/sitemap` genera entradas desde los archivos prerenderizados, y las versiones `/es/` son las que existen en disco mientras las root son SSR. Debe resolverse con un `serialize` que quite el prefijo del locale por defecto.
