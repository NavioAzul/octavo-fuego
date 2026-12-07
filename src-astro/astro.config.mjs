// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import vercel from '@astrojs/vercel';

export default defineConfig({
  adapter: vercel(),
  site: 'https://www.octavofuego.com',
  // One URL form only. The sitemap already emits trailing slashes and the
  // @astrojs/vercel adapter emits a single 308 rule for the whole site
  // (/x -> /x/). Static files with extensions are exempt.
  trailingSlash: 'always',
  integrations: [
    react(),
    icon({
      include: {
        solar: [
          // Footer
          'letter-bold-duotone',
          'chat-round-bold-duotone',
          'map-point-bold-duotone',
          'leaf-bold-duotone',
          // Footer (solid variants - max contrast)
          'letter-bold',
          'chat-round-bold',
          'map-point-bold',
          'leaf-bold',
          // Homepage Confianza
          'shield-bold-duotone',
          'cloud-waterdrop-bold-duotone',
          // Homepage Confianza (solid variants - max contrast)
          'shield-bold',
          'cloud-waterdrop-bold',
          // Homepage Intenciones
          'eye-bold-duotone',
          'lightning-bold-duotone',
          'heart-bold-duotone',
          'moon-bold-duotone',
          // Testimonials
          'star-bold-duotone',
          // Navbar / LanguageSwitcher
          'hamburger-menu-bold-duotone',
          'alt-arrow-down-bold-duotone',
          'global-bold-duotone',
          'bag-2-bold-duotone',
          // PaymentBanner
          'lock-bold',
          // Admin Sidebar
          'chart-square-bold',
          'box-bold',
          'cart-large-2-bold',
          'card-bold',
          'users-group-rounded-bold',
          'clipboard-list-bold',
          'settings-bold',
          'clock-circle-bold',
          'logout-2-bold',
        ],
        ph: [
          'instagram-logo-duotone',
          'facebook-logo-duotone',
          'whatsapp-logo-duotone',
          // Footer (solid variants - max contrast)
          'instagram-logo-fill',
          'facebook-logo-fill',
          'whatsapp-logo-fill',
        ],
      },
    }),
    sitemap({
      // @astrojs/sitemap can only see prerendered files, and for the default
      // locale those are the /es/ ones (root pages are mostly SSR). So scan the
      // /es/ entries and rewrite them to their canonical root URL below: the
      // canonical for the default locale is the root path, not /es/.
      filter: (page) => {
        const url = new URL(page);
        const path = url.pathname;
        if (path === '/') return true;
        if (path === '/carrito' || path === '/carrito/') return true;
        // /es/ collapses to / above; keep only the explicit root entry
        if (path === '/es' || path === '/es/') return false;
        return /^\/(es|en|pt)\//.test(path);
      },
      serialize: (item) => {
        const url = new URL(item.url);
        // /es/blog/ -> /blog/ ; /en/... and /pt/... keep their prefix
        if (url.pathname === '/es/' || url.pathname === '/es') {
          url.pathname = '/';
        } else if (url.pathname.startsWith('/es/')) {
          url.pathname = url.pathname.replace(/^\/es/, '');
        }
        item.url = url.href;
        return item;
      },
      changefreq: 'weekly',
      priority: 0.7,
    })
  ],
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en', 'pt'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  redirects: {
    '/catalogo': '/tienda',
    '/catalogo/rape': '/tienda/rape',
    '/catalogo/tisunu': '/tienda/rape/tsunu',
    '/catalogo/pixuri': '/tienda/rape/pixuri',
    '/catalogo/parika': '/tienda/rape/parika',
    '/catalogo/cumaru-de-cheiro': '/tienda/rape/cumaru-de-cheiro',
    '/catalogo/vena-de-paje': '/tienda/rape/vena-de-paje',
    // i18n: prefixDefaultLocale:false no genera rutas root para [locale] dinámicas,
    // así que src/pages/tienda/rape/[product].astro sirve el locale por defecto
    // (wrapper SSG sobre la página [locale]). Ya no hay redirects a /es/.
    // Redirect slugs viejos → nuevos
    '/tienda/rape/tisunu': '/tienda/rape/tsunu',
    '/es/tienda/rape/tisunu': '/es/tienda/rape/tsunu',
    '/en/tienda/rape/tisunu': '/en/tienda/rape/tsunu',
    '/pt/tienda/rape/tisunu': '/pt/tienda/rape/tsunu',
  },
});
