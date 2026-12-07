# Spec: SEO URL Consistency

## Purpose

Una sola forma canónica de URL por página, declarada igual en canonical, hreflang, sitemap y links internos.

---

## REQ-1: hreflang coherente con canonical en producto

Las páginas de producto DEBEN declarar canonical, hreflang de los tres locales y `x-default` apuntando a la misma familia de URLs, todas respondiendo 200.

**Scenarios:**

- **GIVEN** un visitante en `/es/tienda/rape/tsunu/` **WHEN** la página renderiza **THEN** el canonical SHALL ser una URL que responda 200 **AND** SHALL aparecer como el `hreflang` del locale correspondiente.
- **GIVEN** cualquier página de producto **WHEN** se leen sus `link rel="alternate"` **THEN** los cuatro (`es`, `en`, `pt`, `x-default`) SHALL responder 200.
- **GIVEN** una página de producto **WHEN** se validan sus hreflang **THEN** cada entrada SHALL ser recíproca con la de los otros locales.
- **GIVEN** un producto en ES **WHEN** se inspecciona el `x-default` **THEN** SHALL apuntar a la versión ES.

## REQ-2: Ruta root de producto

La ruta `/tienda/rape/<slug>` DEBE servir el producto en el locale por defecto sin depender de un 301 a `/es/`.

**Scenarios:**

- **GIVEN** un visitante en `/tienda/rape/tsunu` **WHEN** la página carga **THEN** la respuesta SHALL ser 200 **AND** SHALL mostrar el producto en español.
- **GIVEN** `/tienda/rape/tsunu` **WHEN** se lee su canonical **THEN** SHALL apuntar a una URL viva.
- **GIVEN** un slug inexistente **WHEN** se solicita **THEN** la respuesta SHALL ser 404, no 500.

## REQ-3: Una sola forma de URL

Las rutas HTML DEBEN existir en una única forma, con barra final. La forma sin barra DEBE redirigir de manera permanente.

**Scenarios:**

- **GIVEN** `/blog` **WHEN** se solicita **THEN** SHALL responder 308 hacia `/blog/`.
- **GIVEN** `/blog/` **WHEN** se solicita **THEN** SHALL responder 200.
- **GIVEN** cualquier ruta dinámica (`/tienda/rape/<slug>`, `/blog/<slug>`, `/admin/<x>`) **WHEN** se solicita sin barra **THEN** SHALL redirigir y la forma con barra SHALL responder 200 o 302, nunca 404.
- **GIVEN** un archivo estático (`/robots.txt`, `/sitemap-index.xml`, `/_astro/*.js`, `/favicon.ico`) **WHEN** se solicita **THEN** NO SHALL redirigir.
- **GIVEN** cualquier página **WHEN** se compara el `<loc>` del sitemap con su canonical **THEN** SHALL coincidir en forma.

## REQ-4: Jerarquía de headings

Las páginas con saltos de nivel (`h2` → `h4`) DEBEN usar una jerarquía continua.

**Scenarios:**

- **GIVEN** una página del sitio **WHEN** se recorren sus headings en orden **THEN** no SHALL haber saltos de más de un nivel.
- **GIVEN** cualquier página **WHEN** se cuentan los `h1` **THEN** SHALL haber exactamente uno.

---

## Out of scope

- Traducción de títulos y meta descriptions (Fases 5-6 de la auditoría)
- Longitud de títulos y descripciones
- Cobertura del sitemap por locale
