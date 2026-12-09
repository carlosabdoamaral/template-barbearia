# Direção de arte

## Conceito: "o ofício"

Barbearia boa é precisão, ritual e calma. O visual traduz isso em **linhas finas, tipografia forte e espaço**, em vez de ornamentos. Nada de gradiente roxo, emoji como ícone, sombras pesadas ou cards dentro de cards.

Elementos recorrentes:

- **Fio da navalha**: linhas de 1 px separam seções, serviços e horários; um fio vertical na cor de acento acompanha a foto da capa.
- **Tabela da casa**: os serviços aparecem como uma tabela de preços de barbearia, com nome, pontilhado e preço, e não como cards.
- **Sobretítulo com traço**: cada seção abre com um rótulo pequeno em caixa alta, antecedido por um traço curto.
- **Tipografia display grande** em títulos e preços; texto corrido em sans-serif legível.
- **Fotos sem moldura**, cortadas em proporções fixas (4:5, 3:4) e alinhadas à grade.
- **Uma cor de acento** só, usada com parcimônia: botões, preços, rótulos e o fio.

## Composição

- Capa assimétrica: texto em 7 colunas, foto em 5, faixa de fatos (onde, quando, como agendar) logo abaixo.
- Seções alternam fundo e superfície para criar ritmo sem caixas.
- Equipe com o card do meio deslocado para baixo no desktop; no celular, carrossel horizontal com snap.
- CTA final em faixa inteira na cor de acento.

## Temas

| Tema | Fundo | Texto | Acento | Display | Corpo |
| --- | --- | --- | --- | --- | --- |
| `escuro-dourado` | #0f0e0c | #ede7db | #c9a45c (latão) | Bodoni Moda | Hanken Grotesk |
| `claro-editorial` | #f3efe7 (papel) | #1c1a17 | #7b2d1e (vinho) | Newsreader | Hanken Grotesk |
| `industrial` | #1a1b1d (concreto) | #ecece8 | #e0782f (sinalização) | Archivo condensada, caixa alta | Archivo |

Todos os pares de cor usados em texto passam de 4,5:1 e o indicador de foco passa de 3:1 (verificado em `tests/contraste.test.ts`).

## Movimento

- Capa: entrada curta (deslocamento vertical, sem opacidade, para não atrasar o LCP) e leve zoom de saída na foto.
- Seções: revelação na rolagem com CSS (`animation-timeline: view()`), só em navegadores que suportam e sem `prefers-reduced-motion`.
- Hover discreto em fotos da galeria e botões. Sem parallax, sem scroll hijacking.

## Fotos de exemplo

As imagens do template são composições neutras geradas por script (`npm run placeholders`), com o rótulo "FOTO EXEMPLO". Não têm pessoas nem marcas, para não parecer resultado real de cliente. Em um site real, a direção pede fotos do próprio negócio: luz quente, fundo limpo, foco no acabamento.
