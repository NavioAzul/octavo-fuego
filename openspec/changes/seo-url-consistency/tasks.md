# Tasks: SEO URL Consistency

## Estado

| # | Tarea | REQ | Estado | Commit |
|---|---|---|---|---|
| T1 | Agregar prop `pathByLocale` a `Layout.astro` (canonical + hreflang + x-default desde una fuente) | REQ-1 | ✅ | `460c53a` |
| T2 | Pasar `pathByLocale` desde la página de producto | REQ-1 | ✅ | `460c53a` |
| T3 | Verificar en build que canonical y hreflang es son la misma URL | REQ-1 | ✅ | — |
| T4 | Verificar en producción que los 4 targets devuelven 200 | REQ-1 | ✅ | `7041bd7` |
| T5 | Extraer `ProductDetail.astro` desde la página de producto | REQ-2 | ⏳ | — |
| T6 | Crear ruta root `src/pages/tienda/rape/[product].astro` (SSG, es) | REQ-2 | ⏳ | — |
| T7 | Restringir `[locale]/tienda/rape/[product].astro` a `en`/`pt` | REQ-2 | ⏳ | — |
| T8 | Eliminar los 5 redirects `/tienda/rape/<slug>` → `/es/...` de `astro.config.mjs` | REQ-2 | ⏳ | — |
| T9 | Quitar `pathByLocale` de producto (ya no hace falta) | REQ-2 | ⏳ | — |
| T10 | Test de redirects por cada ruta dinámica (`/tienda/rape/<slug>`, `/blog/<slug>`, `/admin/<x>`) | REQ-3 | ⏳ | — |
| T11 | Aplicar `trailingSlash: 'always'` | REQ-3 | ⏳ | — |
| T12 | Verificar que archivos estáticos no redirigen (`/robots.txt`, `/sitemap-index.xml`, `/_astro/*`) | REQ-3 | ⏳ | — |
| T13 | Verificar `targets.production.id` = último deploy después del rollback/promote | REQ-3 | ⏳ | — |
| T14 | Localizar las 19 páginas con salto de heading | REQ-4 | ⏳ | — |
| T15 | Corregir jerarquía en los componentes afectados | REQ-4 | ⏳ | — |

## Notas de ejecución

- T5-T13 forman **una sola unidad de trabajo**: no se pueden separar sin dejar el sitio en un estado intermedio roto (`trailingSlash` sin ruta root = 404 en productos).
- T11 **no se aplica** hasta que T6 y T7 estén verificadas en un preview deployment.
- Después de cualquier rollback en Vercel, comprobar `targets.production.id` antes de dar un deploy por publicado (ver `LOGROS.md`, incidente de pinning).
