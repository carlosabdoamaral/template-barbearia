/**
 * Carrega os conteúdos de exemplo (barbearia e barbeiro) direto dos YAML, validando
 * com os mesmos schemas do site. Imagens viram ImageMetadata reais lidas do disco.
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { parse } from 'yaml';
import sharp from 'sharp';
import { z } from 'astro/zod';
import { negocioSchema, textosSchema, type Negocio, type Textos } from '../src/content/schema';
import type { Idioma } from '../site.config';

export const PASTAS = {
  barbearia: 'src/content/site',
  barbeiro: 'src/content/exemplo-barbeiro',
} as const;
export const IDIOMAS: Idioma[] = ['pt-br', 'en', 'es'];

/** Resolve todos os caminhos de imagem para metadados antes de validar (o schema recebe objetos prontos). */
async function resolverImagens(valor: unknown, pasta: string): Promise<unknown> {
  if (typeof valor === 'string' && /\.(jpe?g|png|webp|avif|svg)$/i.test(valor) && valor.startsWith('.')) {
    const arquivo = resolve(pasta, valor);
    const meta = await sharp(arquivo).metadata();
    return { src: `/@fs/${arquivo.replace(/\\/g, '/')}`, width: meta.width, height: meta.height, format: meta.format === 'jpeg' ? 'jpg' : meta.format };
  }
  if (Array.isArray(valor)) return Promise.all(valor.map((v) => resolverImagens(v, pasta)));
  if (valor && typeof valor === 'object') {
    const saida: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(valor)) saida[k] = await resolverImagens(v, pasta);
    return saida;
  }
  return valor;
}

export const imagem = () =>
  z.object({ src: z.string(), width: z.number(), height: z.number(), format: z.enum(['png', 'jpg', 'jpeg', 'tiff', 'webp', 'gif', 'svg', 'avif', 'apng']) });

export function lerYaml(pasta: string, arquivo: string): unknown {
  return parse(readFileSync(resolve(pasta, arquivo), 'utf-8'));
}

export async function carregarNegocio(tipo: keyof typeof PASTAS): Promise<Negocio> {
  const pasta = PASTAS[tipo];
  const bruto = await resolverImagens(lerYaml(pasta, 'negocio.yaml'), resolve(pasta));
  return negocioSchema(imagem as never).parse(bruto) as Negocio;
}

export function carregarTextos(tipo: keyof typeof PASTAS, idioma: Idioma): Textos {
  return textosSchema(imagem as never).parse(lerYaml(PASTAS[tipo], `${idioma}.yaml`)) as Textos;
}

export { dirname };
