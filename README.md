# Template de landing page: barbearia e barbeiro visagista

Base para criar, em poucas horas, o site de uma **barbearia** (endereço, equipe, mapa, agendamento) ou de um **barbeiro visagista** (marca pessoal, consultoria, aulas, antes e depois). Site estático em [Astro](https://astro.build), TypeScript, CSS próprio e quase nenhum JavaScript no navegador. Publicação no GitHub Pages pelo GitHub Actions.

**Demonstração (dados fictícios):**

- Barbearia, tema escuro com dourado: https://carlosabdoamaral.github.io/template-barbearia/
- Barbeiro visagista, tema claro editorial: https://carlosabdoamaral.github.io/template-barbearia/barbeiro/
- Barbearia, tema industrial: https://carlosabdoamaral.github.io/template-barbearia/industrial/

| Barbearia (desktop) | Barbeiro (celular) | Industrial (desktop) |
| --- | --- | --- |
| ![Barbearia, tema escuro com dourado](docs/screenshots/barbearia-desktop.png) | ![Barbeiro, tema claro editorial](docs/screenshots/barbeiro-mobile.png) | ![Barbearia, tema industrial](docs/screenshots/industrial-desktop.png) |

> Tudo no template é fictício: "Barbearia Exemplo", telefone 00 00000-0000, fotos marcadas "FOTO EXEMPLO" e avaliações marcadas "EXEMPLO". Nenhum dado, foto ou logo de negócio real.

---

## Sumário

1. [Criar um site novo a partir do template](#1-criar-um-site-novo-a-partir-do-template)
2. [Quais arquivos editar](#2-quais-arquivos-editar)
3. [Trocar o link de agendamento](#3-trocar-o-link-de-agendamento)
4. [Trocar o tema (cores e fontes)](#4-trocar-o-tema-cores-e-fontes)
5. [Trocar as fotos](#5-trocar-as-fotos)
6. [Idiomas](#6-idiomas)
7. [Publicar no GitHub Pages](#7-publicar-no-github-pages)
8. [Desligar o noindex (sair do modo demonstração)](#8-desligar-o-noindex-sair-do-modo-demonstração)
9. [Checklist antes de mostrar ao cliente](#9-checklist-antes-de-mostrar-ao-cliente)
10. [Avaliações: regra de ouro](#10-avaliações-regra-de-ouro)
11. [Analytics e cookies](#11-analytics-e-cookies)
12. [Comandos, testes e qualidade](#12-comandos-testes-e-qualidade)
13. [Estrutura do projeto](#13-estrutura-do-projeto)

---

## 1. Criar um site novo a partir do template

1. No GitHub, abra este repositório e clique em **Use this template → Create a new repository**. Dê um nome em kebab-case (ex.: `lp-barbearia-do-cliente`) e deixe **público** (o GitHub Pages gratuito exige).
   Pelo terminal:

   ```powershell
   gh repo create lp-barbearia-do-cliente --public --template carlosabdoamaral/template-barbearia --clone
   ```

2. Instale e rode localmente (Node 22.23 ou mais novo):

   ```powershell
   npm install
   ```

   ```powershell
   npm run dev
   ```

   Abra o endereço mostrado no terminal (ex.: `http://localhost:4321/template-barbearia/`).

3. Edite os arquivos da seção 2, troque as fotos (seção 5) e ajuste o `base` em `site.config.ts` para o nome do novo repositório.
4. Rode `npm test` e `npm run build`, faça commit e push. O GitHub Actions publica sozinho (seção 7).

Para um **barbeiro visagista**, copie os arquivos de `src/content/exemplo-barbeiro/` por cima de `src/content/site/` e edite a partir deles.

## 2. Quais arquivos editar

| O quê | Arquivo |
| --- | --- |
| Domínio, caminho base, tema, idiomas, noindex | `site.config.ts` |
| Dados do negócio (tipo, telefone, WhatsApp, endereço, horários, preços, equipe, fotos, avaliações, link de agendamento) | `src/content/site/negocio.yaml` |
| Todo texto visível em português (títulos, serviços, FAQ, visagismo, botões, mensagens) | `src/content/site/pt-br.yaml` |
| Mesmos textos em inglês e espanhol | `src/content/site/en.yaml`, `src/content/site/es.yaml` |
| Fotos | `src/assets/` (caminhos referenciados no `negocio.yaml`) |
| Cores, fontes, raio e escala | `src/design/tokens.ts` |
| Favicon | `public/favicon.svg` |

Não há texto fixo nos componentes: se algo aparece no site, está em um desses arquivos. Os schemas (Zod) em `src/content/schema.ts` validam tudo no build; se faltar um campo ou uma tradução, o build para e diz o que falta e em qual arquivo.

**O campo `tipo`** em `negocio.yaml` muda o site:

| | `barbearia` | `barbeiro` |
| --- | --- | --- |
| Pessoas | seção **Equipe** (lista `equipe`) | seção **Sobre** (campo `retrato` + bloco `sobre` nos textos) |
| Endereço | obrigatório (mapa e "Como chegar") | opcional (sem endereço, mostra só canais e horários) |
| JSON-LD | `HairSalon` | `Person` |

Serviços usam `categoria` para agrupar (ex.: Cabelo, Barba, Combinados na barbearia; Consultoria e Aulas no barbeiro). Preço `0` aparece como "Sob consulta"; `aPartirDe: true` mostra "a partir de".

## 3. Trocar o link de agendamento

Em `src/content/site/negocio.yaml`:

```yaml
# WhatsApp com mensagem pré-preenchida (a mensagem fica em whatsapp.mensagem de cada idioma)
agendamento:
  plataforma: whatsapp

# ou uma plataforma de agendamento
agendamento:
  plataforma: appbarber   # appbarber | farol | booksy | trinks | outro
  url: https://link-de-agendamento-do-cliente
```

Todos os botões "Agendar horário" (cabeçalho, menu, hero e CTA final) usam esse link. O botão flutuante do celular e o link de contato continuam indo para o WhatsApp de `contato.whatsapp` (só dígitos, com 55 e DDD, ex.: `5548999991234`).

## 4. Trocar o tema (cores e fontes)

Em `site.config.ts`, mude `tema` para um dos temas prontos:

| Tema | Clima | Fontes |
| --- | --- | --- |
| `escuro-dourado` | barbearia clássica, couro e latão | Bodoni Moda + Hanken Grotesk |
| `claro-editorial` | visagismo autoral, estúdio, revista | Newsreader + Hanken Grotesk |
| `industrial` | barbearia urbana, concreto e sinalização | Archivo (condensada) |

Para ajustar as cores de um cliente, edite o tema em `src/design/tokens.ts` (ou crie um novo com a mesma estrutura). Rode `npm test`: o teste de contraste confere se texto, botões e foco continuam dentro do WCAG 2.2 AA (4,5:1 para texto e 3:1 para foco). As fontes são servidas pelo próprio site (pacotes `@fontsource-variable`), sem Google Fonts.

## 5. Trocar as fotos

1. Coloque as fotos reais em `src/assets/` (JPG ou PNG grandes, de preferência 1600 px ou mais no lado maior).
2. Aponte os caminhos em `negocio.yaml` (são relativos ao próprio YAML, ex.: `../../assets/fachada.jpg`).
3. Escreva o texto alternativo de cada foto no arquivo de cada idioma (`hero.altImagem`, `galeria.itens`, `galeria.pares`, `equipe.membros.*.altFoto`, `sobre.altRetrato`).
4. Apague `src/assets/exemplo/` quando nenhuma foto de exemplo estiver mais em uso.

O Astro gera WebP em vários tamanhos, com `srcset` e carregamento lazy (só a foto da capa carrega na hora). Proporções usadas: capa 4:5, equipe 3:4, galeria 4:5, antes e depois 4:5, compartilhamento (`imagens.og`) 1200 × 630.

As fotos de exemplo são geradas por `npm run placeholders` (não têm pessoas nem marcas).

## 6. Idiomas

- Português (`pt-br`) é o padrão e fica na raiz (`/`). Inglês em `/en/` e espanhol em `/es/`.
- Cada página tem `hreflang` para os três idiomas e `x-default`, `og:locale` e `lang` corretos.
- Para publicar só em português: em `site.config.ts`, deixe `idiomas: ['pt-br']`. O seletor de idioma some sozinho.
- Os três arquivos de idioma precisam ter a mesma estrutura (o teste `npm test` confere).
- Avaliações não são traduzidas: aparecem sempre com o texto literal original (campo `idioma` marca a língua da citação).

## 7. Publicar no GitHub Pages

O workflow `.github/workflows/ci.yml` roda em todo push e pull request:

1. **Tipos, testes e build** (`npm run check`, `npm test`, `npm run build`).
2. **Lighthouse mobile** em um build de auditoria; falha se alguma categoria ficar abaixo de 90.
3. **Publicação** no GitHub Pages (só na branch `main`).

Na primeira vez, em um repositório novo:

1. Em `site.config.ts`, ajuste `url` (ex.: `https://SEU-USUARIO.github.io`) e `base` (`/nome-do-repositorio`).
2. Ative o Pages com origem GitHub Actions: **Settings → Pages → Build and deployment → Source: GitHub Actions**, ou:

   ```powershell
   gh api -X POST repos/SEU-USUARIO/NOME-DO-REPO/pages -f build_type=workflow
   ```

3. Faça push na `main`. O endereço aparece no job "Publicar" e em Settings → Pages.

**Domínio próprio** (registrado em nome do cliente): crie o arquivo `public/CNAME` com o domínio (ex.: `www.barbeariadocliente.com.br`), configure o DNS no registrador (CNAME do `www` para `SEU-USUARIO.github.io`), e em `site.config.ts` use `url: 'https://www.barbeariadocliente.com.br'` e `base: '/'`. Com domínio próprio o `robots.txt` passa a valer, porque fica na raiz.

**Se o job "Publicar" falhar sem rodar nenhum passo**, o ambiente `github-pages` está aceitando outra branch (acontece quando o Pages é ativado antes do primeiro push). Libere a `main`:

```powershell
gh api -X POST repos/SEU-USUARIO/NOME-DO-REPO/environments/github-pages/deployment-branch-policies -f name=main -f type=branch
```

No repositório do template, o CI também publica as variações `/barbeiro/` e `/industrial/`. Em repositórios criados a partir dele, isso é desligado automaticamente.

## 8. Desligar o noindex (sair do modo demonstração)

Por padrão o site sai com `<meta name="robots" content="noindex, nofollow">` e um aviso "Site de demonstração" no rodapé, para que a prévia mostrada ao cliente não apareça no Google.

Quando o cliente aprovar e o conteúdo for real, em `site.config.ts`:

```ts
noindex: false,
```

Com `noindex: false`, o build **falha de propósito** se ainda houver avaliação com `exemplo: true` ou telefone/WhatsApp de exemplo. Isso evita publicar dado inventado. Quando o site estiver no ar, cadastre o domínio no Google Search Console e envie o `sitemap-index.xml`.

Detalhe técnico: em modo demonstração o `robots.txt` **não** bloqueia nada. Se bloqueasse, o Google nem leria a meta noindex e poderia listar o endereço mesmo assim.

## 9. Checklist antes de mostrar ao cliente

Também em [`docs/checklist-cliente.md`](docs/checklist-cliente.md) para copiar no projeto.

- [ ] **Fotos com autorização**: toda foto é do cliente ou tem autorização escrita de quem aparece (clientes no antes e depois, equipe). Nenhuma foto de banco de imagens apresentada como se fosse do negócio. Nenhuma foto de exemplo sobrando.
- [ ] **Avaliações literais**: cada avaliação é cópia exata da plataforma, com nome como aparece lá e a plataforma certa. Nenhuma com `exemplo: true`. Se não houver avaliações reais, a lista está vazia (a seção some).
- [ ] **Preços confirmados**: valores, durações e o "a partir de" foram confirmados pelo cliente, com data.
- [ ] **Dados do negócio**: nome, endereço, CEP, horários, telefone, WhatsApp e Instagram conferidos. Link de agendamento testado no celular.
- [ ] **Textos**: nenhum "exemplo" ou "substitua" sobrando (busque no projeto). Visagismo sem promessa de resultado. Formação e tempo de experiência só se forem verdade.
- [ ] **Domínio no nome do cliente**: o domínio próprio é registrado no CPF/CNPJ do cliente, não no seu.
- [ ] **Modo demonstração**: na prévia, `noindex: true`. Só mude para `false` com aprovação.
- [ ] **Teste no celular**: botão de agendar, WhatsApp flutuante, menu, mapa (carrega ao clicar) e os três idiomas.

## 10. Avaliações: regra de ouro

**Nunca publique avaliação inventada, editada ou "melhorada".** Além de enganar quem visita o site, pode configurar publicidade enganosa (Código de Defesa do Consumidor, art. 37) e viola as políticas do Google.

- Copie o texto literal da plataforma (Google, Booksy, AppBarber, Trinks...), com o nome e a plataforma.
- O template marca as avaliações de exemplo com o selo **EXEMPLO**, mostra um aviso acima delas e **bloqueia o build de produção** enquanto existir alguma com `exemplo: true`.
- Avaliações não entram no JSON-LD (o Google não aceita avaliações publicadas pelo próprio negócio sobre si).

## 11. Analytics e cookies

O template **não usa cookies nem analytics** e não carrega nada de terceiros. O mapa do Google só é carregado quando o visitante clica em "Carregar mapa" (o aviso ao lado do botão explica que o Google pode usar cookies a partir daí).

Para medir visitas e cliques, veja [`docs/analytics.md`](docs/analytics.md): o ponto de integração é o comentário "Analytics" em `src/layouts/Base.astro`, e todos os botões importantes já têm `data-cta` (ex.: `agendar-hero`, `whatsapp-flutuante`) para virar evento.

## 12. Comandos, testes e qualidade

```powershell
npm run dev          # servidor local
npm run build        # gera dist/
npm run preview      # serve o dist/ localmente
npm run check        # checagem de tipos (astro check)
npm test             # testes (vitest)
npm run placeholders # regenera as fotos de exemplo
```

Os testes (`tests/`) cobrem:

- os dois tipos (`barbearia` e `barbeiro`) nos três idiomas: cada seção renderiza, com Equipe ou Sobre conforme o tipo;
- todos os botões de agendar apontam para o link configurado (WhatsApp com mensagem codificada ou URL da plataforma), e os de WhatsApp para o número certo;
- schemas, traduções completas e mesma estrutura entre idiomas;
- trava de publicação (dados de exemplo com noindex desligado);
- `noindex`, `hreflang`, Open Graph e JSON-LD (`HairSalon` ou `Person`, sem avaliações);
- contraste WCAG 2.2 AA de todos os temas.

Acessibilidade: HTML semântico, link "pular para o conteúdo", foco visível, alvos de toque de 44 px, menu móvel com `popover` nativo, FAQ com `<details>`, e animações desligadas com `prefers-reduced-motion`.

JavaScript no navegador: só dois scripts pequenos (fechar o menu ao tocar em um link e carregar o mapa ao clicar). Revelação na rolagem é feita só com CSS.

## 13. Estrutura do projeto

```
site.config.ts              configuração (domínio, base, tema, idiomas, noindex)
src/
  content.config.ts         coleções de conteúdo (lê a pasta definida em site.config.ts)
  content/
    schema.ts               schemas Zod + validação cruzada + trava de publicação
    site/                   CONTEÚDO DO SITE (negocio.yaml + pt-br/en/es.yaml)
    exemplo-barbeiro/       exemplo completo do tipo "barbeiro"
  design/tokens.ts          temas e escala (cores, fontes, raio, espaço)
  styles/global.css         estilos base, usando só variáveis
  components/               uma seção por componente, todas recebem dados por props
  layouts/Base.astro        <head>: metas, Open Graph, hreflang, JSON-LD, noindex
  lib/                      agendamento, horários, i18n, SEO, carregamento do conteúdo
  pages/                    / (padrão), /[lang]/, 404, robots.txt
  assets/exemplo/           fotos de exemplo (substitua)
tests/                      vitest (conteúdo, links, renderização, contraste)
docs/                       decisões, direção de arte, analytics, checklist
.github/workflows/ci.yml    CI, Lighthouse e publicação
```

Decisões técnicas e de design: [`docs/decisoes.md`](docs/decisoes.md) e [`docs/direcao-de-arte.md`](docs/direcao-de-arte.md).

---

Carlos Amaral | Engenheiro de Software
