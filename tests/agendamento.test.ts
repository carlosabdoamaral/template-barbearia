import { describe, expect, it } from 'vitest';
import { linkAgendamento, linkWhatsapp, linkMapa } from '../src/lib/agendamento';
import { negocioSchema } from '../src/content/schema';
import { carregarNegocio, carregarTextos, imagem } from './fixtures';

describe('links de agendamento', () => {
  it('WhatsApp leva só dígitos e a mensagem codificada', () => {
    expect(linkWhatsapp('55 (48) 99999-1234', 'Olá! Quero agendar & saber preços?')).toBe(
      `https://wa.me/5548999991234?text=${encodeURIComponent('Olá! Quero agendar & saber preços?')}`,
    );
    expect(linkWhatsapp('5548999991234')).toBe('https://wa.me/5548999991234');
  });

  it('plataforma whatsapp usa a mensagem do idioma', async () => {
    const negocio = await carregarNegocio('barbearia');
    for (const idioma of ['pt-br', 'en', 'es'] as const) {
      const textos = carregarTextos('barbearia', idioma);
      expect(linkAgendamento(negocio, textos)).toBe(
        `https://wa.me/${negocio.contato.whatsapp}?text=${encodeURIComponent(textos.whatsapp.mensagem)}`,
      );
    }
  });

  it.each(['appbarber', 'farol', 'booksy', 'trinks', 'outro'] as const)('plataforma %s usa a URL configurada', async (plataforma) => {
    const negocio = await carregarNegocio('barbearia');
    const url = `https://agenda.exemplo.test/${plataforma}`;
    expect(linkAgendamento({ ...negocio, agendamento: { plataforma, url } }, carregarTextos('barbearia', 'pt-br'))).toBe(url);
  });

  it('schema exige URL para plataformas que não são WhatsApp', () => {
    const schema = negocioSchema(imagem as never);
    const agendamento = schema.options[0].shape.agendamento;
    expect(agendamento.safeParse({ plataforma: 'booksy' }).success).toBe(false);
    expect(agendamento.safeParse({ plataforma: 'booksy', url: 'https://booksy.com/x' }).success).toBe(true);
    expect(agendamento.safeParse({ plataforma: 'whatsapp' }).success).toBe(true);
  });

  it('mapa usa o endereço codificado', async () => {
    const negocio = await carregarNegocio('barbearia');
    const { abrir, embed } = linkMapa(negocio.endereco!);
    expect(abrir).toMatch(/^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=Rua%20Exemplo/);
    expect(embed).toMatch(/output=embed$/);
  });
});
