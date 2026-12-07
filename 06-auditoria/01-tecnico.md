# Fase 1 — Auditoría técnica

> Auditoría: `f7deabc5-604b-43b2-a477-b8f6e2420846` · 188 páginas crawleadas · 348 issues
> Fecha: Diciembre 7, 2026 · https://app.openseo.so/p/94cea301-1688-4788-9fb9-2d6f8df094ae

## Resumen ejecutivo

El sitio está **sano en lo estructural**. Lo que falta es consistencia de URL entre cuatro fuentes que deberían decir lo mismo: sitemap, canonical, hreflang y links internos.

| Área | Estado |
|---|---|
| Crawlability / indexación | ✅ robots.txt correcto, sitemap accesible, 0 páginas rotas |
| Core Web Vitals | ✅ LCP 0.9-2.9s · CLS 0.001-0.07 · SEO 100/100 |
| Schema JSON-LD | ✅ completo por tipo de página |
| Canonical (host) | ✅ `www` en 110 URLs (PR #72) |
| Canonical (producto) | ✅ apunta a URL viva (PR #74) |
| **hreflang de producto** | 🔴 **apunta a 404** |
| Consistencia de barra final | 🟠 180 de 348 issues |
| Títulos / descripciones | 🟡 duplicados entre locales y largos |
| Enlazado interno | 🟡 78 huérfanas |

**Los 3 problemas que importan, en orden:**

1. hreflang de los 5 productos apunta a una URL que devuelve 404 → el cluster hreflang se descarta.
2. Trailing slashes: 102 `canonicalized-page` + 78 `orphan-page` con el mismo origen.
3. Títulos y descripciones idénticos en es/en/pt (61 páginas afectadas).

---

## Línea base medida

**Auditoría (188 páginas):**

| Tipo | Severidad | Cantidad |
|---|---|---|
| `canonicalized-page` | info | 102 |
| `orphan-page` | warning | 78 |
| `title-too-long` | info | 46 |
| `meta-description-too-long` | info | 42 |
| `duplicate-title` | warning | 34 |
| `duplicate-meta-description` | warning | 27 |
| `heading-order-skip` | info | 19 |
| **`broken-page`** | warning | **0** ✅ |

**Lighthouse (20 runs, mobile + desktop):**

| Métrica | Rango |
|---|---|
| Performance | 97-100 desktop · 94-99 mobile |
| SEO | 100 |
| Accessibility | 96-100 |
| Best practices | 92 |
| LCP | 0.9s desktop · 1.7-2.9s mobile |
| CLS | 0.001-0.07 |
| TTFB | 12-14ms |

**Nada urgente en rendimiento.** El 92 de best practices es el único número fuera de 95+.

---

## Hallazgo 1 — 🔴 hreflang de producto apunta a 404

**Issue.** Los 5 productos declaran `hreflang="es"` y `hreflang="x-default"` hacia `/tienda/rape/<slug>/`, que devuelve **404**. Además el canonical (`/es/tienda/rape/<slug>`) **no aparece en el set de hreflang**.

**Evidencia.**

```
GET /es/tienda/rape/tsunu
  <link rel="canonical" href="https://www.octavofuego.com/es/tienda/rape/tsunu">
  <link rel="alternate" hreflang="es"        href="https://www.octavofuego.com/tienda/rape/tsunu/">   → 404
  <link rel="alternate" hreflang="en"        href="https://www.octavofuego.com/en/tienda/rape/tsunu/"> → 200
  <link rel="alternate" hreflang="pt"        href="https://www.octavofuego.com/pt/tienda/rape/tsunu/"> → 200
  <link rel="alternate" hreflang="x-default" href="https://www.octavofuego.com/tienda/rape/tsunu/">   → 404
```

**Impacto.** Alto. Google descarta el cluster hreflang completo cuando un target da 404 o cuando el canonical no está en el set. Los productos existen en 3 idiomas pero **no se anuncian como variantes entre sí**: compiten entre ellos en vez de agruparse.

**Causa.** `Layout.astro:98-102` construye el hreflang con `restPath` (el path sin prefijo de locale). Para las páginas que viven bajo `/es/` por el redirect de `astro.config.mjs`, `restPath` apunta al formato root que ya no existe. El canonical se arregló en PR #74 con `canonicalOverride`; el hreflang quedó atrás.

**Fix propuesto.** Un solo prop que gobierne canonical, hreflang y `x-default` juntos:

```ts
// Layout.astro
interface Props { /* ... */ pathByLocale?: { es: string; en: string; pt: string } }

const canonicalPath = pathByLocale?.[locale] ?? canonicalOverride ?? /* actual */;
// hreflang: href={`https://www.octavofuego.com${pathByLocale?.[tag] ?? urlPrefix + restPath}`}
// x-default: href={`https://www.octavofuego.com${pathByLocale?.es ?? restPath}`}
```

```astro
<!-- [locale]/tienda/rape/[product].astro -->
<Layout
  pathByLocale={{
    es: `/es/tienda/rape/${product.slug}/`,
    en: `/en/tienda/rape/${product.slug}/`,
    pt: `/pt/tienda/rape/${product.slug}/`,
  }}
>
```

**Esfuerzo.** ~15 líneas, 2 archivos. Riesgo bajo: solo cambia metas de producto.

---

## Hallazgo 2 — 🟠 Trailing slashes inconsistentes (180 issues)

**Issue.** Cuatro fuentes declaran la misma página de tres formas distintas:

| Fuente | Forma |
|---|---|
| Sitemap | `/blog/`, `/es/tienda/rape/tsunu/` — **con barra** |
| Canonical | `/blog`, `/es/tienda/rape/tsunu` — **sin barra** |
| hreflang | `/tienda/rape/tsunu/` — con barra, en formato root |
| Links internos (`href`) | `/tienda`, `/blog`, `/carrito` — **sin barra** |
| Servidor | `/x` y `/x/` → **ambas 200** |

**Impacto.** Medio-alto. Genera `canonicalized-page` (102) y `orphan-page` (78): el crawler registra ambas formas, y las que no reciben links internos quedan huérfanas.

**Evidencia.**

```
GET /blog   → 200          GET /blog/  → 200
GET /tienda → 200          GET /tienda/ → 200
sitemap-0.xml → 83 locs, todas con barra final
```

**Fix medido.** Se aplicó `trailingSlash: 'always'` en PR #73: **353 → 185 issues**. Se revirtió porque los productos pasaron a 404 (`/tienda/rape/tsunu` → 308 → `/tienda/rape/tsunu/` → 404), consecuencia de la ruta root eliminada en PR #49.

**Orden correcto para reintentar:**

1. Resolver la ruta root de producto (o el Hallazgo 1 primero, que ya alinea el canonical).
2. Test de redirects **por ruta dinámica**, no solo estáticas.
3. Aplicar `trailingSlash: 'always'`.
4. Verificar `targets.production.id` en Vercel después de cualquier rollback — un rollback fallido deja el alias pineado y los deploys nuevos no toman el dominio.

**Esfuerzo.** Medio. Requiere el refactor de la ruta de producto.

---

## Hallazgo 3 — 🟡 Títulos y descripciones duplicados entre locales (61)

**Issue.** `duplicate-title` 34 + `duplicate-meta-description` 27. La misma página en es/en/pt comparte `<title>` y `<meta description>`.

**Evidencia.**

```
/blog, /en/blog/, /pt/blog/  → mismo <title>
/blog/beneficios-spiritus/, /en/..., /pt/...  → mismo <title>
```

**Impacto.** Medio. El `hreflang` está bien puesto en las páginas estáticas, así que Google no lo trata como duplicado puro — pero se pierde la señal de unicidad y el CTR en las SERPs de en/pt.

**Fix.** Traducir títulos y descripciones por locale. Si el contenido del blog **no** está traducido, la decisión de fondo es si esas variantes deberían existir (ver skill `seo-audit`, "thin locale pages").

**Esfuerzo.** Copy: 34 títulos + 27 descripciones.

---

## Hallazgo 4 — 🟡 Longitud de títulos y descripciones

**Issue.** 46 títulos y 42 descripciones exceden el ancho visible en SERP.

**Evidencia (muestra).**

| Página | `<title>` | `<meta description>` |
|---|---|---|
| `/` | 57 chars ✅ | 155 ✅ |
| `/es/tienda/rape/tsunu` | 61 ⚠️ | 161 ⚠️ |
| `/blog/` | **19** ⚠️ (muy corto) | 96 |

**Impacto.** Bajo-medio. Truncamiento en SERP y CTR.

**Fix.** Títulos a 50-60, descripciones a 150-160. `/blog/` necesita un título real.

**Esfuerzo.** Copy: 88 cadenas.

---

## Hallazgo 5 — 🟡 Jerarquía de headings (19)

**Issue.** Saltos de nivel (`h2` → `h4`) en 19 páginas.

**Impacto.** Bajo. Accesibilidad y estructura semántica.

**Fix.** Corregir los niveles en los componentes afectados.

---

## Hallazgo 6 — 🟡 Cobertura del sitemap por locale

**Issue.** 83 URLs: 29 en ES, 27 en EN, 27 en PT.

**Impacto.** Bajo. Dos páginas existen solo en ES.

**Fix.** Verificar cuáles son y si corresponde traducirlas o excluirlas.

---

## Lo que está bien (no tocar)

| Check | Evidencia |
|---|---|
| **robots.txt** | Bloquea `/admin`, `/carrito`, `/checkout`; sitemap declarado en `www` |
| **Sitemap accesible** | `sitemap-index.xml` → `sitemap-0.xml`, 83 URLs |
| **0 páginas rotas** | Audit final: `broken-page` = 0 |
| **hreflang de páginas estáticas** | Self-referencing, recíproco, `x-default` → `/`. Correcto |
| **Schema JSON-LD** | Home: `Organization`, `WebSite`, `WebPage`, `ItemList`. PDP: `Product`, `Offer` ×3, `FAQPage`, `BreadcrumbList`. Blog: `CollectionPage`, `ItemList` |
| **HTTPS / headers** | CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Permissions-Policy |
| **Core Web Vitals** | LCP < 2.5s, CLS < 0.1 en todas las plantillas medidas |
| **Canonical self-referencing** | Sí, en todas las páginas |

---

## Plan de acción priorizado

### 🔴 Crítico

| # | Acción | Esfuerzo | Impacto |
|---|---|---|---|
| 1 | Alinear hreflang de producto con el canonical (`pathByLocale`) | ~15 líneas | Recupera el cluster de 15 URLs (5 productos × 3 locales) |

### 🟠 Alto

| # | Acción | Esfuerzo | Impacto |
|---|---|---|---|
| 2 | Resolver la ruta root de producto | Refactor de routing | Desbloquea el fix de trailing slashes |
| 3 | Aplicar `trailingSlash: 'always'` con tests por ruta dinámica | Medio | ‑180 issues medidos |

### 🟡 Medio

| # | Acción | Esfuerzo | Impacto |
|---|---|---|---|
| 4 | Traducir títulos y descripciones por locale | 61 cadenas | Unicidad + CTR en EN/PT |
| 5 | Ajustar longitud de títulos y descripciones | 88 cadenas | CTR en SERP |
| 6 | Corregir jerarquía de headings | 19 páginas | Estructura semántica |

### 🟢 Bajo

| # | Acción | Esfuerzo |
|---|---|---|
| 7 | Revisar cobertura del sitemap (29/27/27) | Verificación |
