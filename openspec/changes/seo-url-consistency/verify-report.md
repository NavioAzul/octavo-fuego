# Verify Report: SEO URL Consistency

## Estado: parcial — REQ-1 verificado

| REQ | Estado | Evidencia |
|---|---|---|
| REQ-1 hreflang coherente | ✅ | build + producción |
| REQ-2 ruta root de producto | ⏳ | ver `tasks.md` T5-T9 |
| REQ-3 una sola forma de URL | ⏳ | ver `tasks.md` T10-T13 |
| REQ-4 jerarquía de headings | ⏳ | ver `tasks.md` T14-T15 |

---

## REQ-1 — verificación

### En build (`dist/client/es/tienda/rape/tsunu/index.html`)

```html
<link rel="canonical" href="https://www.octavofuego.com/es/tienda/rape/tsunu">
<link rel="alternate" hreflang="es"        href="https://www.octavofuego.com/es/tienda/rape/tsunu">
<link rel="alternate" hreflang="en"        href="https://www.octavofuego.com/en/tienda/rape/tsunu">
<link rel="alternate" hreflang="pt"        href="https://www.octavofuego.com/pt/tienda/rape/tsunu">
<link rel="alternate" hreflang="x-default" href="https://www.octavofuego.com/es/tienda/rape/tsunu">
```

- El canonical figura en el set ✅ (`hreflang="es"` es idéntico)
- `x-default` apunta al locale por defecto ✅
- Los 4 targets son URLs vivas ✅

### En producción (`https://www.octavofuego.com/es/tienda/rape/tsunu`)

Idéntico al build. Deploy `7041bd7`, PR #75.

### Status de cada target

| URL | Status |
|---|---|
| `/es/tienda/rape/tsunu` | 200 |
| `/en/tienda/rape/tsunu` | 200 |
| `/pt/tienda/rape/tsunu` | 200 |

### Suite

- `vitest run` → **100/100**, 12 archivos
- `npm run build` → OK
- `npm run build` ejecutado **antes** del commit (constraint 3 de `src-astro/AGENTS.md`)

### Antes / después

| | Antes | Después |
|---|---|---|
| `hreflang="es"` producto | `/tienda/rape/tsunu/` → **404** | `/es/tienda/rape/tsunu` → 200 |
| `hreflang="x-default"` producto | `/tienda/rape/tsunu/` → **404** | `/es/tienda/rape/tsunu` → 200 |
| Canonical en el set de hreflang | ❌ | ✅ |
| Cluster hreflang de producto | descartado por Google | válido |

Afectaba a 15 URLs (5 productos × 3 locales).

---

## Pendiente de verificar cuando se apliquen T5-T13

- `/tienda/rape/<slug>` → 200 sin redirect a `/es/`
- `/tienda/rape/<slug>` → 308 → `/tienda/rape/<slug>/` → 200
- Archivos estáticos sin redirect
- `<loc>` del sitemap coincide con el canonical en forma
- `canonicalized-page` y `orphan-page` con caída ≥ 80%
- `targets.production.id` = último deployment
