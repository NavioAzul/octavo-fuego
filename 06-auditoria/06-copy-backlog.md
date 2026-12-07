# Fase 6 — Backlog de copy (hallazgos previos)

> Extraído de los datos del audit `06d170d2` (ya pagados) + verificación en vivo.
> **No se gastaron créditos nuevos.**

## 🔴 Hallazgo principal — el blog no está traducido

Los posts del blog se generan en 3 locales pero **el contenido es idéntico en español en los tres**:

| URL | `<title>` |
|---|---|
| `/blog/ceremonia-rape/` | Cómo es una Ceremonia de Rapé: Guía de Ritual Amazónico \| Octavo Fuego |
| `/en/blog/ceremonia-rape/` | **Cómo es una Ceremonia de Rapé: Guía de Ritual Amazónico \| Octavo Fuego** |
| `/pt/blog/ceremonia-rape/` | **Cómo es una Ceremonia de Rapé: Guía de Ritual Amazónico \| Octavo Fuego** |

Mismo título, mismo contenido en español, tres URLs distintas.

Esto explica los **34 `duplicate-title`**: no son páginas distintas que casualmente comparten título, es **el mismo post duplicado en tres rutas**.

### Por qué importa

El skill `seo-audit` es explícito: páginas de locale delgadas pueden **suprimir el ranking de las páginas fuertes de todo el sitio** (el sistema de contenido útil opera a nivel de sitio, no de página).

Y aquí son ~12 posts × 3 locales = **36 páginas compitiendo entre sí con el mismo contenido**.

### Qué NO hacer

- **No** poner `noindex` en los locales: desperdicia crawl budget.
- **No** canonicalizar `en`/`pt` a `es`: rompe el `hreflang` y suprime el locale.

### Las dos salidas válidas

| Opción | Costo | Efecto |
|---|---|---|
| **A. Traducir los posts a EN/PT** | Alto (copy) | Mantiene 3 mercados, elimina el duplicado |
| **B. Dejar de generar los locales del blog** y sacarlos del sitemap | Bajo (código) | Elimina el duplicado, pierde esos mercados |

Recomendación: **B ahora, A después si hay tráfico en EN/PT que lo justifique.** Hoy no hay tráfico orgánico en ninguno de los tres.

---

## El resto del sitio sí está traducido

Contraste verificado:

| Página | Título | Estado |
|---|---|---|
| `/tienda/` | Catálogo de Rapé \| Octavo Fuego | ✅ |
| `/en/tienda/` | **Rapé Catalog** \| Octavo Fuego | ✅ traducido |
| `/es/tienda/rape/tsunu/` | Comprar Rapé Tsunú… | ✅ |
| `/en/tienda/rape/tsunu/` | **Buy Rapé Tsunú — Focus and Mental Clarity** | ✅ traducido |
| `/nosotros/` | Nosotros — Octavo Fuego \| Octavo Fuego | ⚠️ marca duplicada |
| `/en/nosotros/` | **Nosotros — Octavo Fuego \| Octavo Fuego** | ❌ sin traducir + marca duplicada |

Los productos y el catálogo están bien localizados. El problema es **blog + nosotros**.

---

## Títulos fuera de longitud

Límite SERP: 50-60 caracteres. Los detectados:

| Página | Largo | Título actual |
|---|---|---|
| `/blog/guia-completa-rape/` | **82** | Guía Completa del Rapé do Acre: Origen, Variedades y Uso Ceremonial \| Octavo Fuego |
| `/blog/guia-principiantes/` | 72 | Guía para Principiantes: Cómo Empezar con el Rapé do Acre \| Octavo Fuego |
| `/blog/ceremonia-rape/` | 70 | Cómo es una Ceremonia de Rapé: Guía de Ritual Amazónico \| Octavo Fuego |

Los títulos son buenos — el problema es el sufijo `| Octavo Fuego`, que suma 16 caracteres. Recortes posibles sin perder calidad:

| Actual | Propuesta | Largo |
|---|---|---|
| Guía Completa del Rapé do Acre: Origen, Variedades y Uso Ceremonial \| Octavo Fuego | Guía Completa del Rapé do Acre: Origen y Uso Ceremonial | 55 |
| Guía para Principiantes: Cómo Empezar con el Rapé do Acre \| Octavo Fuego | Cómo Empezar con el Rapé do Acre: Guía para Principiantes | 55 |
| Cómo es una Ceremonia de Rapé: Guía de Ritual Amazónico \| Octavo Fuego | Cómo es una Ceremonia de Rapé: Guía del Ritual | 45 |

(El sufijo de marca se puede omitir: Google ya muestra el dominio.)

---

## Anomalía a verificar (no confirmada)

El audit reporta `wordCount: 0` en las páginas del blog. El HTML sí tiene contenido (lo verifiqué con `curl`), así que es probable que sea un artefacto del crawler y no contenido vacío.

**No actuar sobre esto sin verificar en GSC.** Si Google también viera 0 palabras, sería contenido delgado y cambiaría la prioridad.

---

## Backlog priorizado

| # | Acción | Impacto | Esfuerzo |
|---|---|---|---|
| 1 | Decidir A/B para el blog en EN/PT | **Alto** — 36 páginas duplicadas | Decisión |
| 2 | Si B: dejar de generar locales del blog + sacarlos del sitemap | Alto | Bajo (código) |
| 3 | Traducir título de `/en/nosotros/` y `/pt/nosotros/` | Medio | Bajo |
| 4 | Quitar sufijo de marca de los 3 títulos largos | Medio | Bajo |
| 5 | Títulos propios para `/blog/`, `/en/blog/`, `/pt/blog/` | Bajo | Bajo |
| 6 | Verificar `wordCount: 0` en GSC antes de actuar | — | Verificación |

**Los ítems 2-5 son una sola unidad de trabajo** y se pueden hacer en una sesión.

---

## Nota sobre `humanizalo`

Cuando se reescriba el copy, el skill `humanizalo` aplica: el tono actual tiene registro poético de marca y hay que quitarle los patrones de escritura de IA sin perder esa voz. Especialmente en los extractos de blog, que hoy suenan genéricos.
