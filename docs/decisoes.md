# Decisões técnicas

| Decisão | Motivo |
| --- | --- |
| **Astro 7, saída estática** | HTML pronto no build, zero framework no navegador, ótimo para SEO e GitHub Pages. |
| **CSS próprio com variáveis** | Sem framework de UI. Tokens em `src/design/tokens.ts` viram variáveis CSS do tema escolhido; nenhum componente tem cor fixa. |
| **Tokens em TypeScript** | Um único arquivo para cores, fontes, raio e escala, e o teste de contraste lê os mesmos valores que o site usa. |
| **Conteúdo em YAML com schema Zod** | `negocio.yaml` (fatos que não mudam com o idioma) + um arquivo de textos por idioma. Evita repetir preço, telefone e fotos em cada idioma. `validarConteudo` confere ids sem tradução e blocos obrigatórios por tipo. |
| **Campo `tipo`** (`barbearia` ou `barbeiro`) | União discriminada no schema: barbearia exige endereço e equipe; barbeiro exige retrato e bloco "sobre". O layout troca Equipe por Sobre e o JSON-LD troca `HairSalon` por `Person`. |
| **Seções recebem dados por props** | Nenhum componente lê coleções. As páginas montam um `Contexto` e passam adiante; os testes renderizam as seções com o Container API do Astro e dados dos dois tipos. |
| **Rotas de idioma manuais** | `/` para o idioma padrão e `/[lang]/` para os demais, gerados a partir de `site.config.ts`. Sem middleware de i18n. |
| **hreflang + x-default, og:locale, lang** | Gerados em `Base.astro` para todos os idiomas publicados. Sitemap com alternâncias via `@astrojs/sitemap`. |
| **noindex por padrão** | Prévias de cliente não devem ir para o Google. `robots.txt` não bloqueia (senão a meta noindex não seria lida). |
| **Trava de publicação** | Com `noindex: false`, o build falha se houver avaliação de exemplo ou telefone/WhatsApp de exemplo. `SITE_PERMITIR_EXEMPLO=1` existe só para o build de auditoria do Lighthouse no CI. |
| **Avaliações fora do JSON-LD** | O Google não aceita avaliações publicadas pelo próprio negócio e as de exemplo nunca podem virar dado estruturado. |
| **Fontes self-hosted** (`@fontsource-variable`) | Sem requisição a terceiros e sem cookies. O navegador só baixa as fontes do tema em uso. A Archivo usa o arquivo com eixo de largura (tema industrial condensado). |
| **CSS inline** (`inlineStylesheets: 'always'`) | Remove a requisição de CSS que bloqueava a renderização; melhora LCP e Speed Index no celular. |
| **JavaScript mínimo** | Menu móvel com `popover` nativo (script só fecha ao tocar em link). Mapa com fachada: o iframe do Google só é criado no clique. FAQ com `<details>`. Revelação na rolagem só com CSS. |
| **Imagens via `astro:assets`** | WebP em vários tamanhos com `srcset`/`sizes`; só a capa com `loading="eager"` e `fetchpriority="high"`. |
| **Variáveis `SITE_*`** | Só para o CI gerar as demos (`/barbeiro/`, `/industrial/`) e o build de auditoria. Em site de cliente, edita-se `site.config.ts`. |
| **Lighthouse no CI** | Build de auditoria com base `/` e noindex desligado (a meta noindex derruba a nota de SEO por definição). Falha se alguma categoria ficar abaixo de 90. |
| **Testes com Vitest** | Exigidos para o template: renderização de cada seção nos dois tipos e três idiomas, links dos CTAs, schemas e paridade entre idiomas, trava de publicação, SEO e contraste. |

## Limitações conhecidas

- `robots.txt` em projeto do GitHub Pages sem domínio próprio fica em `/nome-do-repo/robots.txt`, que os buscadores ignoram. Com domínio próprio (base `/`) ele passa a valer.
- A demo publicada fica com nota de SEO menor no Lighthouse por causa do `noindex` (intencional). A nota com o site indexável é medida no CI.
- O endereço de exemplo é fictício; o mapa de exemplo mostra o resultado de busca do Google para ele.
