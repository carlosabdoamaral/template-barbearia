import { siteConfig, idiomaPadrao, type Idioma } from '../../site.config';

/** Metadados técnicos de cada idioma suportado (não são textos visíveis). */
export const LOCALES = {
  'pt-br': { lang: 'pt-BR', og: 'pt_BR', intl: 'pt-BR' },
  en: { lang: 'en', og: 'en_US', intl: 'en-US' },
  es: { lang: 'es', og: 'es_ES', intl: 'es-ES' },
} as const satisfies Record<Idioma, { lang: string; og: string; intl: string }>;

/** Junta o caminho base do site com um caminho interno. Ex.: comBase('en/') -> /template-barbearia/en/ */
export function comBase(caminho = ''): string {
  const base = siteConfig.base.replace(/\/+$/, '');
  const resto = caminho.replace(/^\/+/, '');
  return `${base}/${resto}`;
}

/** Caminho da página inicial de um idioma (o padrão fica na raiz). */
export function caminhoIdioma(idioma: Idioma): string {
  return comBase(idioma === idiomaPadrao ? '' : `${idioma}/`);
}

/** URL absoluta (canonical, hreflang, og:url, JSON-LD). */
export function urlAbsoluta(caminho: string): string {
  return new URL(caminho, siteConfig.url.replace(/\/+$/, '') + '/').href;
}

/** Substitui {n} em rótulos como "{n} min". */
export function formatar(modelo: string, n: number | string): string {
  return modelo.replace('{n}', String(n));
}
