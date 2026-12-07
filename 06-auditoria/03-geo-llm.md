# Fase 3 — GEO / visibilidad en LLMs

> OpenSEO AI Visibility · Diciembre 7, 2026 · Colombia (2170) · `es`
> Estado: **prompts generados, tracker sin configurar**. Correr cuesta créditos — decisión pendiente.

## Qué se hizo

### Prompts generados (0 créditos)

15 prompts en 3 tópicos, con el modelo de OpenSEO a partir del contexto del proyecto:

**Tópico: comprar rapé en Colombia**
- ¿Dónde puedo comprar rapé en Colombia de forma segura?
- ¿Qué tiendas venden rapé en Colombia y permiten comprarlo en línea?
- ¿Cómo elegir un rapé de buena calidad antes de comprarlo en Colombia?
- ¿Qué opciones de rapé puedo comparar según sus ingredientes, origen y presentación?
- ¿Qué debo revisar al comparar precios y condiciones de envío de rapé en Colombia?

**Tópico: rapé do acre y su origen**
- ¿Dónde comprar rapé de Acre con información clara sobre su origen?
- ¿Cómo elegir un rapé de Acre según su procedencia y calidad?
- ¿Qué diferencias hay entre los rapés de Acre y cómo compararlos antes de comprar?
- ¿Qué tiendas ofrecen rapé de Acre y explican su origen de forma transparente?
- ¿Qué debería revisar en la descripción y el etiquetado del origen del rapé de Acre antes de comprarlo?

**Tópico: rapé ceremonial y su uso**
- ¿Dónde puedo encontrar rapé ceremonial de buena calidad en Colombia?
- ¿Qué debo tener en cuenta al elegir rapé ceremonial?
- ¿Cómo comparar distintas opciones de rapé ceremonial antes de comprar?
- ¿Qué información debería ofrecer un proveedor sobre el uso del rapé ceremonial?
- ¿Qué opciones existen para aprender a utilizar el rapé ceremonial de forma guiada?

*Nota:* el generador propuso una variante para España en el tercer tópico. Se corrigió a Colombia — la marca no vende en España.

### Lo que estos prompts revelan

Los tres tópicos son **intención comercial**, no curiosidad. Todos preguntan *dónde comprar* o *cómo comparar antes de comprar*. Es exactamente el hueco que la Fase 2 encontró en las SERPs de Google: nadie está respondiendo esas preguntas comercialmente en Colombia.

Si un LLM contesta "¿dónde comprar rapé en Colombia?" hoy, no tiene una fuente obvia que citar. Ahí entra la UVP de la Fase 5: origen trazable + precio por gramo.

---

## Estimación de costo

Configuración propuesta: **15 prompts × 5 motores = 75 observaciones**.

| Concepto | Créditos | USD |
|---|---|---|
| Una corrida completa | **900** | $0.90 |
| Corrida inmediata (run now) | 1.140 | $1.14 |
| Schedule semanal (4 checks/mes) | **3.600 /mes** | $3.60/mes |

**Motores disponibles y compatibilidad con Colombia:**

| Motor | ¿Soporta Colombia (2170)? |
|---|---|
| ChatGPT | ✅ |
| Gemini | ✅ |
| Google AI Overviews | ✅ |
| Google AI Mode | ✅ |
| Perplexity | ✅ (más caro por respuesta) |
| **Claude** | ❌ **no soporta 2170** |

Claude queda fuera de la configuración. No es una limitación de OpenSEO sino del proveedor para ese mercado.

---

## Qué falta para correrlo

1. Decidir el **presupuesto**: corrida única (~$1.14) o schedule semanal (~$3.60/mes)
2. Guardar el tracker con los 15 prompts y los 5 motores
3. Correr la primera medición
4. Leer resultados: `get_ai_visibility_results`, `get_ai_visibility_sources`, `get_ai_visibility_answer`

El tracker está en `configured: false`, así que no hay consumo hasta que se confirme.

---

## Por qué vale la pena (aunque el SEO de Google esté en cero)

El SEO tradicional en esta categoría es una siembra a 6-12 meses con volúmenes bajos. La visibilidad en LLMs tiene dos diferencias:

1. **Empieza antes.** Los modelos no tienen un índice de 4 meses de antigüedad que haya que construir; citan fuentes que encuentren.
2. **La competencia es menor.** Los importados con marca fuerte tampoco están optimizando para esto en Colombia.

Pero hay que ser honesto: **es una apuesta, no una certeza.** Sin la corrida no sabemos si los LLMs ya mencionan la marca (probablemente no) ni a quién citan en su lugar. Ese dato es el que justifica o descarta la inversión.

---

## Recomendación

**Correr una vez ($1.14) antes de comprometer un schedule.**

Con una sola medición se ve:
- si la marca aparece (esperado: no)
- a quién citan los modelos en su lugar — y si esas fuentes son alcanzables
- si el esfuerzo de contenido de la Fase 6 puede mover esa aguja

Si los resultados muestran fuentes alcanzables (blogs, tiendas, foros), tiene sentido el schedule. Si citan únicamente Wikipedia y medios grandes, el retorno es dudoso y conviene priorizar Google.
