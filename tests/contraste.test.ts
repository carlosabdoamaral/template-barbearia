import { describe, expect, it } from 'vitest';
import { temas } from '../src/design/tokens';

function luminancia(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contraste(a: string, b: string): number {
  const [l1, l2] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

describe.each(Object.entries(temas))('contraste WCAG 2.2 AA do tema %s', (_nome, tema) => {
  const c = tema.cores;
  const texto: [string, string, string][] = [
    ['texto / fundo', c.texto, c.fundo],
    ['texto / superfície', c.texto, c.superficie],
    ['texto suave / fundo', c.textoSuave, c.fundo],
    ['texto suave / superfície', c.textoSuave, c.superficie],
    ['acento / fundo', c.acento, c.fundo],
    ['acento / superfície', c.acento, c.superficie],
    ['rótulo do botão / acento', c.acentoTexto, c.acento],
    ['texto / acento (selo "depois" e CTA final)', c.acentoTexto, c.acento],
  ];
  it.each(texto)('%s ≥ 4,5:1', (_par, frente, fundo) => {
    expect(contraste(frente, fundo)).toBeGreaterThanOrEqual(4.5);
  });

  const interface_: [string, string, string][] = [
    ['foco / fundo', c.foco, c.fundo],
    ['foco / superfície', c.foco, c.superficie],
    ['contorno do foco no CTA final', c.acentoTexto, c.acento],
  ];
  it.each(interface_)('%s ≥ 3:1', (_par, frente, fundo) => {
    expect(contraste(frente, fundo)).toBeGreaterThanOrEqual(3);
  });
});
