# Auditoría total — Octavo Fuego

> Plan por fases. Estado: **Fase 1 completada**.
> Fecha: Diciembre 7, 2026 · Sitio: https://www.octavofuego.com

## Contexto

Tienda e-commerce de rapé amazónico. Astro 6 + SSR en Vercel (`@astrojs/vercel`), 3 locales (es/en/pt), 5 productos, blog. Deploy en `navio-azul/octavo-fuego`.

Herramientas disponibles para la auditoría:

| Necesidad | Herramienta |
|---|---|
| SEO técnico | skill `seo-audit` + OpenSEO `run_site_audit` |
| GEO / LLMs | skills `entity-seo`, `geo-llmstxt`, `seo-agi` + OpenSEO `generate_ai_visibility_prompts` |
| Competencia | OpenSEO `find_serp_competitors`, `get_domain_overview`, `get_backlinks_*` |
| Copy | skills `ad-copy-generator`, `comment-writer` |
| Conversión | skill `cro` |
| Marca / value prop | skills `foundation-persona`, `foundation-lean-canvas` |

`portfolio-copy` **no aplica**: está hecho para el proyecto del portafolio, no para esta tienda.

---

## Fase 0 — Línea base ✅

Completada antes de este documento.

- 4 auditorías OpenSEO (100 → 188 → 226 → 188 páginas)
- Lighthouse con 20 runs (mobile + desktop)
- Fix de host canónico: 110 URLs del apex → `www` (PR #72)
- Fix de canonical de producto que apuntaba a un 404 (PR #74)
- Migración de repo, deploy, dominio y registrar a NavioAzul

---

## Fase 1 — Técnico profundo ✅

**Skill:** `seo-audit` · **Costo:** 0 créditos

Cubierto:

- Backlog de los 348 issues priorizado por impacto/esfuerzo
- Auditoría por template (home, PDP, listado, blog, legal)
- hreflang: self-referencing, recíproco, `x-default`, targets vivos
- Sitemap: cobertura por locale, coincidencia con canonical
- robots.txt: bloqueos intencionales
- Core Web Vitals por plantilla
- Schema JSON-LD por tipo de página

**Entregable:** [`01-tecnico.md`](./01-tecnico.md)

---

## Fase 2 — Competencia y mercado 🎯

**Herramientas:** `find_serp_competitors` · `get_domain_overview` · `get_backlinks_overview` · skill `discover-competitive-analysis`

| Qué | Salida |
|---|---|
| Quién rankea por "rapé do acre", "rapé colombia", "rapé precio", "rapé ceremonial" | Mapa de competidores reales |
| Tráfico orgánico estimado de los 3-5 principales | Benchmark |
| Perfil de backlinks de octavofuego.com | Autoridad actual |
| Keywords con volumen donde no apareces | Lista de oportunidades |

**Costo:** ⚠️ créditos OpenSEO — estimar antes de correr
**Duración:** ~45 min
**Requiere:** confirmación de seeds de keywords

---

## Fase 3 — GEO / visibilidad en LLMs 🤖

**Skills:** `geo-llmstxt`, `entity-seo`, `seo-agi` + OpenSEO `generate_ai_visibility_prompts`

| Qué | Salida |
|---|---|
| Auditoría del `llms.txt` actual (`src-astro/public/llms.txt`) | Qué falta para que los LLMs entiendan el sitio |
| Cobertura de entidades: Organization, Product, Brand, `sameAs` | Gaps de Knowledge Graph |
| Prompts de AI visibility | Set editable |
| Corrida en ChatGPT / Claude / Gemini / Perplexity | Si mencionan la marca, y quién aparece en su lugar |

**Costo:** ⚠️ la generación de prompts no cobra; la corrida sí
**Duración:** ~1 h

---

## Fase 4 — Conversión 🛒

**Skill:** `cro`

| Qué | Salida |
|---|---|
| Home · PDP · carrito · checkout | Fricciones por pantalla |
| Jerarquía, prueba social, claridad de precio | Hallazgos accionables |
| Hipótesis priorizadas (impacto × esfuerzo) | Backlog de CRO |

**Costo:** 0 créditos · **Duración:** ~1 h
**Nota:** el checkout es mock (Bold no integrado). Se audita lo que existe.

---

## Fase 5 — Marca y propuesta de valor 🧭

**Skills:** `foundation-persona` + `foundation-lean-canvas`

| Qué | Salida |
|---|---|
| ICP: quién compra rapé en Colombia y por qué | Persona con evidencia |
| UVP vs lo que el sitio comunica hoy | Gap de posicionamiento |
| Lean canvas | Una página |

**Costo:** 0 créditos · **Duración:** ~45 min

---

## Fase 6 — Copy 📝

**Skills:** `ad-copy-generator`, `comment-writer`

Reescritura de las páginas que marquen las Fases 4 y 5. Incluye los 34 títulos y 27 meta descriptions duplicados entre locales.

**Costo:** 0 · **Duración:** ~45 min · **Depende de:** Fases 4 y 5

---

## Orden recomendado

```
1 → 2 → 3 → 4 → 5 → 6
```

- **1 primero**: sin el técnico limpio, medir competencia mide un sitio que declara mal quién es.
- **2 antes de 3**: saber quién ocupa las SERPs define qué prompts de IA importan.
- **5 antes de 6**: no se reescribe copy sin ICP y UVP.
- **4 y 5 al final**: necesitan todo el contexto para no ser genéricas.
