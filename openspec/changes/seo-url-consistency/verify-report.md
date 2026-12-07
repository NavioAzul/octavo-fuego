# Verify Report: SEO URL Consistency

## Estado: REQ-1, REQ-2 y REQ-3 aplicados y verificados. REQ-4 pendiente.

| REQ | Estado |
|---|---|
| REQ-1 hreflang coherente | ✅ |
| REQ-2 ruta root de producto | ✅ |
| REQ-3 una sola forma de URL | ✅ (con una desviación medida) |
| REQ-4 jerarquía de headings | ⏳ |

---

## REQ-1 — verificado

Producción `7041bd7` (PR #75):

```html
<link rel="canonical" href="https://www.octavofuego.com/es/tienda/rape/tsunu">
<link rel="alternate" hreflang="es"        href="https://www.octavofuego.com/es/tienda/rape/tsunu">
<link rel="alternate" hreflang="en"        href="https://www.octavofuego.com/en/tienda/rape/tsunu">
<link rel="alternate" hreflang="pt"        href="https://www.octavofuego.com/pt/tienda/rape/tsunu">
<link rel="alternate" hreflang="x-default" href="https://www.octavofuego.com/es/tienda/rape/tsunu">
```

Antes: `es` y `x-default` → 404, canonical fuera del set. Ahora los 4 targets son 200 y el canonical está en el set.

---

## REQ-2 — verificado en preview y producción

`391b131` (PR #76), verificado primero en el preview `octavo-fuego-iodmi2cu8` con el bypass de automatización.

| Ruta | Preview | Producción |
|---|---|---|
| `/tienda/rape/tsunu` | 308 → `/tsunu/` | 308 → `/tsunu/` |
| `/tienda/rape/tsunu/` | 200 | 200 |
| los 5 productos | 200 | 200 |
| `/es/tienda/rape/tsunu/` | 200 | 200 |
| `/en/`, `/pt/` | 200 | 200 |

Canonical en producción:

```html
<link rel="canonical" href="https://www.octavofuego.com/tienda/rape/tsunu/">
<link rel="alternate" hreflang="es"        href="https://www.octavofuego.com/tienda/rape/tsunu/">
<link rel="alternate" hreflang="en"        href="https://www.octavofuego.com/en/tienda/rape/tsunu/">
<link rel="alternate" hreflang="pt"        href="https://www.octavofuego.com/pt/tienda/rape/tsunu/">
<link rel="alternate" hreflang="x-default" href="https://www.octavofuego.com/tienda/rape/tsunu/">
```

---

## REQ-3 — verificado, con desviación en la métrica

Preview y producción, mismas respuestas:

| Ruta | Resultado |
|---|---|
| `/blog` | 308 → `/blog/` → 200 |
| `/blog/<slug>` | 308 → `/<slug>/` → 200 |
| `/carrito/` | 200 |
| `/admin` → `/admin/` → `/admin/login` → `/admin/login/` | cadena de 3 redirects, termina 200 |
| `/robots.txt`, `/sitemap-index.xml`, `/favicon.ico` | 200, sin redirect |

`targets.production.id` coincidió con el último deployment después del merge: sin pinning.

### Auditoría final (226 páginas)

| Issue | Antes | Después | Δ |
|---|---|---|---|
| `canonicalized-page` | 102 | 39 | **‑63** |
| `orphan-page` | 78 | 12 | **‑66** |
| `title-too-long` | 46 | 32 | ‑14 |
| `meta-description-too-long` | 42 | 28 | ‑14 |
| `heading-order-skip` | 19 | 17 | ‑2 |
| `duplicate-title` | 34 | 34 | 0 |
| `duplicate-meta-description` | 27 | 27 | 0 |
| **`broken-page`** | 0 | **0** | — |
| **Total** | **348** | **189** | **‑159 (‑46%)** |

### Desviación respecto al criterio de éxito

El spec pedía "‑80% en `canonicalized-page` + `orphan-page`". Se logró **‑72%** (180 → 51). La diferencia son las URLs `/es/...` y los parámetros `?filter=`, que dependen del sitemap (T16), no del trailing slash.

No se declara cumplido al 80%; queda registrado como pendiente.

---

## Pendiente

- **T14-T15**: 19 páginas con salto de heading
- **T16**: sitemap lista `/es/...` en vez de las URLs canónicas (81 de 83)
