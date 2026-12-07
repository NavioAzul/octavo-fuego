# Tasks: SEO URL Consistency

## Estado: 16 de 16 completadas ✅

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
| T14 | Localizar las páginas con salto de heading (17 URLs, 2 plantillas) | REQ-4 | ✅ | — |
| T15 | Corregir jerarquía (`ProductCard` h3→h2, `QuickReferenceTable` h3→h2) | REQ-4 | ✅ | `7630a8f`, `6f97506` |
| T16 | Sitemap con URLs canónicas (`serialize` quita el prefijo `/es/`) | REQ-3 | ✅ | `1056a2d` |

## Desviaciones del diseño

- **T5**: no se extrajo `ProductDetail.astro`. La ruta root es un wrapper de ~15 líneas que renderiza la página `[locale]` existente. El build confirma que funciona: Astro resuelve `Astro.params.product` y `Astro.currentLocale` (fallback `'es'`) desde el contexto de la ruta root. Evita mover 459 líneas.
- La causa real del conflicto de rutas no era la prioridad de Astro sino que los **redirects de `astro.config.mjs`** se registran como rutas con prioridad superior. Quitarlos fue condición necesaria.
- **T14** reveló que el salto venía de **dos** componentes, no de uno: `ProductCard` y `QuickReferenceTable`. Se corrigieron por separado.
- **T16** no estaba en el spec original: se descubrió al verificar T13.
