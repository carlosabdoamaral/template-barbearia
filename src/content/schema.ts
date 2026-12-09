/**
 * Schemas do conteúdo (Zod). Dois tipos de arquivo:
 *  - negocio.yaml: fatos que não mudam com o idioma (tipo, contato, endereço, horários,
 *    preços, fotos, avaliações literais).
 *  - <idioma>.yaml: todo texto visível, por idioma, referenciando os ids do negocio.yaml.
 * A função `validarConteudo` confere as ligações entre os dois (ids sem tradução, seções
 * obrigatórias por tipo) e roda no build e nos testes.
 */
import { z } from 'astro/zod';
import type { SchemaContext } from 'astro/content/config';

type ImageFn = SchemaContext['image'];

const id = z.string().regex(/^[a-z0-9-]+$/, 'use só letras minúsculas, números e hífen');
const hora = z.string().regex(/^\d{2}:\d{2}$/, 'use o formato HH:MM');
export const DIAS = ['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'] as const;
export const PLATAFORMAS = ['whatsapp', 'appbarber', 'farol', 'booksy', 'trinks', 'outro'] as const;

export function negocioSchema(image: ImageFn) {
  const endereco = z.object({
    logradouro: z.string(),
    numero: z.string(),
    complemento: z.string().optional(),
    bairro: z.string(),
    cidade: z.string(),
    uf: z.string().length(2),
    cep: z.string(),
    pais: z.string().length(2).default('BR'),
  });

  const base = {
    nome: z.string().min(1),
    /** Logo opcional. Sem logo, o nome aparece escrito na fonte display. */
    logo: image().optional(),
    contato: z.object({
      telefone: z.string(),
      /** Número com DDI e DDD, só dígitos. Ex.: 5548999999999 */
      whatsapp: z.string().regex(/^\d{12,13}$/, 'só dígitos, com 55 e DDD'),
      email: z.email().optional(),
    }),
    redes: z
      .object({
        instagram: z.url().optional(),
        tiktok: z.url().optional(),
        youtube: z.url().optional(),
      })
      .default({}),
    agendamento: z
      .object({
        plataforma: z.enum(PLATAFORMAS),
        /** Link da plataforma (obrigatório se não for WhatsApp). */
        url: z.url().optional(),
      })
      .refine((a) => a.plataforma === 'whatsapp' || !!a.url, {
        message: 'informe agendamento.url para plataformas que não são WhatsApp',
      }),
    horarios: z
      .array(z.object({ dias: z.array(z.enum(DIAS)).min(1), abre: hora, fecha: hora }))
      .default([]),
    /** Faixa de preço para o Google, ex.: "$$". */
    faixaPreco: z.string().optional(),
    imagens: z.object({
      hero: image(),
      og: image(),
    }),
    servicos: z
      .array(
        z.object({
          id,
          categoria: id,
          /** Em reais. Use 0 para "sob consulta". */
          preco: z.number().nonnegative(),
          /** Preço "a partir de". */
          aPartirDe: z.boolean().default(false),
          /** Duração em minutos. */
          duracao: z.number().int().positive().optional(),
        }),
      )
      .min(1),
    galeria: z.array(z.object({ id, imagem: image() })).default([]),
    antesDepois: z.array(z.object({ id, antes: image(), depois: image() })).default([]),
    avaliacoes: z
      .array(
        z.object({
          autor: z.string(),
          plataforma: z.string(),
          /** Texto LITERAL copiado da plataforma. Nunca invente nem edite. */
          texto: z.string(),
          idioma: z.string().default('pt-BR'),
          nota: z.number().min(1).max(5).optional(),
          data: z.string().optional(),
          url: z.url().optional(),
          /** true = placeholder do template. O build de produção falha se sobrar algum. */
          exemplo: z.boolean().default(false),
        }),
      )
      .default([]),
  };

  const barbearia = z.object({
    ...base,
    tipo: z.literal('barbearia'),
    endereco,
    equipe: z.array(z.object({ id, nome: z.string(), foto: image(), instagram: z.url().optional() })).min(1),
  });

  const barbeiro = z.object({
    ...base,
    tipo: z.literal('barbeiro'),
    /** Opcional: estúdio ou barbearia onde atende. Sem endereço, a seção mostra só contato e horários. */
    endereco: endereco.optional(),
    retrato: image(),
  });

  return z.discriminatedUnion('tipo', [barbearia, barbeiro]);
}

const paragrafos = z.array(z.string()).min(1);

export function textosSchema(image: ImageFn) {
  void image;
  return z.object({
    meta: z.object({ titulo: z.string().max(70), descricao: z.string().max(170) }),
    navegacao: z.object({
      servicos: z.string(),
      visagismo: z.string(),
      trabalhos: z.string(),
      pessoas: z.string(),
      avaliacoes: z.string(),
      contato: z.string(),
      abrirMenu: z.string(),
      fecharMenu: z.string(),
      rotulo: z.string(),
    }),
    hero: z.object({
      sobretitulo: z.string(),
      titulo: z.string(),
      subtitulo: z.string(),
      cta: z.string(),
      ctaSecundario: z.string(),
      altImagem: z.string(),
      fatos: z.object({ onde: z.string(), quando: z.string(), como: z.string() }),
    }),
    servicos: z.object({
      sobretitulo: z.string(),
      titulo: z.string(),
      intro: z.string().optional(),
      categorias: z.record(z.string(), z.string()),
      itens: z.record(z.string(), z.object({ nome: z.string(), descricao: z.string().optional() })),
      sobConsulta: z.string(),
      aPartirDe: z.string(),
      nota: z.string().optional(),
    }),
    visagismo: z.object({
      sobretitulo: z.string(),
      titulo: z.string(),
      paragrafos,
      aviso: z.string(),
    }),
    galeria: z.object({
      sobretitulo: z.string(),
      titulo: z.string(),
      intro: z.string().optional(),
      tituloAntesDepois: z.string(),
      rotuloAntes: z.string(),
      rotuloDepois: z.string(),
      itens: z.record(z.string(), z.string()),
      pares: z.record(z.string(), z.object({ legenda: z.string(), altAntes: z.string(), altDepois: z.string() })),
    }),
    equipe: z
      .object({
        sobretitulo: z.string(),
        titulo: z.string(),
        intro: z.string().optional(),
        membros: z.record(z.string(), z.object({ cargo: z.string(), bio: z.string().optional(), altFoto: z.string() })),
      })
      .optional(),
    sobre: z
      .object({
        sobretitulo: z.string(),
        titulo: z.string(),
        cargo: z.string(),
        paragrafos,
        destaques: z.array(z.string()).default([]),
        especialidades: z.array(z.string()).default([]),
        altRetrato: z.string(),
      })
      .optional(),
    avaliacoes: z.object({
      sobretitulo: z.string(),
      titulo: z.string(),
      intro: z.string().optional(),
      rotuloExemplo: z.string(),
      avisoExemplo: z.string(),
      notaRotulo: z.string(),
      verNaPlataforma: z.string(),
    }),
    localizacao: z.object({
      sobretitulo: z.string(),
      titulo: z.string(),
      enderecoRotulo: z.string(),
      horariosRotulo: z.string(),
      contatoRotulo: z.string(),
      fechado: z.string(),
      semEndereco: z.string(),
      carregarMapa: z.string(),
      avisoMapa: z.string(),
      abrirMapa: z.string(),
      tituloMapa: z.string(),
    }),
    faq: z.object({
      sobretitulo: z.string(),
      titulo: z.string(),
      itens: z.array(z.object({ pergunta: z.string(), resposta: z.string() })).min(1),
    }),
    ctaFinal: z.object({ titulo: z.string(), texto: z.string(), cta: z.string() }),
    whatsapp: z.object({ mensagem: z.string(), rotulo: z.string(), rotuloFlutuante: z.string() }),
    ui: z.object({
      pularConteudo: z.string(),
      inicio: z.string(),
      idioma: z.string(),
      nomesIdiomas: z.record(z.string(), z.string()),
      minutos: z.string().includes('{n}'),
      ate: z.string(),
      dias: z.object(Object.fromEntries(DIAS.map((d) => [d, z.string()])) as Record<(typeof DIAS)[number], z.ZodString>),
      abreNovaAba: z.string(),
      instagram: z.string(),
      telefone: z.string(),
      email: z.string(),
      direitos: z.string(),
      avisoDemo: z.string(),
      plataformas: z.object(
        Object.fromEntries(PLATAFORMAS.map((p) => [p, z.string()])) as Record<(typeof PLATAFORMAS)[number], z.ZodString>,
      ),
      pagina404: z.object({ titulo: z.string(), texto: z.string(), voltar: z.string() }),
    }),
  });
}

export type Negocio = z.infer<ReturnType<typeof negocioSchema>>;
export type Textos = z.infer<ReturnType<typeof textosSchema>>;

/** Confere ligações entre negocio.yaml e o arquivo de textos de um idioma. Retorna a lista de problemas. */
export function validarConteudo(negocio: Negocio, textos: Textos, idioma: string): string[] {
  const erros: string[] = [];
  const falta = (onde: string, chave: string) => erros.push(`[${idioma}] falta texto para "${chave}" em ${onde}`);

  for (const s of negocio.servicos) {
    if (!textos.servicos.itens[s.id]) falta('servicos.itens', s.id);
    if (!textos.servicos.categorias[s.categoria]) falta('servicos.categorias', s.categoria);
  }
  for (const g of negocio.galeria) if (!textos.galeria.itens[g.id]) falta('galeria.itens', g.id);
  for (const p of negocio.antesDepois) if (!textos.galeria.pares[p.id]) falta('galeria.pares', p.id);

  if (negocio.tipo === 'barbearia') {
    if (!textos.equipe) erros.push(`[${idioma}] tipo "barbearia" exige o bloco "equipe"`);
    else for (const m of negocio.equipe) if (!textos.equipe.membros[m.id]) falta('equipe.membros', m.id);
  } else if (!textos.sobre) {
    erros.push(`[${idioma}] tipo "barbeiro" exige o bloco "sobre"`);
  }
  return erros;
}

/**
 * Trava de publicação: com noindex desligado (site de produção), não deixa sair
 * avaliação de exemplo nem telefone/WhatsApp de mentira.
 */
export function problemasDePublicacao(negocio: Negocio): string[] {
  const problemas: string[] = [];
  const exemplos = negocio.avaliacoes.filter((a) => a.exemplo).length;
  if (exemplos) problemas.push(`${exemplos} avaliação(ões) ainda marcada(s) como exemplo`);
  if (/^0+$/.test(negocio.contato.telefone.replace(/\D/g, ''))) problemas.push('telefone de exemplo (00 00000-0000)');
  if (/^550+$/.test(negocio.contato.whatsapp)) problemas.push('WhatsApp de exemplo');
  return problemas;
}
