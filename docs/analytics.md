# Analytics e cookies

O template sai **sem cookies, sem analytics e sem scripts de terceiros**. Isso mantém o site leve e dispensa banner de consentimento enquanto nada for adicionado.

## Onde integrar

`src/layouts/Base.astro`, no comentário "Analytics" dentro do `<head>`. Coloque ali o snippet da ferramenta escolhida. Para algo só de uma página, use o slot `head` do layout.

## Eventos prontos

Todo link importante tem o atributo `data-cta`:

| `data-cta` | Onde |
| --- | --- |
| `agendar-cabecalho` | botão do cabeçalho |
| `agendar-menu` | botão do menu móvel |
| `agendar-hero` | botão principal da capa |
| `agendar-final` | CTA final |
| `whatsapp-contato` | link de WhatsApp na seção de contato |
| `whatsapp-flutuante` | botão flutuante do celular |

Exemplo genérico de envio de evento (adapte à ferramenta):

```html
<script>
  document.addEventListener('click', (e) => {
    const cta = e.target.closest('[data-cta]');
    if (cta) window.minhaFerramenta?.('evento', 'clique_cta', { cta: cta.dataset.cta, idioma: document.documentElement.lang });
  });
</script>
```

## Escolha da ferramenta

- **Sem cookies** (Plausible, Umami, Cloudflare Web Analytics): mais simples; em geral não exigem banner, mas confira a política de privacidade do site do cliente.
- **Google Analytics 4**: usa cookies. Exige banner de consentimento com recusa tão fácil quanto o aceite (LGPD), Consent Mode v2 e uma página de privacidade. Carregue o GA só depois do consentimento.

## Mapa

O mapa do Google só é inserido quando o visitante clica em "Carregar mapa" (`src/components/Localizacao.astro`). O aviso ao lado do botão informa que o Google pode usar cookies. Se o cliente preferir, apague o bloco do mapa e deixe só o link "Abrir no Google Maps".
