# SauceDemo - Quality Assurance | End-to-End Testing

Projeto de garantia de qualidade de um e-commerce de demonstração, com foco na continuidade da jornada de compra e na consistência de produtos e valores entre catálogo, carrinho e checkout.

## Objetivo
Verificar se as operações preservam as informações selecionadas pelo usuário e se entradas inválidas impedem o avanço indevido. Demonstrar decisões de cobertura, validação de regras e prevenção de regressões.

## Sistema testado
[Swag Labs — SauceDemo](https://www.saucedemo.com/). Ambiente de demonstração, sem pagamento real.

## Escopo e cobertura
| Área | BDD | Cypress |
|---|---:|---:|
| Autenticação e sessão | 5 | 5 |
| Catálogo | 3 | 3 |
| Carrinho | 4 | 4 |
| Checkout | 6 | 6 |
| Total | 18 | 18 |

## Estratégia de testes
Combinar cenários positivos e negativos, testes de sessão, ordenação, persistência na navegação e validação de campos obrigatórios. Cada teste começa em estado independente. O fluxo completo complementa as verificações isoladas.

## Pontos de atenção
Preços divergentes, produtos perdidos durante navegação, totais incorretos, acesso sem sessão e avanço com dados obrigatórios ausentes são possibilidades consideradas no planejamento, não defeitos confirmados. Não foi criada matriz de riscos.

## Decisões de automação
- Comparar preços capturados no catálogo com o resumo do pedido, sem fixar valores de produtos.
- Calcular subtotal e total em centavos para evitar imprecisão de ponto flutuante.
- Verificar subtotal mais imposto exibido; a correção da alíquota não é comprovada.
- Validar ordenação de todos os preços, não apenas primeiro e último.
- Usar seletores data-test e esperas automáticas do Cypress.
- Reutilizar ações comuns em um Page Object simples.

## Investigação exploratória
Comparar o comportamento do usuário padrão com os perfis problem_user e performance_glitch_user. Registrar diferenças, condições e evidências antes de classificar falhas. A exploração está planejada, não executada. Não há SLA definido para desempenho.

## Ferramentas
Cypress, JavaScript, Node.js, Git e GitHub Actions. BDD para documentação. Não foi incluído Postman: o escopo não dispõe de contrato de API de negócio confirmado.

## Documentação
- [Plano de testes](docs/plano-de-testes.md)
- [Cenários BDD](docs/cenarios-de-testes.md)
- [Registro de bugs](docs/registro-de-bugs.md)
- `cypress/e2e`: testes por funcionalidade.
- `cypress/pages`: ações reutilizáveis.
- `.github/workflows`: pipeline manual.

## Como executar
Node.js 22 e npm.
```bash
git clone https://github.com/Breninnn17/saucedemo-qa.git
cd saucedemo-qa
npm install
npm test
```
Use `npm run teste:abrir` para interface visual ou `npm run teste:chrome` para Chrome instalado. Gere e versione o lockfile após instalação. A pipeline é acionada manualmente na aba Actions e disponibiliza evidências quando existentes. As credenciais usadas são públicas de demonstração; não utilize dados pessoais.

## Bugs encontrados
Nenhum confirmado. O modelo de registro inclui reprodução, resultados, severidade, prioridade, impacto e evidências. Comportamentos intencionais dos perfis de demonstração não devem ser automaticamente tratados como defeitos.

## Resultados e limitações
| Indicador | Quantidade |
|---|---:|
| Cenários BDD | 18 |
| Implementações Cypress | 18 |
| Testes executados | 0 |
| Defeitos confirmados | 0 |

100% dos cenários BDD possuem implementação, não cobertura total da aplicação. Seletores, expectativas e pipeline ainda precisam ser validados em execução. Não há taxa de aprovação nem evidências. API, pagamento real e validação independente da alíquota estão fora do escopo.

## Autor
Breno Neves — Analista de Qualidade de Software (QA)
