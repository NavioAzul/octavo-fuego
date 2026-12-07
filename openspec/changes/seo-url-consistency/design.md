# Design: SEO URL Consistency

## Constraint del proyecto

`src-astro/AGENTS.md`: público = SSG, admin = SSR. Build obligatorio antes de commit. Navbar inmutable.

## REQ-1 — hreflang coherente (aplicado)

**Problema.** `Layout.astro` calculaba canonical, hreflang y `x-default` con tres expresiones distintas. En producto, `restPath` (sin prefijo de locale) apuntaba a la forma root, que ya no existe.

**Solución.** Un prop que sea la fuente única:

```ts
interface Props { pathByLocale?: { es: string; en: string; pt: string } }

// canonical
const canonicalPath = pathByLocale?.[locale] ?? canonicalOverride ?? /* default */;

// hreflang
href={`https://www.octavofuego.com${pathByLocale?.[tag] ?? `${urlPrefix}${restPath}`}`}

// x-default
href={`https://www.octavofuego.com${pathByLocale?.es ?? restPath}`}
```

**Por qué un prop y no tres arreglos.** Mientras canonical y hreflang se calculen por separado, van a volver a divergir. Con `pathByLocale` es imposible por construcción.

**Producto:**

```astro
pathByLocale={{
  es: `/es/tienda/rape/${product.slug}`,
  en: `/en/tienda/rape/${product.slug}`,
  pt: `/pt/tienda/rape/${product.slug}`,
}}
```

Se mantiene `canonicalOverride` para rutas que solo necesitan canonical distinto y no tienen variantes de locale.

---

## REQ-2 + REQ-3 — Ruta root de producto + trailing slashes (diseñado, no aplicado)

**Bloqueo.** `trailingSlash: 'always'` emite una regla global `^/(...)$ → /$1/`. Si `/tienda/rape/<slug>/` no existe, el 308 lleva a un 404. Eso fue exactamente lo que pasó en PR #73 y obligó a revertir.

**Diseño propuesto:**

1. Extraer el cuerpo de `[locale]/tienda/rape/[product].astro` (~400 líneas) a `src/components/product/ProductDetail.astro`, con props `{ locale, product }`.
2. `src/pages/tienda/rape/[product].astro` — SSG, `getStaticPaths` con los 5 productos, `locale = 'es'`.
3. `src/pages/[locale]/tienda/rape/[product].astro` — SSG, `getStaticPaths` para `en` y `pt`.
4. Eliminar los 5 redirects `/tienda/rape/<slug>` → `/es/...` de `astro.config.mjs`.
5. Quitar `pathByLocale` de producto: con la ruta root, el comportamiento por defecto de `Layout` ya es correcto (es en root, en/pt con prefijo).
6. Aplicar `trailingSlash: 'always'`.

**Resultado esperado:** producto se comporta como el resto del sitio. Canonical, hreflang y sitemap convergen sin overrides.

**Riesgo.** Alto: toca routing, redirects y una página de ~400 líneas. Requiere verificación en preview deployment antes de mergear, y comprobar `targets.production.id` en Vercel después.

**Medición previa del beneficio:** 353 → 185 issues (‑107 `canonicalized-page`, ‑66 `orphan-page`).

---

## REQ-4 — Jerarquía de headings (pendiente de localizar)

19 páginas con saltos `h2` → `h4`. Requiere la lista de URLs del audit (`get_audit_issues` filtrado por `heading-order-skip`) para corregir los componentes exactos en vez de adivinar.

---

## Alternativas descartadas

| Alternativa | Por qué no |
|---|---|
| Redirigir `/es/*` → `/*` a nivel Vercel | Agrega una capa de redirects sobre un sitio que ya tiene tres convenciones; no resuelve el sitemap |
| Canonical siempre con barra sin cambiar rutas | Deja el 404 de la forma sin barra en sitemap y links internos |
| `trailingSlash: 'never'` | Va contra el output natural de Astro (`/x/index.html`) y contra el sitemap actual |
| Duplicar la página de producto en la ruta root | 400 líneas duplicadas; divergen al primer cambio |
