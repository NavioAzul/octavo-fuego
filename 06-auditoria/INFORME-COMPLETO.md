---
title: "Octavo Fuego — Investigación completa"
subtitle: "Auditoría técnica, mercado, competencia, estrategia y plan de acción"
author: "Navio Azul · Diciembre 2026"
date: "11 de diciembre de 2026"
lang: es
---

# Resumen ejecutivo

Este documento consolida la investigación completa sobre Octavo Fuego: el estado técnico del sitio, la demanda real por mercado, el mapa de competidores, la estrategia de negocio y el plan de acción.

**Las cinco conclusiones que resumen todo:**

1. **El sitio está técnicamente sano.** 348 problemas de SEO detectados y reducidos a 141 (−59%). Cero páginas rotas. Core Web Vitals en verde. Lo que falta es contenido y catálogo, no ingeniería.

2. **La categoría no tiene demanda de búsqueda en Colombia.** 5.310 búsquedas mensuales en total, casi todas informativas ("qué es el rapé"). El único término con intención de compra medido son 110 búsquedas al mes. En Brasil hay 40.000, también informativas.

3. **Ningún competidor captura la intención comercial.** El más cercano, Ancestrina, obtiene 91 visitas al mes y el 90% son su propio nombre de marca. La categoría se mueve por marca, no por búsqueda.

4. **El problema real es el catálogo: 5 variedades contra 143 del líder.** El SEO se puede copiar; el catálogo no. Con 5 productos no hay long tail que capturar.

5. **Hay una restricción legal que reordena todo.** El rapé es tabaco. Colombia prohíbe su publicidad, promoción y patrocinio. Meta, Instagram y TikTok prohíben venderlo. **No hay canal de adquisición disponible:** el crecimiento solo puede venir de recompra y venta mayorista.

**La decisión pendiente no es de marketing. Es legal:** enviar el correo de consulta a un abogado (anexo) antes de invertir en contenido, empaque o exportación.

---

# 1. Estado técnico del sitio

## Punto de partida y resultado

La auditoría de OpenSEO se ejecutó cinco veces sobre el sitio en producción. El punto de partida era 348 problemas; el estado final es 141.

| Problema | Inicial | Final | Δ |
|---|---|---|---|
| `canonicalized-page` | 102 | 27 | −75 |
| `orphan-page` | 78 | 0 | −78 |
| `heading-order-skip` | 19 | 0 | −19 |
| `title-too-long` | 46 | 28 | −18 |
| `meta-description-too-long` | 42 | 25 | −17 |
| `duplicate-title` | 34 | 34 | 0 |
| `duplicate-meta-description` | 27 | 27 | 0 |
| `broken-page` | 0 | 0 | — |
| **Total** | **348** | **141** | **−207 (−59%)** |

El criterio de éxito del proyecto pedía una reducción del 80% en canonicalización y páginas huérfanas. Se logró **−85%** (de 180 a 27).

## Lo que se corrigió

**Host canónico.** El sitemap, el redirect del apex y la propiedad de Google Search Console coincidían en `www.octavofuego.com`, pero **110 URLs en 34 archivos** estaban hardcodeadas al apex. Cada página declaraba un canonical que redirigía de vuelta a sí misma. Se corrigió y se agregó un test de regresión.

**Productos sin ruta root.** Los cinco productos vivían solo bajo `/es/` porque `prefixDefaultLocale: false` no genera rutas root para páginas de locale dinámico, y los redirects explícitos tenían prioridad sobre cualquier ruta. Se creó una ruta root y se aplicó una sola forma de URL con barra final.

**hreflang incoherente.** Los productos declaraban `hreflang="es"` y `x-default` hacia una URL que devolvía 404, y su canonical no figuraba en el conjunto. Google descarta el cluster completo en ese caso.

**Sitemap no canónico.** 81 de 83 entradas usaban prefijo `/es/` mientras los canonical apuntaban a la raíz.

**Jerarquía de encabezados.** El salto `h1 → h3` venía de dos componentes distintos, no de uno.

## Rendimiento

| Métrica | Valor |
|---|---|
| Performance | 97–100 escritorio · 94–99 móvil |
| SEO | 100 |
| Accesibilidad | 96–100 |
| LCP | 0,9 s escritorio · 1,7–2,9 s móvil |
| CLS | 0,001–0,07 |
| TTFB | 12–14 ms |

No hay nada urgente en rendimiento.

## Lo que queda

- 34 títulos y 27 descripciones duplicados entre es/en/pt — **son el mismo post del blog generado en tres idiomas sin traducir**.
- 46 títulos y 42 descripciones fuera de longitud.
- Cobertura del sitemap: 29 páginas en español, 27 en inglés, 27 en portugués.

---

# 2. Demanda de mercado

## Volumen medido por mercado

| Mercado | Búsquedas/mes | Intención dominante | Competencia comercial |
|---|---|---|---|
| **Colombia** | 5.310 | informativa | ninguna |
| **Brasil** | ~40.000 (141.000 con ruido) | informativa y legal | local fuerte |
| **EE.UU. / inglés** | 2.580 | informativa | madura |

## Los términos reales

**Colombia:**

```
rapé que es               1.600
rapé medicina               480
rapé tabaco                 260
sananga                     260
que es el rapé y para qué   210
```

**Brasil** (los 141.000 incluyen "horario acre" y "alto acre", que son geografía y transporte):

```
o'que é rapé      12.100
rapé é droga       9.900
rapé indigena      8.100
rapé faz mal       5.400
rapé o que é       4.400
```

**EE.UU.:**

```
hapé               880
rapeh              320
rapeh ceremony     110
hapé near me       110   ← el único con intención de compra
```

## La lectura

La categoría **no tiene demanda comercial de búsqueda**. Quien busca rapé está aprendiendo qué es, no decidiendo dónde comprar. Eso no es un problema de SEO: es la naturaleza del mercado.

Y explica por qué todos los competidores viven de marca e Instagram, no de Google.

## La posición propia

| Métrica | Valor |
|---|---|
| Tráfico orgánico | **0 medible** |
| Keywords posicionados (de 12 medidos) | **0** |
| Backlinks | 46 (44 dominios) |
| Rank de dominio | **0** |
| Páginas rotas | 0 |

Los backlinks crecen de forma sana desde mayo (1 → 46), sin enlaces rotos. Falta autoridad y contenido, no perfil de enlaces.

## El plan de contenido derivado

| Artículo | Keywords | Volumen | Idioma |
|---|---|---|---|
| O que é rapé | `o'que é rapé` + `rapé o que é` | 16.500 | PT |
| Rapé é droga? | `rapé é droga` | 9.900 | PT |
| Rapé indígena | `rapé indigena` | 8.100 | PT |
| Rapé faz mal? | `rapé faz mal` | 5.400 | PT |
| Qué es el rapé y para qué sirve | `rapé que es` + variantes | 2.290 | ES |
| Rapé y tabaco | `rapé tabaco` | 260 | ES |
| Sananga: qué es | `sananga` | 260 | ES |

**Cobertura: ~42.700 búsquedas/mes con siete artículos.**

Advertencia: los dos artículos brasileños sobre legalidad y salud tocan el terreno más riesgoso y requieren revisión legal antes de publicar.

---

# 3. Competidores: el mapa completo

## Los diez documentados

| # | Competidor | Mercado | SKUs rapé | Precio/g | Verificado |
|---|---|---|---|---|---|
| 1 | Shamanic Supply | EE.UU. + Reino Unido | **143** | $2,41–3,33 retail · $0,94–1,80 mayorista | Sí |
| 2 | Queen of the Forest | EE.UU. → global | 45 | $3,20–3,70 | Sí |
| 3 | Medicina Sagrada | Brasil + socio EE.UU. | 58 | $0,48–0,60 | Sí |
| 4 | Sacred Connection | EE.UU. → Europa | 40+ | $14–90 por envase | Sí |
| 5 | Haux | Colombia | 44 | $2–4 | Sí |
| 6 | Ancestrina | Europa (GBP) | 33 | ~$5–6 | Sí |
| 7 | Plaza Vegana | Colombia | 32 | $2,00 | Sí |
| 8 | Flores do Astral | Brasil | 22+ | — | Sí |
| 9 | Yomera | Alemania | 6 | $3,37 | Sí |
| 10 | Fogo Violeta | Brasil | — | $0,47 | Sí |

Waking Herbs bloquea rastreadores (HTTP 403). Se desconoce si comercializa rapé.

## El mapa de precios por gramo

```
Fogo Violeta (Brasil doméstico)      $0,47
Medicina Sagrada (Brasil)            $0,48
Octavo Fuego (Colombia)              $0,88   ← el más barato de Colombia
Shamanic Supply mayorista       $0,94 – $1,80
Plaza Vegana (Colombia)              $2,00
Shamanic Supply retail          $2,41 – $3,33
Queen of the Forest             $3,20 – $3,70
Yomera (Alemania)                    $3,37
Ancestrina (Europa)                  $5,00
```

**El hallazgo incómodo:** el precio minorista de Octavo Fuego está **por debajo del precio mayorista de Shamanic Supply**. No queda margen para vender al por mayor a Europa: un importador consigue mejor precio con el incumbente.

Y en Europa el mismo producto se vende a 3 o 4 veces el precio colombiano.

## El mapa de posicionamiento

Ejes: catálogo (pocas a muchas variedades) y control de origen (revendedor a productor con relación directa).

```
        CONTROL DE ORIGEN ALTO
                 │
   Octavo Fuego  │  Shamanic Supply (143)
   (5, directo)  │  Medicina Sagrada (58, produce)
                 │  Queen of the Forest (45)
─────────────────┼──────────────────────────
   CATÁLOGO BAJO │        CATÁLOGO ALTO
                 │
                 │  Sacred Connection (socio US)
                 │  Haux · Ancestrina · Plaza Vegana
                 │  Flores do Astral
        CONTROL DE ORIGEN BAJO
```

Octavo Fuego ocupa solo el cuadrante superior izquierdo. **Un espacio vacío no es una oportunidad por sí mismo: puede estar vacío porque no funciona.**

Los tres competidores con diez años de operación eligieron catálogo.

---

# 4. Shamanic Supply: el competidor de referencia

No es Queen of the Forest el espejo. Es Shamanic Supply.

## Quiénes son

**Shamanic Supply, LLC** — casilla postal 1248, Vallecitos, Nuevo México, EE.UU. Operando desde **2015**. Dos tiendas: Estados Unidos y Reino Unido.

**No tienen local comercial.** Son un distribuidor con escaparate online, y eso explica todo su modelo.

## El catálogo

| | Octavo Fuego | Shamanic Supply |
|---|---|---|
| Variedades | **5** | **143** |
| Tribus | 1 | **11** |
| Categorías | rapé | rapé, sananga, kambô, kuripes, aceites, cenizas, resinas |

Su sistema de identificación:

```
Tribu      Apurinã, Fulni-ô, Huni Kuin, Katukina, Kuntanawa,
           Nukini, Puyanawa, Shanenawa, Shawadawa, Yaminawa, Yawanawá
Variedad   Tsunu, Cacau, Paricá, Cumaru, Mulateiro, Veia de Pajé...
Fuerza     Light · Regular · Strong · XStrong
SKU        YTF = Yawanawá Tsunu Forte · KTX = Katukina Tsunu XStrong
```

## El modelo de inventario — lo más inteligente

| Nivel | Cómo funciona | Velocidad |
|---|---|---|
| Mayorista | **Hecho a pedido.** Nunca almacenan. Se prepara fresco en Acre y se envía desde Brasil. | Lento |
| Tienda EE.UU. | Stock físico de 15 variedades top, 125 g a 1 kg | Mismo día |

Cero inventario para mayorista, inventario solo de lo que rota. Resuelve el problema clásico del importador: no inmovilizar capital en stock que no se mueve.

## Las condiciones mayoristas

```
Mínimo           999 dólares
Por variedad     250 gramos
Cuenta           no hace falta registrarse
Precio           "a pedido" — se libera al calificar
Papelería        ellos preparan los documentos de exportación
Garantía         hasta que el tracking marca aduana del país destino
```

Cuatro decisiones que valen copiar: precio oculto (filtra curiosos), mínimo alto pero alcanzable, sin cuenta (baja fricción), ellos hacen la papelería.

## Cómo se sacan el riesgo de encima

- **DDU** (entrega con derechos sin pagar): el comprador paga arancel e IVA.
- **Sin compensación por retención aduanera**, explícito en la política.
- **Seguro de envío de terceros** (Corso): reclamos de pérdida, robo o daño los gestiona otro.
- Envío gratis desde 109 dólares nacional y 325 internacional, lo que empuja el ticket.

## Su texto legal

> "Los productos de Shamanic Supply están destinados a **adultos de 21 años o más**. Al comprar, los clientes confirman que **están legalmente autorizados a recibir estos productos en su jurisdicción**."

> "La información de este sitio es **solo con fines educativos** y no pretende **diagnosticar, tratar, curar, prevenir o mitigar ninguna enfermedad**. Las declaraciones no han sido evaluadas por la FDA."

Ese texto hace tres cosas: fija la edad en el estándar más alto, **transfiere al comprador la responsabilidad de legalidad** en su país, y se desliga de cualquier afirmación de salud.

## Su contenido

```
What Is Rapé? (Complete Guide)
Beginner's Guide to Hapé
Find Your Hapé
Rapé Ceremony Guide
What Is a Kuripe?
What Is a Tepi?
All Articles & Guides
```

Son exactamente los artículos propuestos en el plan de contenido de este informe. Ellos ya los construyeron.

## Sus pagos

```
American Express · Diners Club · Discover · JCB · Mastercard · Visa
```

Sin PayPal, pero aceptando Diners y JCB — marcas que muchos procesadores rechazan. **Existe procesador dispuesto a operar este negocio.** La pregunta no es si se puede, sino cuál.

---

# 5. Patrones de keywords y arquitectura de contenido

## El patrón que usan los cinco

```
[tribu] + [variedad] + "rapé/hapé/hape/rapeh" + [tamaño] + [intención]
```

### Las cinco piezas

**1. Variantes ortográficas.** Todos capturan `rapé · hapé · hape · rapeh · rapéh · rumã · rume`. Queen of the Forest lo escribe literal en su categoría: *"también conocido como hapé, hape o rapeh"*. Medicina Sagrada confirma el nombre indígena: *"Rapé, o en su propia lengua Rumã"*.

Octavo Fuego usa solo "rapé" y pierde las otras cuatro.

**2. Nombre de tribu como categoría raíz**, con página propia e historia.

**3. Nombre de variedad** como long tail: Tsunu, Paricá, Cumaru, Mulateiro, Murici, Cacau, Jurema Preta, Veia de Pajé, Canela de Velho.

**4. Intención.** Queen of the Forest creó `/intention/grounding/` con 21 blends. Su fórmula de título: `Murici Rapé (Hapé) – Clarity & focus · Beginner-friendly`.

**5. Educativo.** Los tres grandes tienen "qué es rapé" y "guía para principiantes". Queen of the Forest además tiene una página "is hapé legal", que también es una búsqueda real.

## La ficha de producto ideal (Medicina Sagrada)

```
H1        Rapé Huni Kuin – Canela de Velho
Comp      Tabaco: Sabiá | Cinza: Tsunu
Origen    Terra Indígena Igarapé do Caucho, Tarauacá, Acre
          "900 personas, 187 familias del grupo Pano"
Fuente    enlace a una noticia externa sobre la comunidad
Peso      10g / 20g / 50g
Fotos     "Producto artesanal — foto meramente ilustrativa"
```

El detalle de composición (`tabaco + ceniza`) es SEO de cola larga y además es la información que un comprador experto busca.

## El texto de "muestra botánica"

> "Todos los productos son vendidos como **muestras botánicas**, sin reivindicaciones expresas o implícitas para un propósito o uso específico. Toda la información provista es solo para fines de **investigación educativa, científica, etnográfica e histórica**."

---

# 6. Análisis competitivo estructurado

## Matriz de capacidades

| Capacidad | Shamanic Supply | Queen of the Forest | Medicina Sagrada | Sacred Connection | Plaza Vegana | Octavo Fuego |
|---|---|---|---|---|---|---|
| Variedades de rapé | 143 | 45 | 58 | 40+ | 32 | **5** |
| Página por tribu | Sí | Sí | Sí | Sí | No | No |
| Composición en ficha | Parcial | Parcial | Sí | Parcial | Parcial | No |
| Línea sin tabaco | No | No | Sí | Sí | No | No |
| Kuripe / tepi | Sí | Sí | Sí | Sí | Sí | **No** |
| Wholesale | Sí | Sí | No | Sí | No | No |
| Almacén en destino | EE.UU. + UK | EE.UU. | No | EE.UU. | Colombia | No |
| Guías educativas | 6 | 5+ | Sí | Sí | Parcial | No |
| Pago con tarjeta | Sí | Sí | Sí | Sí | Sí | **No** |
| Multilenguaje | No | No | No | 5 idiomas | No | 3 idiomas |
| Origen directo | Sí | Sí | Sí | Vía socio | No | Sí |

## Dónde no competir

- **Catálogo.** 143 contra 5 no se cierra en un trimestre.
- **Precio en Brasil.** Fogo Violeta a $0,47/g y Medicina Sagrada a $0,48/g lo hacen imposible.
- **Europa sin socio.** Sacred Connection ya tiene cinco idiomas y subdominio mayorista.

## Dónde sí hay espacio

| Oportunidad | Evidencia | Confianza |
|---|---|---|
| Mercado hispanohablante sin almacén | Sacred Connection traduce pero no opera local; Ancestrina no tiene mayorista | Media |
| Mayorista con precio real | Solo dos competidores lo ofrecen | Alta |
| Local físico en Colombia | Ningún competidor tiene Google Business Profile | Alta |
| Pago con tarjeta en Colombia | Plaza Vegana lo hace desde 2019 | Alta |
| Accesorios (kuripe/tepi) | Todos los venden, Octavo Fuego no | Alta |

---

# 7. El playbook aplicable

## Qué copiar de cada uno

| Competidor | La mejor práctica | Cómo se ve |
|---|---|---|
| Shamanic Supply | SKU por tribu | `YTS-10` · `YTS-20` · `YTS-30` |
| Shamanic Supply | Inventario en dos niveles | Mayorista a pedido + stock local de lo que rota |
| Queen of the Forest | Fórmula de título | `Tsunú Rapé (Hapé) – Enfoque · Principiantes` |
| Queen of the Forest | Taxonomía por intención | `/intencion/enfoque/` |
| Medicina Sagrada | Ficha con composición | `Tabaco: Sabiá · Ceniza: Tsunu` |
| Medicina Sagrada | Disclaimer de muestra botánica | El texto legal exacto |
| Sacred Connection | 5 idiomas + subdominio mayorista | `wholesale.tudominio.com` |
| Sacred Connection | eBook gratis + página "dónde comprar" | Captura y keyword comercial |
| Plaza Vegana | Stack de pagos | Tarjetas + PSE + Daviplata + Bre-B + crypto |
| Plaza Vegana | Umbral de envío gratis | Empuja el ticket promedio |
| Flores do Astral | Línea de autor | Nombres propios = margen propio |
| Ancestrina | Posicionamiento a practicantes | "Para quienes trabajan con medicina ancestral" |
| Yomera | La prueba | 6 productos bastan para operar en Alemania |

## El orden de aplicación

### Semana 1 — cero costo, cero dependencias

| Acción | De quién | Tiempo |
|---|---|---|
| SKU por variedad | Shamanic Supply | 1 h |
| Las cinco variantes ortográficas | Todos | 2 h |
| Composición tabaco + ceniza en las fichas | Medicina Sagrada | 3 h |
| Disclaimer de muestra botánica | Medicina Sagrada | 30 min |
| Títulos con la fórmula | Queen of the Forest | 1 h |

### Semana 2-3 — requiere decisiones

Habilitar pago real · umbral de envío gratis · las seis guías · página "dónde comprar rapé en Colombia" · kuripe y tepi como producto.

### Mes 2 — requiere catálogo o estructura

Taxonomía por intención · página por variedad · recomendador en tres preguntas · muestras de bajo precio · línea de autor · puntos de fidelidad.

### Mes 3 en adelante — requiere operación

Programa mayorista · subdominio de wholesale · español para España · inventario en destino.

## La regla que atraviesa todo

| Práctica | Cuántos la hacen |
|---|---|
| Variantes ortográficas | 5 de 5 |
| Kuripe y tepi como producto | 5 de 5 |
| Guías educativas | 5 de 5 |
| Pago con tarjeta | 5 de 5 |
| Página por tribu | 4 de 5 |
| Más de 20 variedades | 4 de 5 |

**Cuando el 100% de los competidores hace algo, no es una ventaja: es el piso.** No tenerlo te saca del juego, no te hace distinto.

## Lo único que nadie tiene

**Ningún competidor tiene local físico.** Shamanic Supply es una LLC con casilla postal. Plaza Vegana y Haux son solo online. Queen of the Forest igual.

Si existe un punto donde un cliente pueda entrar: Google Business Profile con categoría "Tobacco shop", reseñas de Google y mostrador como canal de venta. **Eso no se copia: se tiene o no se tiene.**

---

# 8. Estrategia de negocio

## La restricción que define todo

**El rapé es tabaco.** Colombia prohíbe su publicidad, promoción y patrocinio (Ley 1335 de 2009). Meta, Instagram y TikTok prohíben comerciar y promocionar tabaco, incluidos sus accesorios. WhatsApp Business posiblemente también.

```
Sin anuncios
Sin redes para vender
Sin patrocinio
─────────────────────────────
Las redes NO son canal de adquisición
```

**El crecimiento solo puede venir de recompra y venta directa a mayoristas autorizados.**

## La secuencia corregida

```
Fase 0  Legal (semanas 1-6)
Fase 1  B2C Colombia (validación, no crecimiento)
Fase 2  Mayorista Europa (en paralelo)
Fase 3  Mayorista Colombia
Fase 4  Brasil (último, como origen)
```

El borrador original ponía Brasil antes de Europa. Se invirtió porque Brasil exige registro Anvisa, estructura legal local, Pix y logística transfronteriza, para un mercado cuyo volumen es enteramente informativo. Europa exige una sola relación: un importador.

## El modelo de entrada validado

**Medicina Sagrada** (Brasil) tiene un socio en Estados Unidos: **Sacred Connection**, que opera en cinco idiomas y tiene subdominio mayorista.

```
Brasil produce · EE.UU. vende · Europa consume
```

Ese es el circuito que funciona. No es D2C desde el origen: es un socio local que importa.

## Las compuertas

| Fase | Compuerta |
|---|---|
| 0 Legal | Concepto legal favorable, suministro formal, margen positivo |
| 1 Colombia | Recompra a 60 días ≥ 30%, margen positivo |
| 2 Europa | Dos recompras del primer importador |
| 3 Colombia mayorista | Cinco compradores con dos pedidos y pagos al día |
| 4 Brasil | Registro Anvisa aprobado y números positivos |

## El tablero mensual

Recompra a 60 días · margen por canal · pedidos y tamaño promedio · concentración del mayor cliente · quiebres de stock y días de importación.

---

# 9. Marco legal — lo que bloquea

## Las preguntas que solo un abogado responde

1. ¿El rapé de uso ancestral está sujeto a la Ley 1335 de 2009? ¿Existe excepción por uso tradicional, origen indígena, o reconocimiento del INVIMA como medicamento?
2. ¿Es legal comercializarlo por comercio electrónico en Colombia? ¿Requiere registro o habilitación?
3. ¿La web actual —con menciones de beneficios, selector por intención y la expresión "medicina ancestral"— configura publicidad sancionable?
4. ¿Qué documentación debe existir para acreditar una importación formal desde Brasil?
5. ¿Qué conductas cuentan como promoción? ¿El contenido educativo? ¿El contacto con terapeutas? ¿Un congreso?
6. ¿La posición arancelaria 2403 99 10 es la correcta para exportar a la Unión Europea?
7. ¿Se consideran el kuripe y el tepi accesorios de tabaco, o artesanías sin restricción?
8. Si una misma empresa vende artesanías y rapé, ¿la restricción de promoción aplica a toda la marca o solo a la línea de tabaco?

## Sobre "es ancestral, no debería aplicar"

La ley regula **por composición**, no por origen cultural. El rapé se elabora con *Nicotiana rustica*: es tabaco. "Ancestral" e "indígena" son descriptores culturales, no categorías legales.

El único camino de exención es el reconocimiento del INVIMA como medicamento o tecnología en salud, que exige registro sanitario y evidencia. Una tradición de siglos no equivale a un registro sanitario.

Existe un matiz real: la Constitución protege la autonomía indígena y la medicina tradicional. Pero ese espacio, si existe, protege a la comunidad que produce y usa su tabaco, no a una marca comercial que lo revende.

## Las multas en juego

En Colombia, por publicidad o promoción de tabaco, el artículo 26 de la Ley 1335 fija:

| A quién | Primera vez | Reincidencia |
|---|---|---|
| Comerciante al detal o al por mayor | 2 a 3 salarios mínimos | 4 a 5 |
| "Demás casos" | 250 a 300 salarios mínimos | 350 a 400 |

En qué grupo cae una marca importadora es exactamente la pregunta para el abogado.

A eso se suma: empaque sin las advertencias exigidas (artículo 25) y, si el producto no ingresó legalmente, decomiso y posibles sanciones penales. **Esto último preocupa más que la web.**

## Sobre los competidores que operan igual

Que otras tiendas lo hagan y sigan abiertas **no significa que cumplan**. Puede ser que todavía no fueron sancionadas.

Haux, por ejemplo, vende psilocibina escribiendo "Ps1locib1n1" con números. Eso no es encontrar la excepción legal: es esquivar la detección. Funciona hasta que deja de funcionar.

## Los textos legales que usan los que llevan años

**Muestra botánica** (Medicina Sagrada):

> "Todos los productos son vendidos como muestras botánicas, sin reivindicaciones expresas o implícitas para un propósito o uso específico."

**Jurisdicción del comprador** (Shamanic Supply):

> "Al comprar, los clientes confirman que están legalmente autorizados a recibir estos productos en su jurisdicción."

**Divulgación de tabaco** (Queen of the Forest):

> "Estas son mezclas de rapé amazónico **a base de tabaco**."

Queen of the Forest es el único que lo dice en la ficha. Los otros lo esconden tras "botanical" y "medicina".

## La paradoja de la construcción de marca

Si no hay publicidad, ni promoción, ni patrocinio, y WhatsApp Business no permite vender tabaco:

**¿Cómo se construye marca?**

El competidor más cercano resuelve esto de un modo revelador: **82 de sus 91 visitas mensuales son gente que busca su nombre**. Su marca se construyó en un canal que no es Google ni anuncios.

Los candidatos a evaluar con el abogado: presencia en retail autorizado (el anaquel no es publicidad), retiros y ceremonias (experiencia, no promoción), contenido educativo sobre la planta, y boca a boca estructurado.

Sin resolver eso, la fase B2C no tiene motor.

---

# 10. Marca y propuesta de valor

## La persona: "El Practicante con Criterio"

Alguien de 28 a 45 años, en Bogotá, Medellín o Cali, que ya conoce el rapé y ahora elige proveedor. No busca que le expliquen qué es: busca señales de que este envío es limpio, la cadena es real y el precio no es un abuso.

**Cita construida:** *"Yo no necesito que me expliquen qué es el rapé. Necesito saber de dónde viene este y por qué me estás cobrando esto."*

**Objeción central:** *"¿Cómo sé que es puro?"*

**Criterios, en orden:** origen verificable → precio por gramo → seriedad de la respuesta → variedad.

**Competidor real:** volver al Instagram de siempre. No Plaza Vegana.

*Confianza: media. Derivada de documentos internos, sin entrevistas a clientes.*

## El gap de propuesta de valor

**Lo que el sitio dice hoy:**

> "Medicina ancestral para el alma moderna"

**El problema:** esa frase la puede usar cualquier competidor del rubro. No dice qué tiene Octavo Fuego que no tenga Plaza Vegana.

**Lo que sí diferencia:**

| Activo | ¿Diferencial? |
|---|---|
| Origen Acre con relación directa | Sí — los importados no lo dicen con esa especificidad |
| Precio por gramo explícito | Sí — poco común en el rubro |
| Base en Colombia, pago en pesos, WhatsApp | Sí frente a importados |
| Estética cuidada | No — es higiene, no ventaja |

**Propuesta de valor propuesta:**

> **Rapé del Acre, directo y con el precio por gramo a la vista.**
> Trazabilidad real, sin aduana y sin letra chica.

Ataca la objeción (¿es puro?), el criterio de precio y la ventaja logística en una línea.

*Marcada como hipótesis hasta validar con clientes reales.*

## El lean canvas

| Bloque | Contenido |
|---|---|
| Problema | Conseguir rapé de origen confiable en Colombia sin investigar de cero |
| Segmentos | B2C practicante 28-45 · B2B tiendas naturistas, centros de yoga, ecolodges |
| Propuesta de valor | Rapé del Acre directo, precio por gramo a la vista |
| Solución | Comercio electrónico con fichas por variedad, origen explícito, WhatsApp |
| Canales | Retail autorizado, WhatsApp, boca a boca |
| Ingresos | 10 g $35.000 · 20 g $70.000 · 30 g $100.000 · mayorista |
| Costos | Importación desde Acre, logística, pasarela, hosting |
| Métricas | Recompra, ticket promedio, conversión a WhatsApp |
| Ventaja injusta | Relación directa con las comunidades del Acre |

---

# 11. Plan de acción

## Lo que bloquea todo

**Enviar el correo legal.** Está redactado y listo. Las respuestas cambian el plan completo: si hay excepción por uso ancestral, se cae la mayor parte de la restricción. Si no la hay, se confirma el camino restrictivo.

## En paralelo, sin costo

| Acción | Esfuerzo | Impacto |
|---|---|---|
| SKU por variedad | 1 h | Habilita mayorista |
| Cinco variantes ortográficas | 2 h | SEO inmediato |
| Composición tabaco + ceniza en fichas | 3 h | SEO + confianza |
| Disclaimer de muestra botánica | 30 min | Reduce riesgo |
| Fórmula de títulos | 1 h | SEO + claridad |

## Lo que requiere decisión

- **Habilitar pago real.** Plaza Vegana demuestra que existe procesador en Colombia.
- **Cerrar los locales del blog** no traducidos (36 páginas duplicadas).
- **Arreglar los cuatro títulos** pendientes, incluido `/en/nosotros/`.

## Lo que requiere inversión

- Ampliar catálogo (la diferencia real contra el líder).
- Kuripe y tepi como línea de producto.
- Las seis guías educativas, previa revisión legal.
- Programa mayorista con las condiciones de Shamanic Supply.

## Lo que requiere datos internos

Cuatro números que solo el negocio tiene: **cuántos clientes compran hoy, cuántos repiten, cada cuánto, y con qué margen.**

Sin esos datos, la estrategia sigue siendo hipótesis razonable.

---

# Anexo A — Inventario de contenido

## A.1 Volumen de contenido por competidor

| Competidor | Páginas | Qué es |
|---|---|---|
| **Queen of the Forest** | **477** | El archivo cultural más grande de la categoría |
| Ancestrina | 298 | Terapia y bienestar, no rapé |
| Sacred Connection | 52 | El contenido más enfocado en rapé |
| Shamanic Supply | 32 | Guías permanentes (no blog) |
| Plaza Vegana | 26 | Bienestar general, poco rapé |
| Medicina Sagrada | 4 | Aprendizaje básico |
| **Haux** | 13 | **Tema por defecto de WordPress** |
| Flores do Astral · Yomera · Fogo Violeta | sitemap no accesible | — |

### Detalle de Queen of the Forest

```
/forever-the-forest     341   ← publicación cultural propia
/projects                25
/rape-snuff              19
/rapeh-guide             17
/madrecita               14
/medicine-music          10
/medicine                 8
/environmental            8
/communities              6
/prayers                  5
```

### Detalle de Shamanic Supply (32 guías)

```
Qué es / fundamentos
  /pages/what-is-rapeh
  /pages/beginners-guide-to-hape-the-shamanic-snuff-101
  /pages/the-ancient-art-of-rapeh
  /pages/haux-haux-meaning
  /pages/the-history-of-shamanism
  /pages/the-amazon-rainforest-biome

Ceremonia y elección
  /pages/rapeh-ceremony-guide
  /pages/find-your-hape

Accesorios
  /pages/what-is-a-kuripe-pipe
  /pages/what-is-a-tepi
  /pages/kene-the-sacred-geometric-art-of-the-shipibo-conibo-people

Monografías de plantas
  /pages/sananga-eye-drops-benefits
  /pages/make-your-own-fresh-sananga-eye-drops-at-home
  /pages/kambo-benefits-guide
  /pages/mulungu-benefits-guide
  /pages/mugwort-artemisia-guide
  /pages/copaiba-oil-guide
  /pages/dragons-blood-guide
  /pages/palo-santo-guide
  /pages/bobinsana-the-amazons-hidden-gem

Comercial
  /pages/wholesale-rapeh-hape
  /pages/shipping-information-for-our-valued-european-customers
  /pages/legal-disclaimer
```

### Detalle de Sacred Connection (52 artículos, muestra)

```
/100-ways-to-blow-rape/
/what-is-rape/
/what-is-rape-shamanic-snuff/
/benefits-of-rape/
/sacred-ashes/
/rape-tree-ash-traditions/
/what-is-a-kuripe/
/what-is-a-hape-ceremony/
/is-hape-legal-in-the-us/
/where-to-buy-rape/
/rape-for-sale/
/exploring-tobacco-free-hapeh/
/rape-for-energetic-hygiene/
/snuff-lineage-migration-trends/
/the-katukina/  ·  /the-huni-kuin/  ·  /the_yawanawa_tribe/
/the_kuntanawa-family-hape-snuff/  ·  /the_puyanawa_tribe/  ·  /the-apurina-tribe/
```

### Detalle de Medicina Sagrada (4 páginas)

```
/aprenda/
/aprenda/primeiro-rape/
/aprenda/escolher-aplicador/
/aprenda/preparar-com-cuidado/
```

---

## A.2 Blog propio — las 7 entradas

| # | Slug | URL | Título | Caracteres | Archivo de contenido |
|---|---|---|---|---|---|
| 1 | `guia-completa-rape` | `/blog/guia-completa-rape/` | Guía Completa del Rapé do Acre: Origen, Variedades y Uso Ceremonial \| Octavo Fuego | **82** | Sí |
| 2 | `guia-principiantes` | `/blog/guia-principiantes/` | Guía para Principiantes: Cómo Empezar con el Rapé do Acre \| Octavo Fuego | **72** | Sí |
| 3 | `ceremonia-rape` | `/blog/ceremonia-rape/` | Cómo es una Ceremonia de Rapé: Guía de Ritual Amazónico \| Octavo Fuego | **70** | Sí |
| 4 | `guia-rape-principiantes` | `/blog/guia-rape-principiantes/` | Guía Completa del Rapé para Principiantes \| Octavo Fuego | 55 | **NO** |
| 5 | `ceremonia-rape-amazonia` | `/blog/ceremonia-rape-amazonia/` | Cómo preparar una Ceremonia de Rapé \| Octavo Fuego | 50 | **NO** |
| 6 | `historia-sananga` | `/blog/historia-sananga/` | La Historia milenaria de la Sananga \| Octavo Fuego | 47 | Sí |
| 7 | `beneficios-spiritus` | `/blog/beneficios-spiritus/` | Beneficios Espirituales del Rapé \| Octavo Fuego | 46 | Sí |

### Los dos bugs

**1. Dos entradas no tienen archivo de contenido y devuelven 200:**

```
/blog/guia-rape-principiantes/   → 200, sin archivo .md
/blog/ceremonia-rape-amazonia/   → 200, sin archivo .md
```

El `getStaticPaths` hardcodea siete slugs, pero en `content/blog/` hay cinco archivos. Son dos páginas vacías indexadas.

**2. Los cinco posts con contenido están en `draft: true` y se publican igual.** El flag es decorativo: el blog no lo lee.

### Taxonomía actual

Solo tres categorías para cinco posts:

```
ancestral  ×3
cultura    ×1
salud      ×1
```

Y los tags existentes mezclan idioma, producto y claim: `"rapé"`, `"beneficios espirituales"`, `"limpieza energética"`, `"conexión espiritual"`, `"dosis rapé"`.

---

## A.3 El archivo cultural ya diseñado en el repositorio

**"Sagrada Ciencia"** — libro-arte de edición limitada, nunca producido. Ocho capítulos:

```
1. Historia del Tabaco — origen amazónico, propagación, usos ceremoniales
2. Mitos y Leyendas — historias de los pueblos que guardan el tabaco
3. Botánica Sagrada — mapacho, la ceniza, plantas compañeras
4. Alquimia del Rapé — procesos, proporciones, curado
5. Uso Ceremonial — protocolos, intenciones, espacios
6. El Tabaco y la Comunicación — cómo abre canales de diálogo
7. Fotografía Editorial — proceso y selva
8. Profecía del Octavo Fuego — el mito fundacional de la marca
```

Formato: tapa dura, couché mate, B&W y color tabaco, edición numerada. Precio $85.000 COP, gratis con compras superiores a $200.000. Margen 65%.

**Tres ebooks gratuitos**, también planificados y nunca escritos:

```
"Tu Primer Soplo: Guía de Uso del Rapé"
"Historia del Tabaco: De la Selva al Corazón"
"El Tabaco y la Comunidad: Medicina para Compartir"
```

**"Consejos o Pajé"** — sección de blog que cura videos de YouTube de chamanes, taitas y antropólogos. Diseñada en junio de 2026, nunca ejecutada. Estructura prevista: video embebido, resumen editorial curado, blockquote y CTA al catálogo.

### El mismo contenido en cuatro soportes

| Formato | Cuál es | Estado |
|---|---|---|
| Libro | Sagrada Ciencia, 8 capítulos | Planificado |
| Ebooks | 3 guías PDF | Planificados |
| Video | Consejos o Pajé | Planificado |
| Blog | 7 entradas (2 vacías) | A medias |

El índice ya existe. Falta escribirlo una vez y publicarlo en los formatos que correspondan.

### Aviso legal sobre el archivo

| Capítulo o pieza | Riesgo |
|---|---|
| **5. Uso Ceremonial** — protocolos, intenciones | Instrucciones de consumo = promoción |
| **4. Alquimia** — procesos, proporciones | Puede leerse como guía de consumo |
| **"Tu Primer Soplo"** — técnica de aplicación y contraindicaciones | Lo más expuesto del proyecto editorial |

El archivo cultural es defendible si habla de historia y cultura. Se vuelve promoción cuando enseña a consumir.

---

## A.4 Los cinco artículos que nadie escribió en español para Colombia

| # | Artículo | Por qué |
|---|---|---|
| 1 | Qué es el rapé y para qué sirve | 2.290 búsquedas/mes en Colombia |
| 2 | Dónde comprar rapé en Colombia | Intención comercial sin dueño |
| 3 | Es legal el rapé en Colombia | La pregunta que define la viabilidad |
| 4 | Kuripe y tepi: cómo se aplica | Tráfico de accesorio propio |
| 5 | Cenizas y tabaco: cómo se compone | Autoridad técnica, cola larga |

Ninguno existe en español para Colombia. Queen of the Forest y Sacred Connection los tienen para Estados Unidos.

---

# Anexo: documentos del repositorio

Toda la investigación está desglosada en `06-auditoria/`:

| Documento | Contenido |
|---|---|
| `00-plan.md` | Plan de auditoría por fases |
| `01-tecnico.md` | Informe técnico detallado |
| `02-competencia.md` | Competencia y mercado en Colombia |
| `03-geo-llm.md` | Visibilidad en modelos de lenguaje |
| `05-marca.md` | Persona, propuesta de valor, lean canvas |
| `06-copy-backlog.md` | Plan de contenido por volumen de búsqueda |
| `07-estrategia-gtm.md` | Estrategia de mercado y fases |
| `08-consulta-legal.md` | Correo al abogado |
| `09-competidores-globales.md` | Mapa de precios y competidores |
| `10-shamanic-supply-playbook.md` | Teardown del competidor de referencia |
| `11-keywords-competidores.md` | Patrones de keywords y arquitectura |
| `12-analisis-competitivo.md` | Matriz y posicionamiento |
| `13-playbook-aplicable.md` | Qué copiar y en qué orden |

El ciclo de trabajo técnico quedó registrado en `openspec/changes/seo-url-consistency/`, con propuesta, especificación, diseño, tareas y reporte de verificación.

---

*Documento generado el 11 de diciembre de 2026. Los datos de mercado provienen de OpenSEO y DataForSEO; los de competidores, de los sitios en vivo. Este documento no constituye asesoría legal.*
