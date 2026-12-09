# Checklist antes de mostrar ao cliente

Copie para o projeto do cliente e marque item por item. Não mostre a prévia com itens pendentes sem avisar o que ainda é exemplo.

## Conteúdo verdadeiro

- [ ] **Fotos com autorização.** Toda foto é do cliente ou tem autorização escrita de quem aparece (clientes no antes e depois, equipe). Nenhuma foto de banco de imagens apresentada como se fosse do negócio. Nenhuma "FOTO EXEMPLO" sobrando (`src/assets/exemplo/` pode ser apagada).
- [ ] **Avaliações literais.** Cada avaliação é cópia exata da plataforma, com o nome como aparece lá e a plataforma certa (link, se possível). Nenhuma com `exemplo: true`. Sem avaliações reais, a lista fica vazia e a seção some.
- [ ] **Preços confirmados.** Valores, durações e "a partir de" confirmados pelo cliente. Anote a data da confirmação.
- [ ] **Dados do negócio conferidos.** Nome, endereço, CEP, horários, telefone, WhatsApp, Instagram e link de agendamento.
- [ ] **Sem sobras do template.** Busque por "exemplo", "Exemplo", "substitua" e "00000" no projeto.
- [ ] **Visagismo sem promessa.** O bloco é orientação geral. Formação, cursos e tempo de experiência só se forem verdade e confirmados.

## Domínio e publicação

- [ ] **Domínio no nome do cliente.** Registrado no CPF/CNPJ do cliente (Registro.br ou outro), com acesso dele. Nunca no seu nome.
- [ ] `site.config.ts`: `url` e `base` corretos para o endereço final.
- [ ] Prévia com `noindex: true`. Mudar para `false` só depois da aprovação (o build bloqueia dados de exemplo).
- [ ] Depois do ar: Google Search Console, sitemap enviado, Perfil da Empresa no Google com o link do site.

## Teste no celular

- [ ] Botão "Agendar horário" abre o canal certo (WhatsApp com a mensagem ou a plataforma).
- [ ] Botão flutuante do WhatsApp abre a conversa com o número certo.
- [ ] Menu abre e fecha; links levam às seções.
- [ ] Mapa carrega ao clicar; "Abrir no Google Maps" leva ao endereço certo.
- [ ] Os idiomas publicados estão completos e revisados por quem fala a língua.
