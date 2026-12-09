// Gera as fotos de exemplo do template (placeholders neutros, sem pessoas nem marcas).
// Uso: node scripts/gerar-placeholders.mjs
// As imagens geradas ficam em src/assets/exemplo/ e devem ser SUBSTITUÍDAS por fotos reais,
// com autorização, antes de mostrar o site a um cliente.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const destino = fileURLToPath(new URL('../src/assets/exemplo/', import.meta.url));
await mkdir(destino, { recursive: true });

const tons = [
  ['#2a2621', '#14120f'],
  ['#34302a', '#191714'],
  ['#3b352d', '#1d1a16'],
  ['#2d2a26', '#121110'],
];

function svg({ largura, altura, rotulo, detalhe, tom = 0, motivo = 'listras' }) {
  const [claro, escuro] = tons[tom % tons.length];
  const menor = Math.min(largura, altura);
  const fonte = Math.round(menor * 0.07);
  const fonteDetalhe = Math.round(menor * 0.032);
  const margem = Math.round(menor * 0.07);
  const linhas = [];
  if (motivo === 'listras') {
    const passo = Math.round(menor * 0.09);
    for (let x = -altura; x < largura + altura; x += passo) {
      linhas.push(`<line x1="${x}" y1="${altura}" x2="${x + altura}" y2="0" stroke="#ffffff" stroke-opacity="0.035" stroke-width="${Math.round(passo * 0.32)}"/>`);
    }
  } else if (motivo === 'arco') {
    const r = menor * 0.42;
    linhas.push(`<circle cx="${largura * 0.62}" cy="${altura * 0.42}" r="${r}" fill="none" stroke="#c9a45c" stroke-opacity="0.22" stroke-width="2"/>`);
    linhas.push(`<circle cx="${largura * 0.62}" cy="${altura * 0.42}" r="${r * 0.62}" fill="none" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1.5"/>`);
  } else {
    const passo = Math.round(menor * 0.05);
    for (let y = passo; y < altura; y += passo) {
      linhas.push(`<line x1="0" y1="${y}" x2="${largura}" y2="${y}" stroke="#ffffff" stroke-opacity="0.04" stroke-width="1"/>`);
    }
    linhas.push(`<line x1="${largura * 0.5}" y1="${margem}" x2="${largura * 0.5}" y2="${altura - margem}" stroke="#c9a45c" stroke-opacity="0.3" stroke-width="2"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}">
  <defs>
    <radialGradient id="g" cx="35%" cy="30%" r="85%">
      <stop offset="0" stop-color="${claro}"/>
      <stop offset="1" stop-color="${escuro}"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  ${linhas.join('\n  ')}
  <rect x="${margem}" y="${margem}" width="${largura - margem * 2}" height="${altura - margem * 2}" fill="none" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1"/>
  <text x="${margem * 1.5}" y="${altura - margem * 1.5 - fonteDetalhe * 1.6}" font-family="Arial Narrow, Arial, sans-serif" font-size="${fonte}" letter-spacing="${fonte * 0.12}" fill="#efe8dc" fill-opacity="0.82">${rotulo}</text>
  <text x="${margem * 1.5}" y="${altura - margem * 1.5}" font-family="Arial, sans-serif" font-size="${fonteDetalhe}" letter-spacing="${fonteDetalhe * 0.08}" fill="#efe8dc" fill-opacity="0.55">${detalhe}</text>
</svg>`;
}

const imagens = [
  { arquivo: 'hero.jpg', largura: 1600, altura: 2000, rotulo: 'FOTO EXEMPLO', detalhe: 'Capa · substitua por foto real autorizada', motivo: 'arco' },
  { arquivo: 'retrato.jpg', largura: 1200, altura: 1500, rotulo: 'FOTO EXEMPLO', detalhe: 'Retrato · substitua', tom: 1, motivo: 'arco' },
  { arquivo: 'og.jpg', largura: 1200, altura: 630, rotulo: 'IMAGEM DE COMPARTILHAMENTO', detalhe: 'Exemplo · substitua (1200 × 630)', tom: 3 },
  ...[1, 2, 3, 4, 5, 6].map((n) => ({
    arquivo: `galeria-0${n}.jpg`,
    largura: 1200,
    altura: n % 3 === 0 ? 1200 : 1500,
    rotulo: 'FOTO EXEMPLO',
    detalhe: `Trabalho 0${n} · substitua`,
    tom: n,
    motivo: n % 2 ? 'listras' : 'linhas',
  })),
  ...[1, 2].flatMap((n) => [
    { arquivo: `antes-0${n}.jpg`, largura: 1000, altura: 1250, rotulo: 'ANTES · EXEMPLO', detalhe: 'Substitua com autorização do cliente', tom: 3, motivo: 'linhas' },
    { arquivo: `depois-0${n}.jpg`, largura: 1000, altura: 1250, rotulo: 'DEPOIS · EXEMPLO', detalhe: 'Substitua com autorização do cliente', tom: 1, motivo: 'listras' },
  ]),
  ...[1, 2, 3].map((n) => ({
    arquivo: `equipe-0${n}.jpg`,
    largura: 900,
    altura: 1200,
    rotulo: 'FOTO EXEMPLO',
    detalhe: `Profissional 0${n} · substitua`,
    tom: n + 1,
    motivo: 'arco',
  })),
];

for (const img of imagens) {
  await sharp(Buffer.from(svg(img)))
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`${destino}${img.arquivo}`);
  console.log('gerada', img.arquivo);
}
