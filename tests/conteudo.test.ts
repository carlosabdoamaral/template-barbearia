import { describe, expect, it } from 'vitest';
import { validarConteudo, problemasDePublicacao } from '../src/content/schema';
import { carregarNegocio, carregarTextos, lerYaml, IDIOMAS, PASTAS } from './fixtures';

/** Lista as chaves de um objeto em profundidade (para comparar a estrutura entre idiomas). */
function chaves(obj: unknown, prefixo = ''): string[] {
  if (Array.isArray(obj)) return [`${prefixo}[${obj.length}]`, ...obj.flatMap((v, i) => chaves(v, `${prefixo}[${i}]`))];
  if (obj && typeof obj === 'object')
    return Object.entries(obj).flatMap(([k, v]) => [`${prefixo}.${k}`, ...chaves(v, `${prefixo}.${k}`)]);
  return [];
}

describe.each(Object.keys(PASTAS) as (keyof typeof PASTAS)[])('conteúdo de exemplo: %s', (tipo) => {
  it('negocio.yaml passa no schema e tem o tipo certo', async () => {
    const negocio = await carregarNegocio(tipo);
    expect(negocio.tipo).toBe(tipo);
  });

  it.each(IDIOMAS)('textos em %s passam no schema e cobrem todos os ids', async (idioma) => {
    const negocio = await carregarNegocio(tipo);
    const textos = carregarTextos(tipo, idioma);
    expect(validarConteudo(negocio, textos, idioma)).toEqual([]);
  });

  it('os três idiomas têm exatamente a mesma estrutura de chaves', () => {
    const [base, ...outros] = IDIOMAS.map((i) => chaves(lerYaml(PASTAS[tipo], `${i}.yaml`)).sort());
    for (const o of outros) expect(o).toEqual(base);
  });

  it('a trava de publicação detecta os dados de exemplo', async () => {
    const problemas = problemasDePublicacao(await carregarNegocio(tipo));
    expect(problemas.join(' ')).toMatch(/exemplo/);
    expect(problemas.length).toBeGreaterThanOrEqual(2);
  });
});

describe('validação cruzada', () => {
  it('acusa serviço sem tradução e bloco obrigatório ausente', async () => {
    const negocio = await carregarNegocio('barbearia');
    const textos = carregarTextos('barbearia', 'pt-br');
    const semCorte = { ...textos, servicos: { ...textos.servicos, itens: { ...textos.servicos.itens, corte: undefined as never } } };
    expect(validarConteudo(negocio, semCorte, 'pt-br').join()).toContain('"corte"');
    expect(validarConteudo(negocio, { ...textos, equipe: undefined }, 'pt-br').join()).toContain('equipe');
  });

  it('dados reais passam na trava de publicação', async () => {
    const negocio = await carregarNegocio('barbearia');
    const real = {
      ...negocio,
      contato: { ...negocio.contato, telefone: '(48) 99999-1234', whatsapp: '5548999991234' },
      avaliacoes: negocio.avaliacoes.map((a) => ({ ...a, exemplo: false })),
    };
    expect(problemasDePublicacao(real)).toEqual([]);
  });
});
