import { beforeAll, describe, expect, it } from 'vitest';
import { DOMParser } from 'linkedom';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import Landing from '../src/components/Landing.astro';
import { montarContexto } from '../src/lib/contexto';
import { linkWhatsapp } from '../src/lib/agendamento';
import type { Negocio } from '../src/content/schema';
import { carregarNegocio, carregarTextos, IDIOMAS, PASTAS } from './fixtures';

let container: AstroContainer;
beforeAll(async () => {
  container = await AstroContainer.create();
});

async function render(negocio: Negocio, tipo: keyof typeof PASTAS, idioma: (typeof IDIOMAS)[number]) {
  const textos = carregarTextos(tipo, idioma);
  const ctx = montarContexto(negocio, textos, idioma, IDIOMAS);
  const html = await container.renderToString(Landing, { props: { ctx } });
  return { html, textos, ctx, doc: new DOMParser().parseFromString(html, 'text/html') as unknown as Document };
}

/** Todos os href de elementos com data-cta começando pelo prefixo. */
function hrefs(doc: Document, prefixo: string) {
  return [...doc.querySelectorAll<HTMLAnchorElement>(`a[data-cta^="${prefixo}"]`)].map((a) => a.getAttribute('href'));
}

const SECOES_COMUNS = ['hero-titulo', 'servicos', 'visagismo', 'trabalhos', 'pessoas', 'avaliacoes', 'contato', 'faq', 'cta-titulo'];

describe.each(Object.keys(PASTAS) as (keyof typeof PASTAS)[])('página do tipo %s', (tipo) => {
  it.each(IDIOMAS)('renderiza todas as seções em %s', async (idioma) => {
    const negocio = await carregarNegocio(tipo);
    const { doc, textos } = await render(negocio, tipo, idioma);

    for (const id of SECOES_COMUNS) expect(doc.getElementById(id), `#${id}`).not.toBeNull();
    expect(doc.querySelectorAll('h1')).toHaveLength(1);
    expect(doc.querySelector('h1')?.textContent).toBe(textos.hero.titulo);
    expect(doc.documentElement.getAttribute('lang')).toBe({ 'pt-br': 'pt-BR', en: 'en', es: 'es' }[idioma]);

    // Equipe na barbearia, Sobre no barbeiro.
    expect(doc.querySelector('.equipe') !== null).toBe(tipo === 'barbearia');
    expect(doc.querySelector('.sobre') !== null).toBe(tipo === 'barbeiro');

    // Serviços, FAQ e galeria vêm do conteúdo.
    expect(doc.querySelectorAll('.servico')).toHaveLength(negocio.servicos.length);
    expect(doc.querySelectorAll('#faq details')).toHaveLength(textos.faq.itens.length);
    expect(doc.querySelectorAll('.grade__item')).toHaveLength(negocio.galeria.length);
    expect(doc.querySelectorAll('.par')).toHaveLength(negocio.antesDepois.length);

    // Avaliações de exemplo aparecem marcadas.
    expect(doc.querySelectorAll('.selo-exemplo')).toHaveLength(negocio.avaliacoes.filter((a) => a.exemplo).length);
    expect(doc.querySelector('.aviso-exemplo')?.textContent).toBe(textos.avaliacoes.avisoExemplo);

    // Mapa só carrega por clique: nenhum iframe no HTML inicial.
    expect(doc.querySelector('iframe')).toBeNull();
    expect(doc.querySelector('[data-carregar-mapa]')).not.toBeNull();

    // Imagens fora da primeira dobra com carregamento lazy.
    const lazy = [...doc.querySelectorAll('main img')].filter((i) => i.getAttribute('loading') === 'lazy');
    expect(lazy.length).toBeGreaterThan(0);
  });

  it('CTAs de agendamento e WhatsApp apontam para o link certo', async () => {
    const negocio = await carregarNegocio(tipo);
    const { doc, textos } = await render(negocio, tipo, 'pt-br');
    const esperadoWa = linkWhatsapp(negocio.contato.whatsapp, textos.whatsapp.mensagem);

    const agendar = hrefs(doc, 'agendar');
    expect(agendar.length).toBeGreaterThanOrEqual(4); // cabeçalho, menu, hero, CTA final
    expect(new Set(agendar)).toEqual(new Set([esperadoWa]));
    expect(new Set(hrefs(doc, 'whatsapp'))).toEqual(new Set([esperadoWa]));
    expect(doc.querySelector('.whatsapp-flutuante')?.getAttribute('aria-label')).toBe(textos.whatsapp.rotuloFlutuante);
  });

  it('com plataforma de agendamento, só os CTAs de agendar mudam', async () => {
    const negocio = await carregarNegocio(tipo);
    const url = 'https://agenda.exemplo.test/barbearia-exemplo';
    const { doc, textos } = await render({ ...negocio, agendamento: { plataforma: 'appbarber', url } }, tipo, 'pt-br');
    expect(new Set(hrefs(doc, 'agendar'))).toEqual(new Set([url]));
    expect(new Set(hrefs(doc, 'whatsapp'))).toEqual(new Set([linkWhatsapp(negocio.contato.whatsapp, textos.whatsapp.mensagem)]));
  });

  it('head tem noindex (demo), hreflang, Open Graph e JSON-LD do tipo certo', async () => {
    const negocio = await carregarNegocio(tipo);
    const { doc, textos } = await render(negocio, tipo, 'en');
    expect(doc.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex, nofollow');
    const alternates = [...doc.querySelectorAll('link[rel="alternate"]')].map((l) => l.getAttribute('hreflang'));
    expect(alternates).toEqual(['pt-BR', 'en', 'es', 'x-default']);
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toMatch(/\/en\/$/);
    expect(doc.querySelector('meta[property="og:locale"]')?.getAttribute('content')).toBe('en_US');
    expect(doc.querySelector('meta[property="og:image"]')?.getAttribute('content')).toMatch(/^https:\/\//);
    expect(doc.title).toBe(textos.meta.titulo);

    const ld = JSON.parse(doc.querySelector('script[type="application/ld+json"]')!.textContent!);
    expect(ld['@type']).toBe(tipo === 'barbearia' ? 'HairSalon' : 'Person');
    expect(ld.name).toBe(negocio.nome);
    expect(JSON.stringify(ld)).not.toMatch(/review|rating/i);
  });

  it('sem avaliações, a seção e o link do menu somem', async () => {
    const negocio = await carregarNegocio(tipo);
    const { doc } = await render({ ...negocio, avaliacoes: [] }, tipo, 'pt-br');
    expect(doc.getElementById('avaliacoes')).toBeNull();
    expect(doc.querySelector('a[href="#avaliacoes"]')).toBeNull();
  });
});
