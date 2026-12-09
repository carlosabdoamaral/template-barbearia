// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { siteConfig } from './site.config.ts';

const [padrao] = siteConfig.idiomas;
const LANG = { 'pt-br': 'pt-BR', en: 'en', es: 'es' };

export default defineConfig({
  site: siteConfig.url,
  base: siteConfig.base,
  trailingSlash: 'always',
  // CSS inline no HTML: evita requisição bloqueante de renderização (melhor LCP no celular).
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (pagina) => !pagina.includes('/404'),
      i18n: {
        defaultLocale: padrao,
        locales: Object.fromEntries(siteConfig.idiomas.map((i) => [i, LANG[i]])),
      },
    }),
  ],
});
