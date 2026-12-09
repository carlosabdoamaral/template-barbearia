import type { APIRoute } from 'astro';
import { siteConfig } from '../../site.config';
import { comBase, urlAbsoluta } from '../lib/i18n';

/**
 * Em modo demonstração (noindex: true) o robots.txt NÃO bloqueia o site: se bloqueasse,
 * os buscadores nem leriam a meta noindex. Quem impede a indexação é a meta robots.
 * Obs.: robots.txt só vale na raiz do domínio (com domínio próprio, base "/").
 */
export const GET: APIRoute = () => {
  const linhas = ['User-agent: *', 'Allow: /'];
  if (!siteConfig.noindex) linhas.push('', `Sitemap: ${urlAbsoluta(comBase('sitemap-index.xml'))}`);
  return new Response(linhas.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
