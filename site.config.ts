/**
 * Configuração do site. É o único arquivo de configuração que você precisa editar
 * (o conteúdo fica em src/content/site/).
 *
 * As variáveis de ambiente SITE_* existem só para o CI gerar as demonstrações
 * (ex.: a versão "barbeiro" em /barbeiro/). Em um site de cliente, edite os valores padrão abaixo.
 */
import type { NomeTema } from './src/design/tokens';

const env = typeof process !== 'undefined' ? process.env : {};

export const siteConfig = {
  /** Domínio do site, sem barra no final. Ex.: https://www.barbeariadocliente.com.br */
  url: env.SITE_URL ?? 'https://carlosabdoamaral.github.io',

  /**
   * Caminho base. No GitHub Pages sem domínio próprio é "/nome-do-repositorio".
   * Com domínio próprio, use "/".
   */
  base: env.SITE_BASE ?? '/template-barbearia',

  /** Tema visual: 'escuro-dourado' | 'claro-editorial' | 'industrial' (veja src/design/tokens.ts). */
  tema: (env.SITE_TEMA ?? 'escuro-dourado') as NomeTema,

  /**
   * Modo demonstração: true adiciona <meta name="robots" content="noindex, nofollow">
   * e um aviso discreto no rodapé. Mude para false só quando o cliente aprovar e o
   * conteúdo for real (o build falha se ainda houver avaliação marcada como exemplo).
   */
  noindex: env.SITE_NOINDEX ? env.SITE_NOINDEX !== 'false' : true,

  /** Idiomas publicados. O primeiro é o padrão e fica na raiz do site (/). */
  idiomas: ['pt-br', 'en', 'es'] as const satisfies readonly ('pt-br' | 'en' | 'es')[],

  /** Pasta do conteúdo, relativa à raiz do projeto. */
  conteudo: env.SITE_CONTENT ?? 'src/content/site',
};

export type Idioma = (typeof siteConfig.idiomas)[number];
export const idiomaPadrao: Idioma = siteConfig.idiomas[0];
