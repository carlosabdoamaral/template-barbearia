import type { Idioma } from '../../site.config';
import type { Negocio, Textos } from '../content/schema';
import { linkAgendamento, linkWhatsapp } from './agendamento';
import { LOCALES } from './i18n';

/** Tudo o que as seções precisam para renderizar. Montado uma vez por página e passado por props. */
export interface Contexto {
  negocio: Negocio;
  textos: Textos;
  idioma: Idioma;
  idiomas: readonly Idioma[];
  intl: string;
  linkAgendar: string;
  linkWhatsapp: string;
}

export function montarContexto(negocio: Negocio, textos: Textos, idioma: Idioma, idiomas: readonly Idioma[]): Contexto {
  return {
    negocio,
    textos,
    idioma,
    idiomas,
    intl: LOCALES[idioma].intl,
    linkAgendar: linkAgendamento(negocio, textos),
    linkWhatsapp: linkWhatsapp(negocio.contato.whatsapp, textos.whatsapp.mensagem),
  };
}

/** Formata preço em reais no formato do idioma. */
export function formatarPreco(valor: number, intl: string): string {
  return new Intl.NumberFormat(intl, { style: 'currency', currency: 'BRL', maximumFractionDigits: valor % 1 ? 2 : 0 }).format(valor);
}
