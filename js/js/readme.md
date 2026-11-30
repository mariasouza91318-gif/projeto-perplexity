# Caju do Mar — Sorveteria Artesanal

Site institucional e de vendas para uma sorveteria artesanal fictícia em Fortaleza, próxima à Praia do Futuro.

## Como rodar no VS Code

1. Extraia ou crie a pasta `sorveteria` com os arquivos entregues.
2. Abra a pasta no VS Code.
3. Instale a extensão **Live Server**, se ainda não tiver.
4. Clique com o botão direito em `index.html` e escolha **Open with Live Server**.
5. Alternativamente, abra `index.html` diretamente no navegador.

## Como editar os dados

Todos os conteúdos comerciais estão em `js/data.js`:

- `configuracao.whatsapp`: substitua pelo número real, apenas com código do país e DDD, sem espaços ou símbolos.
- `sabores`: adicione, remova ou edite sabores, descrições, cores, categorias, tags e formatos.
- `cupons`: altere nome, código, desconto, regras, cor e mascote de cada dia da semana.
- `carrinhos` e `revendas`: substitua os pontos fictícios por locais reais.
- `depoimentos`: substitua os depoimentos fictícios por depoimentos reais e autorizados.
- `perguntasFrequentes`: atualize dúvidas e respostas da operação.

## Cupom do dia

O site identifica automaticamente o dia da semana pelo fuso `America/Fortaleza` e exibe o cupom correspondente. A contagem regressiva expira à meia-noite local.

Para integrar um backend no futuro, substitua a validação visual em `configurarAcoesCupom()` por uma chamada a uma API que registre o resgate, valide o código, limite usos por cliente e aplique o desconto no pedido.

## Acessibilidade

- HTML semântico com `header`, `nav`, `main`, `section` e `footer`.
- Um único `h1`, hierarquia lógica de títulos e `lang="pt-BR"`.
- Link “Pular para o conteúdo”.
- Menu e acordeão com `aria-expanded` e `aria-controls`.
- Modal com foco inicial, fechamento por `Esc`, `Tab` controlado e `aria-modal`.
- Mensagens de formulário e avisos anunciados com `aria-live`.
- Alvos de toque de no mínimo 44 x 44 px.
- Contraste mínimo WCAG AA para texto normal.
- Suporte a `prefers-reduced-motion`.
- Navegação completa por teclado.

## Próximos passos

- Criar banco de dados para cupons, pedidos e cadastros de revendedores.
- Desenvolver painel administrativo para editar sabores, cupons e pontos de venda.
- Implementar carrinho e checkout com integração a meios de pagamento.
- Conectar formulário de revendedor a CRM, e-mail marketing ou WhatsApp Business API.
- Adicionar testes automatizados de acessibilidade e performance.