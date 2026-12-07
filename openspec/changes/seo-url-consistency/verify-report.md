# Verify Report: SEO URL Consistency

## Estado: ✅ REQ-1, REQ-2, REQ-3 y REQ-4 aplicados y verificados en producción

---

## Resultado final

| Issue | Línea base | Final | Δ |
|---|---|---|---|
| `canonicalized-page` | 102 | **27** | ‑75 |
| `orphan-page` | 78 | **0** | ‑78 ✅ |
| `heading-order-skip` | 19 | **0** | ‑19 ✅ |
| `title-too-long` | 46 | 28 | ‑18 |
| `meta-description-too-long` | 42 | 25 | ‑17 |
| `duplicate-title` | 34 | 34 | 0 |
| `duplicate-meta-description` | 27 | 27 | 0 |
| `broken-page` | 0 | **0** | — |
| **Total** | **348** | **141** | **‑207 (‑59%)** |

**Criterio de éxito del spec:** ‑80% en `canonicalized-page` + `orphan-page`.
Resultado: 180 → 27 = **‑85%**. ✅ **Cumplido y superado.**

Los 27 `canonicalized-page` restantes son variantes `/en/`, `/pt/` y `?filter=` que canonicalizan a su base — comportamiento intencional, no un defecto.

---

## REQ-1 — hreflang coherente con canonical

Producción `7041bd7` (PR #75):

```html
<link rel="canonical" href="https://www.octavofuego.com/es/tienda/rape/tsunu">
<link rel="alternate" hreflang="es"        href="https://www.octavofuego.com/es/tienda/rape/tsunu">
<link rel="alternate" hreflang="en"        href="https://www.octavofuego.com/en/tienda/rape/tsunu">
<link rel="alternate" hreflang="pt"        href="https://www.octavofuego.com/pt/tienda/rape/tsunu">
<link rel="alternate" hreflang="x-default" href="https://www.octavofuego.com/es/tienda/rape/tsunu">
```

Antes: `es` y `x-default` → **404**, canonical fuera del set → cluster descartado. Ahora los 4 targets son 200 y el canonical está en el set.

---

## REQ-2 — ruta root de producto

`391b131` (PR #76), verificado en preview **y** producción:

| Ruta | Resultado |
|---|---|
| `/tienda/rape/<slug>` | 308 → `/<slug>/` |
| `/tienda/rape/<slug>/` | 200 |
| los 5 productos | 200 |
| `/es/`, `/en/`, `/pt/` | 200 |

Canonical final del producto:

```html
<link rel="canonical" href="https://www.octavofuego.com/tienda/rape/tsunu/">
<link rel="alternate" hreflang="es"        href="https://www.octavofuego.com/tienda/rape/tsunu/">
<link rel="alternate" hreflang="x-default" href="https://www.octavofuego.com/tienda/rape/tsunu/">
```

---

## REQ-3 — una sola forma de URL

| Ruta | Resultado |
|---|---|
| `/blog`, `/blog/<slug>` | 308 → forma con barra → 200 |
| `/carrito/` | 200 |
| `/admin` → `/admin/` → `/admin/login` → `/admin/login/` | cadena de 3 redirects, termina 200 |
| `/robots.txt`, `/sitemap-index.xml`, `/favicon.ico` | 200, sin redirect |

`targets.production.id` coincidió con el último deployment después de cada merge: sin pinning.

### Sitemap (T16, `1056a2d`)

| | Antes | Después |
|---|---|---|
| `<loc>` totales | 83 | 82 |
| con prefijo `/es/` | 81 | **0** |
| duplicados | 0 | 0 |
| `<loc>` = canonical | ❌ | ✅ |

Spot check en producción: `/blog/`, `/tienda/`, `/en/blog/`, `/tienda/rape/tsunu/` — cada uno aparece una vez y coincide con su canonical.

---

## REQ-4 — jerarquía de headings

`7630a8f` (PR #78, `ProductCard`) + `6f97506` (PR #79, `QuickReferenceTable`).

El salto venía de **dos** componentes, no de uno. Verificado en vivo:

```
/tienda/        h1 h2 ×10 h3 ×10 h2 ×5   → sin saltos
/tienda/rape/   h1 h2 ×9                  → sin saltos
/en/tienda/     h1 h2 ×12 h3 ×10 h2 ×5    → sin saltos
```

`heading-order-skip`: **19 → 0**.

---

## Suite

- `vitest run` → **100/100**, 12 archivos, ejecutado antes de cada commit
- `npm run build` → OK en cada unidad de trabajo
- Verificación de preview con el bypass de automatización del proyecto
