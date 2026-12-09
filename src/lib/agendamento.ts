import type { Negocio, Textos } from '../content/schema';

/** Link de conversa no WhatsApp com mensagem pré-preenchida. */
export function linkWhatsapp(numero: string, mensagem?: string): string {
  const digitos = numero.replace(/\D/g, '');
  return mensagem ? `https://wa.me/${digitos}?text=${encodeURIComponent(mensagem)}` : `https://wa.me/${digitos}`;
}

/** Link do botão "Agendar horário": WhatsApp com mensagem ou a URL da plataforma de agendamento. */
export function linkAgendamento(negocio: Negocio, textos: Textos): string {
  const { plataforma, url } = negocio.agendamento;
  if (plataforma === 'whatsapp') return linkWhatsapp(negocio.contato.whatsapp, textos.whatsapp.mensagem);
  return url!;
}

/** Link para o mapa a partir do endereço. */
export function linkMapa(endereco: NonNullable<Negocio['endereco']>): { abrir: string; embed: string } {
  const q = encodeURIComponent(enderecoEmLinha(endereco));
  return {
    abrir: `https://www.google.com/maps/search/?api=1&query=${q}`,
    embed: `https://www.google.com/maps?q=${q}&output=embed`,
  };
}

export function enderecoEmLinha(e: NonNullable<Negocio['endereco']>): string {
  const comp = e.complemento ? `, ${e.complemento}` : '';
  return `${e.logradouro}, ${e.numero}${comp} - ${e.bairro}, ${e.cidade} - ${e.uf}, ${e.cep}`;
}
