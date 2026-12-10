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

---

# Plan de contenido por volumen de búsqueda

> Medido con OpenSEO `research_keywords` (Dic 2026). Créditos de la cuenta: agotados tras esta investigación.

## Lista total, ordenada por volumen

| # | Keyword | Vol/mes | Mercado | Intención |
|---|---|---|---|---|
| 1 | `o'que é rapé` | 12.100 | BR | informativa |
| 2 | `rapé é droga` | 9.900 | BR | legal ⚠️ |
| 3 | `rapé indigena` | 8.100 | BR | informativa |
| 4 | `rapé faz mal` | 5.400 | BR | salud ⚠️ |
| 5 | `rapé o que é` | 4.400 | BR | informativa |
| 6 | `peyote` | 2.900 | CO | ⚠️ no escribir |
| 7 | `estrés postraumático` | 2.900 | CO | ⚠️ no escribir |
| 8 | `rapé que es` | 1.600 | CO | informativa |
| 9 | `hapé` | 880 | US | informativa |
| 10 | `bufo` | 880 | CO | ⚠️ no escribir |
| 11 | `colores chakras` | 590 | CO | adyacente |
| 12 | `chakra raiz` | 590 | CO | adyacente |
| 13 | `rapé medicina` | 480 | CO | informativa |
| 14 | `que es rapé` | 480 | CO | informativa |
| 15 | `toloache` | 390 | CO | ⚠️ no escribir |
| 16 | `rapeh` | 320 | US | informativa |
| 17 | `rapé tabaco` | 260 | CO | informativa |
| 18 | `sananga` | 260 | CO | informativa |
| 19 | `que es el rapé y para que sirve` | 210 | CO | informativa |
| 20 | `chakra garganta` | 170 | CO | adyacente |
| 21 | `rapeh ceremony` | 110 | US | informativa |
| 22 | `hapé near me` | 110 | US | **comercial** ⭐ |

## Artículos a escribir

| # | Artículo | Keywords | Volumen | Idioma |
|---|---|---|---|---|
| 1 | **O que é rapé** | `o'que é rapé` + `rapé o que é` | **16.500** | PT |
| 2 | **Rapé é droga?** ⚠️ | `rapé é droga` | **9.900** | PT |
| 3 | **Rapé indígena** | `rapé indigena` | **8.100** | PT |
| 4 | **Rapé faz mal?** ⚠️ | `rapé faz mal` | **5.400** | PT |
| 5 | **Qué es el rapé y para qué sirve** | `rapé que es` + `que es rapé` + `que es el rapé y para que sirve` | **2.290** | ES |
| 6 | **Rapé y tabaco: composición** | `rapé tabaco` | 260 | ES |
| 7 | **Sananga: qué es** | `sananga` | 260 | ES |

**Cobertura: ~42.700 búsquedas/mes con 7 artículos.**

## ⚠️ Advertencia de compliance

Los artículos 2 y 4 de Brasil ("é droga", "faz mal") tocan **estatus legal y salud**. El repo tiene `claims-compliance.test.ts` que bloquea claims engañosos (hubo un hotfix por eso en agosto 2026). Estos dos requieren tono factual, sin prometer beneficios terapéuticos, y revisión de contenido antes de publicar.

## 🔴 No escribir

`peyote` (2.900), `bufo` (880), `toloache` (390), `estrés postraumático` (2.900).

Sustancias psicoactivas con estatus legal delicado en Colombia. Riesgo legal, audiencia que no compra rapé, y contradice el posicionamiento de origen trazable.

## 🟡 Adyacencia

`colores chakras` (590), `chakra raiz` (590), `chakra garganta` (170): temas de chakras. Traerían tráfico sin intención de compra.

## Lo que falta medir

Los **keywords comerciales** (`comprar rapé`, `rapé preço`, `rapé onde comprar`) y la cola larga completa. Requiere recargar créditos de OpenSEO (~500).

El único término con intención de compra medido es `hapé near me` con **110/mes**. Eso confirma lo de la Fase 2: **la categoría se mueve por Instagram, no por búsqueda.**

## Resolución de la duda multilingüe

Traducir los 7 posts de ceremonias **no tiene sentido**: no responden a ninguna demanda en ningún idioma. Lo que sí tiene sentido es **escribir en portugués lo que Brasil busca** (artículos 1-4), y en español lo que Colombia busca (5-7).

Eso convierte el blog en multilingüe de verdad: mismo tema de negocio, contenido distinto por mercado según su demanda real.
