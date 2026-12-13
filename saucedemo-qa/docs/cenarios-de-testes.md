# Cenários BDD

## CT001 — Acesso válido
- Dado usuário padrão
- Quando entrar com credenciais públicas
- Então catálogo é exibido
- Automação: `cypress/e2e/autenticacao.cy.js`

## CT002 — Usuário bloqueado
- Dado usuário bloqueado
- Quando tentar entrar
- Então mensagem de bloqueio é exibida
- Automação: `cypress/e2e/autenticacao.cy.js`

## CT003 — Senha inválida
- Dado usuário padrão
- Quando informar senha incorreta
- Então acesso é recusado
- Automação: `cypress/e2e/autenticacao.cy.js`

## CT004 — Acesso sem sessão
- Dado visitante
- Quando abrir catálogo diretamente
- Então retorna ao login
- Automação: `cypress/e2e/autenticacao.cy.js`

## CT005 — Logout
- Dado usuário autenticado
- Quando sair e tentar acessar catálogo
- Então acesso é recusado
- Automação: `cypress/e2e/autenticacao.cy.js`

## CT006 — Ordenação por menor preço
- Dado catálogo aberto
- Quando ordenar por preço crescente
- Então preços ficam em ordem crescente
- Automação: `cypress/e2e/catalogo.cy.js`

## CT007 — Ordenação por maior preço
- Dado catálogo aberto
- Quando ordenar por preço decrescente
- Então preços ficam em ordem decrescente
- Automação: `cypress/e2e/catalogo.cy.js`

## CT008 — Detalhe consistente
- Dado catálogo aberto
- Quando abrir detalhe da mochila
- Então nome e preço correspondem ao catálogo
- Automação: `cypress/e2e/catalogo.cy.js`

## CT009 — Adicionar produto
- Dado catálogo aberto
- Quando adicionar mochila
- Então contador e produto correspondem
- Automação: `cypress/e2e/carrinho.cy.js`

## CT010 — Adicionar dois produtos
- Dado catálogo aberto
- Quando adicionar mochila e luz
- Então carrinho contém ambos
- Automação: `cypress/e2e/carrinho.cy.js`

## CT011 — Remover produto
- Dado carrinho com dois produtos
- Quando remover mochila
- Então somente luz permanece
- Automação: `cypress/e2e/carrinho.cy.js`

## CT012 — Persistência na navegação
- Dado carrinho com mochila
- Quando voltar ao catálogo e reabrir carrinho
- Então mochila permanece
- Automação: `cypress/e2e/carrinho.cy.js`

## CT013 — Nome obrigatório
- Dado checkout iniciado
- Quando continuar sem nome
- Então erro de nome obrigatório
- Automação: `cypress/e2e/checkout.cy.js`

## CT014 — Sobrenome obrigatório
- Dado checkout iniciado
- Quando continuar sem sobrenome
- Então erro de sobrenome obrigatório
- Automação: `cypress/e2e/checkout.cy.js`

## CT015 — CEP obrigatório
- Dado checkout iniciado
- Quando continuar sem CEP
- Então erro de CEP obrigatório
- Automação: `cypress/e2e/checkout.cy.js`

## CT016 — Cancelamento
- Dado checkout iniciado
- Quando cancelar preenchimento
- Então retorna ao carrinho com produto
- Automação: `cypress/e2e/checkout.cy.js`

## CT017 — Consistência do pedido
- Dado catálogo com dois produtos selecionados
- Quando avançar ao resumo
- Então nomes, preços, subtotal e total correspondem
- Automação: `cypress/e2e/checkout.cy.js`

## CT018 — Compra completa
- Dado usuário autenticado
- Quando adicionar produto e finalizar pedido
- Então confirmação de compra é exibida
- Automação: `cypress/e2e/checkout.cy.js`
