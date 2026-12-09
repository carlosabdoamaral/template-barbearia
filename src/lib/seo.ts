import type { Negocio, Textos } from '../content/schema';
import { horariosSchemaOrg } from './horarios';

interface Entrada {
  negocio: Negocio;
  textos: Textos;
  url: string;
  imagem: string;
  idioma: string;
}

/**
 * JSON-LD gerado a partir do conteúdo: HairSalon (barbearia) ou Person (barbeiro).
 * Avaliações NÃO entram no JSON-LD: o Google não aceita avaliações publicadas pelo próprio
 * negócio sobre si mesmo, e as de exemplo nunca podem virar dado estruturado.
 */
export function jsonLd({ negocio, textos, url, imagem, idioma }: Entrada): Record<string, unknown> {
  const sameAs = Object.values(negocio.redes).filter(Boolean);
  const endereco = negocio.endereco && {
    '@type': 'PostalAddress',
    streetAddress: `${negocio.endereco.logradouro}, ${negocio.endereco.numero}${negocio.endereco.complemento ? `, ${negocio.endereco.complemento}` : ''}`,
    addressLocality: negocio.endereco.cidade,
    addressRegion: negocio.endereco.uf,
    postalCode: negocio.endereco.cep,
    addressCountry: negocio.endereco.pais,
  };

  if (negocio.tipo === 'barbearia') {
    return {
      '@context': 'https://schema.org',
      '@type': 'HairSalon',
      '@id': `${url}#negocio`,
      name: negocio.nome,
      description: textos.meta.descricao,
      url,
      image: imagem,
      telephone: negocio.contato.telefone,
      ...(negocio.contato.email && { email: negocio.contato.email }),
      ...(negocio.faixaPreco && { priceRange: negocio.faixaPreco }),
      address: endereco,
      ...(negocio.horarios.length && { openingHoursSpecification: horariosSchemaOrg(negocio) }),
      ...(sameAs.length && { sameAs }),
      inLanguage: idioma,
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${url}#pessoa`,
    name: negocio.nome,
    description: textos.meta.descricao,
    url,
    image: imagem,
    jobTitle: textos.sobre?.cargo,
    telephone: negocio.contato.telefone,
    ...(negocio.contato.email && { email: negocio.contato.email }),
    ...(textos.sobre?.especialidades.length && { knowsAbout: textos.sobre.especialidades }),
    ...(endereco && { workLocation: { '@type': 'Place', address: endereco } }),
    ...(sameAs.length && { sameAs }),
  };
}

/** Serializa JSON-LD com segurança para dentro de <script> (evita fechar a tag). */
export function serializarJsonLd(dados: unknown): string {
  return JSON.stringify(dados).replace(/</g, '\\u003c');
}
