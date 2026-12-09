import { getEntry } from 'astro:content';
import { siteConfig, type Idioma } from '../../site.config';
import { validarConteudo, problemasDePublicacao, type Negocio, type Textos } from '../content/schema';

/** Carrega e valida o conteúdo de um idioma. Falha o build com mensagem clara se algo estiver errado. */
export async function carregarConteudo(idioma: Idioma): Promise<{ negocio: Negocio; textos: Textos }> {
  const negocioEntry = await getEntry('negocio', 'negocio');
  if (!negocioEntry) throw new Error(`Não encontrei negocio.yaml em ${siteConfig.conteudo}`);
  const textosEntry = await getEntry('textos', idioma);
  if (!textosEntry) throw new Error(`Não encontrei ${idioma}.yaml em ${siteConfig.conteudo}`);

  const negocio = negocioEntry.data as Negocio;
  const textos = textosEntry.data as Textos;

  const erros = validarConteudo(negocio, textos, idioma);
  if (erros.length) throw new Error(`Conteúdo inválido:\n- ${erros.join('\n- ')}`);

  if (!siteConfig.noindex && process.env.SITE_PERMITIR_EXEMPLO !== '1') {
    const problemas = problemasDePublicacao(negocio);
    if (problemas.length) {
      throw new Error(
        `noindex está desligado (produção), mas o conteúdo ainda tem dados de exemplo:\n- ${problemas.join('\n- ')}\n` +
          'Troque por dados reais ou volte noindex para true em site.config.ts.',
      );
    }
  }
  return { negocio, textos };
}

