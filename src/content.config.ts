import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { siteConfig } from '../site.config';
import { negocioSchema, textosSchema } from './content/schema';

// O conteúdo vem da pasta definida em site.config.ts (padrão: src/content/site).
const base = siteConfig.conteudo;

export const collections = {
  negocio: defineCollection({
    loader: glob({ pattern: 'negocio.yaml', base }),
    schema: ({ image }) => negocioSchema(image),
  }),
  textos: defineCollection({
    loader: glob({ pattern: '{pt-br,en,es}.yaml', base }),
    schema: ({ image }) => textosSchema(image),
  }),
};
