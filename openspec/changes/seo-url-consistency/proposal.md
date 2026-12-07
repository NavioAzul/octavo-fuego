# Proposal: SEO URL Consistency

## Problem

La auditoría de Fase 1 (`06-auditoria/01-tecnico.md`) encontró que sitemap, canonical, hreflang y links internos declaran la misma página de formas distintas. Cuatro síntomas, dos causas:

1. **hreflang de producto apunta a 404.** Los 5 productos declaran `hreflang="es"` y `x-default` hacia `/tienda/rape/<slug>/`, que devuelve 404, y su canonical (`/es/...`) no figura en el set. Google descarta el cluster completo.
2. **Trailing slashes inconsistentes.** Sitemap emite `/x/`, canonical `/x`, links internos `/x`, y el servidor responde 200 en ambas formas. Causa 102 `canonicalized-page` + 78 `orphan-page`.

## Why now

El sitio se migró a NavioAzul y el deploy ya es estable. Sin resolver esto, cualquier medición posterior (rank tracking, AI visibility, competencia) mide un sitio que declara mal cuáles son sus URLs.

## Scope

| Dentro | Fuera |
|---|---|
| hreflang coherente con canonical en producto | Traducción de contenido |
| Ruta root de producto (requisito del punto anterior) | Rediseño de páginas |
| Una sola forma de URL (trailing slash) | Cambios de precios/producto |
| Jerarquía de headings (19 páginas) | Copy editorial (Fase 5-6 de la auditoría) |

## Success criteria

- `/tienda/rape/<slug>` sirve 200 sin depender de un redirect a `/es/`
- canonical, hreflang (es/en/pt) y `x-default` de producto apuntan a la misma familia de URLs, todas 200
- `/x` → 308 → `/x/` en todas las rutas HTML; archivos estáticos intactos
- `canonicalized-page` y `orphan-page` bajan al menos 80% en la auditoría siguiente
- 0 páginas rotas
- Suite de tests verde y build limpio

## Risk

Cambia estructura de URLs en producción de un e-commerce. Mitigación: PRs separados por unidad de trabajo, verificación por ruta dinámica antes de mergear, y comprobación de `targets.production.id` en Vercel después de cada deploy.
