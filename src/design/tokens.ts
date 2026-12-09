/**
 * Tokens de design: o ÚNICO lugar com cores, tipografia, raio e espaço.
 * O tema ativo é escolhido em site.config.ts (campo `tema`) e vira variáveis CSS
 * (--cor-fundo, --fonte-display, ...) no <head> de cada página.
 *
 * O contraste de cada tema é verificado pelos testes (tests/contraste.test.ts):
 *  - texto, textoSuave e acento sobre fundo e superfície: mínimo 4,5:1 (WCAG 2.2 AA, texto normal)
 *  - acentoTexto sobre acento (rótulo de botão): mínimo 4,5:1
 *  - foco sobre fundo e superfície: mínimo 3:1 (indicador de foco, componente de interface)
 * Ao criar ou ajustar um tema, rode `npm test`.
 */

export interface Tema {
  nome: string;
  esquema: 'dark' | 'light';
  cores: {
    fundo: string;
    superficie: string;
    texto: string;
    textoSuave: string;
    acento: string;
    acentoTexto: string;
    linha: string;
    foco: string;
  };
  fontes: {
    display: string;
    corpo: string;
    /** Peso do título display (fontes variáveis aceitam qualquer valor). */
    pesoDisplay: number;
    /** Largura do display (font-stretch). 100% = normal; Archivo vai de 62% a 125%. */
    larguraDisplay: string;
    /** Caixa dos títulos: 'none' ou 'uppercase'. */
    caixaDisplay: 'none' | 'uppercase';
    /** Espaçamento entre letras dos títulos. */
    trackingDisplay: string;
  };
  raio: string;
}

export const temas = {
  /** Escuro com dourado envelhecido: barbearia clássica, couro e latão. */
  'escuro-dourado': {
    nome: 'Escuro com dourado',
    esquema: 'dark',
    cores: {
      fundo: '#0f0e0c',
      superficie: '#181613',
      texto: '#ede7db',
      textoSuave: '#aaa295',
      acento: '#c9a45c',
      acentoTexto: '#14120e',
      linha: '#2e2a24',
      foco: '#f0cf86',
    },
    fontes: {
      display: "'Bodoni Moda Variable', 'Bodoni 72', Didot, 'Times New Roman', serif",
      corpo: "'Hanken Grotesk Variable', 'Segoe UI', system-ui, sans-serif",
      pesoDisplay: 500,
      larguraDisplay: '100%',
      caixaDisplay: 'none',
      trackingDisplay: '-0.01em',
    },
    raio: '2px',
  },

  /** Claro editorial: papel, tinta e vinho. Visagismo autoral, estúdio, revista. */
  'claro-editorial': {
    nome: 'Claro editorial',
    esquema: 'light',
    cores: {
      fundo: '#f3efe7',
      superficie: '#e9e3d7',
      texto: '#1c1a17',
      textoSuave: '#58534a',
      acento: '#7b2d1e',
      acentoTexto: '#f8f4ec',
      linha: '#cdc4b3',
      foco: '#7b2d1e',
    },
    fontes: {
      display: "'Newsreader Variable', Georgia, 'Times New Roman', serif",
      corpo: "'Hanken Grotesk Variable', 'Segoe UI', system-ui, sans-serif",
      pesoDisplay: 420,
      larguraDisplay: '100%',
      caixaDisplay: 'none',
      trackingDisplay: '-0.02em',
    },
    raio: '0px',
  },

  /** Industrial: concreto, aço e sinalização. Barbearia urbana, de bairro, sem frescura. */
  industrial: {
    nome: 'Industrial',
    esquema: 'dark',
    cores: {
      fundo: '#1a1b1d',
      superficie: '#232528',
      texto: '#ecece8',
      textoSuave: '#a7a9ac',
      acento: '#e0782f',
      acentoTexto: '#141414',
      linha: '#36393d',
      foco: '#ffb27a',
    },
    fontes: {
      display: "'Archivo Variable', 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif",
      corpo: "'Archivo Variable', 'Segoe UI', system-ui, sans-serif",
      pesoDisplay: 760,
      larguraDisplay: '72%',
      caixaDisplay: 'uppercase',
      trackingDisplay: '0.005em',
    },
    raio: '0px',
  },
} satisfies Record<string, Tema>;

export type NomeTema = keyof typeof temas;

/** Escala de espaço e tipografia, comum a todos os temas. */
export const escala = {
  espaco: {
    '1': '0.25rem',
    '2': '0.5rem',
    '3': '0.75rem',
    '4': '1rem',
    '5': '1.5rem',
    '6': '2rem',
    '7': '3rem',
    '8': '4.5rem',
    '9': '7rem',
  },
  texto: {
    pequeno: '0.8125rem',
    base: '1.0625rem',
    medio: 'clamp(1.125rem, 1rem + 0.5vw, 1.3125rem)',
    titulo: 'clamp(2.1rem, 1.4rem + 3.4vw, 4rem)',
    display: 'clamp(2.75rem, 1.5rem + 5vw, 5.75rem)',
  },
  larguraMaxima: '78rem',
  margemLateral: 'clamp(1.25rem, 4vw, 3.5rem)',
};

function kebab(s: string) {
  return s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
}

/** Converte o tema escolhido em declarações de variáveis CSS para :root. */
export function variaveisCss(nome: NomeTema): string {
  const tema: Tema = temas[nome];
  if (!tema) throw new Error(`Tema "${nome}" não existe. Opções: ${Object.keys(temas).join(', ')}`);
  const linhas: string[] = [`color-scheme: ${tema.esquema};`];
  for (const [k, v] of Object.entries(tema.cores)) linhas.push(`--cor-${kebab(k)}: ${v};`);
  linhas.push(`--fonte-display: ${tema.fontes.display};`);
  linhas.push(`--fonte-corpo: ${tema.fontes.corpo};`);
  linhas.push(`--peso-display: ${tema.fontes.pesoDisplay};`);
  linhas.push(`--largura-display: ${tema.fontes.larguraDisplay};`);
  linhas.push(`--caixa-display: ${tema.fontes.caixaDisplay};`);
  linhas.push(`--tracking-display: ${tema.fontes.trackingDisplay};`);
  linhas.push(`--raio: ${tema.raio};`);
  for (const [k, v] of Object.entries(escala.espaco)) linhas.push(`--espaco-${k}: ${v};`);
  for (const [k, v] of Object.entries(escala.texto)) linhas.push(`--texto-${k}: ${v};`);
  linhas.push(`--largura-maxima: ${escala.larguraMaxima};`);
  linhas.push(`--margem-lateral: ${escala.margemLateral};`);
  return `:root{${linhas.join('')}}`;
}
