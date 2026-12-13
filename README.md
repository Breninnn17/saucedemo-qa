
# SauceDemo - Quality Assurance | End-to-End Testing

Projeto de garantia de qualidade de um e-commerce, abrangendo estratégia de testes, validação de regras de negócio, planejamento de testes exploratórios, testes funcionais e automação End-to-End da jornada de compra.

O principal problema abordado é a consistência das informações durante as diferentes etapas de uma compra, considerando que divergências de preços, perda de produtos, cálculos incorretos e falhas no controle de acesso podem comprometer a experiência do usuário.

A estratégia busca validar não apenas o funcionamento individual das funcionalidades, mas também a continuidade das operações e a integridade dos dados entre catálogo, carrinho e checkout.

## Objetivo do projeto

Avaliar a qualidade das funcionalidades relacionadas à jornada de compra, verificando se as operações realizadas pelo usuário produzem os resultados esperados e preservam a consistência das informações.

O projeto busca demonstrar competências em:

- Planejamento e estratégia de testes;
- Seleção de cenários relevantes;
- Validação de regras de negócio;
- Testes funcionais;
- Testes End-to-End (E2E);
- Testes positivos e negativos;
- Controle de acesso e gerenciamento de sessão;
- Consistência e integridade de dados;
- Validação de cálculos financeiros;
- Planejamento de testes exploratórios;
- Automação de testes Web;
- Prevenção de regressões;
- Documentação de defeitos.

## Sistema testado

**Swag Labs - SauceDemo**

https://www.saucedemo.com/

Aplicação de demonstração de um e-commerce que disponibiliza funcionalidades de autenticação, catálogo de produtos, gerenciamento de carrinho e finalização de compras.

A plataforma também disponibiliza diferentes perfis de usuário, permitindo planejar investigações relacionadas a comportamentos inconsistentes, restrições de acesso e desempenho percebido.

O ambiente é destinado à demonstração e não realiza pagamentos ou transações financeiras reais.

## Escopo dos testes

| Funcionalidade | Objetivo da validação |
|---|---|
| Autenticação | Validar credenciais e restrições de acesso |
| Gerenciamento de sessão | Verificar acesso a páginas protegidas e encerramento da sessão |
| Catálogo | Validar ordenação e consistência das informações dos produtos |
| Carrinho | Validar inclusão, remoção e persistência dos produtos durante a navegação |
| Checkout | Validar campos obrigatórios e continuidade da compra |
| Resumo do pedido | Validar produtos, preços, subtotal e total |
| Finalização da compra | Verificar a confirmação do pedido |

O escopo foi definido considerando funcionalidades diretamente relacionadas à jornada de compra e à confiabilidade das informações apresentadas ao usuário.

Não fazem parte do escopo:

- Processamento de pagamentos reais;
- Integrações com serviços financeiros;
- Testes de carga e estresse;
- Testes de API de negócio;
- Validação independente da alíquota de impostos;
- Validação de todos os perfis disponíveis na plataforma.

## Estratégia de testes

A estratégia foi elaborada considerando os comportamentos esperados da aplicação, as possíveis ações do usuário e as informações compartilhadas entre as diferentes etapas da compra.

As abordagens contempladas incluem:

- Testes funcionais;
- Testes End-to-End;
- Testes positivos e negativos;
- Particionamento de equivalência;
- Validação de campos obrigatórios;
- Validação de regras de negócio;
- Validação de mudanças de estado;
- Testes de autenticação e sessão;
- Validação de consistência de dados;
- Testes de regressão;
- Planejamento de testes exploratórios.

Os cenários positivos verificam se o usuário consegue realizar as operações esperadas.

Os cenários negativos avaliam o comportamento da aplicação diante de credenciais inválidas, restrições de acesso e ausência de informações obrigatórias.

Os cenários foram documentados utilizando BDD (Behavior Driven Development), seguindo a estrutura Dado, Quando e Então.

### Critérios para seleção dos cenários

A seleção considera:

- Relevância da funcionalidade para a jornada de compra;
- Possibilidade de inconsistência entre diferentes etapas;
- Impacto de informações incorretas para o usuário;
- Necessidade de validar regras de negócio;
- Potencial de regressão;
- Viabilidade e manutenção da automação.

Os testes isolados permitem verificar comportamentos específicos, enquanto os testes End-to-End complementam a cobertura validando a continuidade da jornada.

Cada teste foi estruturado para iniciar em um estado independente, reduzindo a dependência entre cenários.

## Pontos de atenção e possíveis impactos

Durante o planejamento, foram considerados comportamentos que poderiam comprometer a qualidade da aplicação.

| Possível falha | Impacto potencial |
|---|---|
| Acesso sem autenticação | Exposição de funcionalidades protegidas |
| Acesso de usuário bloqueado | Descumprimento das regras de acesso |
| Divergência de preços | Informações incorretas durante a compra |
| Perda de produtos durante a navegação | Interrupção da jornada de compra |
| Subtotal incorreto | Divergência nos valores do pedido |
| Total incorreto | Possibilidade de cobrança divergente em um sistema real |
| Avanço sem dados obrigatórios | Continuidade indevida do checkout |
| Ordenação incorreta | Dificuldade na localização de produtos |
| Ausência de confirmação | Incerteza sobre a conclusão da operação |

Esses pontos representam possibilidades consideradas durante o planejamento, não defeitos confirmados.

A identificação desses comportamentos orienta a seleção dos cenários e das validações automatizadas.

Não foi elaborada uma matriz formal de riscos neste projeto.

## Cobertura dos cenários

Foram elaborados 18 cenários funcionais em BDD, todos com implementação automatizada utilizando Cypress.

| Funcionalidade | BDD | Cypress |
|---|---:|---:|
| Autenticação e sessão | 5 | 5 |
| Catálogo | 3 | 3 |
| Carrinho | 4 | 4 |
| Checkout | 6 | 6 |
| **Total** | **18** | **18** |

### Autenticação e gerenciamento de sessão

- CT001 - Login com credenciais válidas;
- CT002 - Tentativa de acesso com usuário bloqueado;
- CT003 - Login com senha inválida;
- CT004 - Acesso a página protegida sem autenticação;
- CT005 - Encerramento e validação da sessão.

### Catálogo de produtos

- CT006 - Ordenação de produtos por menor preço;
- CT007 - Ordenação de produtos por maior preço;
- CT008 - Consistência das informações nos detalhes do produto.

### Gerenciamento do carrinho

- CT009 - Adição de produto ao carrinho;
- CT010 - Adição de múltiplos produtos;
- CT011 - Remoção de produto;
- CT012 - Persistência dos produtos durante a navegação.

### Checkout e finalização da compra

- CT013 - Avanço sem preenchimento do nome;
- CT014 - Avanço sem preenchimento do sobrenome;
- CT015 - Avanço sem preenchimento do CEP;
- CT016 - Cancelamento do checkout;
- CT017 - Consistência dos produtos, preços e valores do pedido;
- CT018 - Finalização da jornada de compra.

A documentação completa está disponível em:

[Cenários de testes BDD](docs/cenarios-de-testes.md)

## Validação End-to-End da jornada de compra

Um dos principais diferenciais deste projeto é a validação da continuidade das informações durante as diferentes etapas de uma compra.

O fluxo contempla:

1. Autenticação do usuário.
2. Seleção dos produtos no catálogo.
3. Captura das informações e preços.
4. Adição dos produtos ao carrinho.
5. Validação dos produtos selecionados.
6. Preenchimento das informações obrigatórias.
7. Validação do resumo do pedido.
8. Finalização da compra.
9. Verificação da confirmação.

O objetivo é verificar se as informações permanecem consistentes durante a operação.

Uma funcionalidade pode apresentar o comportamento esperado quando testada isoladamente e ainda assim apresentar inconsistências quando utilizada em conjunto com outras funcionalidades.

Por esse motivo, os testes End-to-End complementam as verificações individuais.

## Validação de regras de negócio

A estratégia considera regras relacionadas ao controle de acesso, à seleção de produtos e à continuidade da compra.

| Regra | Comportamento esperado |
|---|---|
| Controle de acesso | Usuários não autenticados não devem acessar páginas protegidas |
| Restrição de usuário | Usuários bloqueados não devem acessar o catálogo |
| Inclusão de produtos | Produtos selecionados devem ser apresentados no carrinho |
| Remoção de produtos | Produtos removidos não devem permanecer no carrinho |
| Persistência | A navegação não deve remover indevidamente os produtos selecionados |
| Campos obrigatórios | Informações ausentes devem impedir o avanço do checkout |
| Consistência de preços | Os valores dos produtos devem permanecer consistentes entre as etapas |
| Subtotal | Deve corresponder à soma dos produtos selecionados |
| Total | Deve corresponder ao subtotal acrescido do imposto apresentado |
| Finalização | A conclusão da compra deve apresentar uma confirmação |

Essas regras representam os comportamentos esperados considerados no planejamento dos testes e ainda precisam ser confirmadas durante a execução.

## Consistência de dados e validação de valores

A validação dos valores do pedido foi estruturada para evitar dependência de preços fixos diretamente no código.

Em vez de considerar que determinado produto sempre possui o mesmo preço, a automação utiliza os valores apresentados no catálogo como referência para as etapas seguintes.

Essa abordagem permite verificar:

- Consistência dos nomes dos produtos;
- Consistência dos preços;
- Presença dos produtos selecionados;
- Soma dos valores individuais;
- Subtotal apresentado;
- Total do pedido.

### Exemplo ilustrativo

| Informação | Valor |
|---|---:|
| Produto A | $29.99 |
| Produto B | $9.99 |
| Subtotal esperado | $39.98 |
| Imposto apresentado | $3.20 |
| Total esperado | $43.18 |

Os valores acima são ilustrativos e não representam resultados de execução.

A validação utiliza valores convertidos para centavos, reduzindo problemas de precisão relacionados às operações de ponto flutuante em JavaScript.

Exemplo ilustrativo:

```javascript
const produtos = [2999, 999];
const imposto = 320;

const subtotal = produtos.reduce(
  (total, preco) => total + preco,
  0
);

const totalEsperado = subtotal + imposto;

expect(subtotal).to.equal(3998);
expect(totalEsperado).to.equal(4318);
```

A estratégia verifica a consistência matemática do total utilizando o imposto apresentado pela aplicação.

Essa validação não comprova se a alíquota aplicada está correta, pois não existe uma regra de cálculo independente confirmada para esse escopo.

## Validação de ordenação

Os testes de ordenação verificam a sequência completa dos preços apresentados no catálogo.

Validar apenas o primeiro e o último produto não seria suficiente para identificar possíveis inconsistências nas posições intermediárias.

A estratégia compara a sequência apresentada pela aplicação com a sequência esperada após a ordenação dos valores.

Essa abordagem permite identificar produtos posicionados incorretamente, mesmo quando os extremos da lista estão corretos.

## Planejamento de testes exploratórios

A plataforma disponibiliza diferentes perfis de usuário que permitem investigar comportamentos específicos.

| Perfil | Objetivo |
|---|---|
| standard_user | Estabelecer uma referência de comportamento esperado |
| locked_out_user | Validar restrições de acesso |
| problem_user | Investigar possíveis inconsistências funcionais |
| performance_glitch_user | Investigar diferenças no tempo de resposta percebido |

Os perfis standard_user e locked_out_user fazem parte dos cenários automatizados.

Os perfis problem_user e performance_glitch_user foram considerados para investigação exploratória.

### Estratégia de investigação

A investigação proposta considera:

1. Executar uma operação utilizando o usuário padrão.
2. Registrar o comportamento apresentado.
3. Repetir a operação utilizando outro perfil.
4. Comparar os resultados.
5. Identificar possíveis inconsistências.
6. Investigar as condições de reprodução.
7. Coletar evidências.
8. Avaliar a necessidade de novos cenários de regressão.

A comparação entre perfis permite investigar diferenças relacionadas a informações, funcionalidades e comportamento da interface.

Comportamentos intencionais dos perfis de demonstração não devem ser automaticamente classificados como defeitos descobertos.

Não existe um SLA de desempenho definido para o projeto. Portanto, diferenças no tempo de resposta não representam, isoladamente, uma violação de requisito de desempenho.

A investigação exploratória permanece planejada e ainda não foi executada.

## Automação de testes

A automação Web foi desenvolvida utilizando Cypress e JavaScript, com foco na organização, reutilização, manutenção e prevenção de regressões.

A estrutura contempla:

- Page Object Model (POM);
- Organização dos testes por funcionalidade;
- Reutilização de ações comuns;
- Seletores baseados em atributos data-test;
- Validação de resultados esperados;
- Independência entre cenários;
- Captura dinâmica de informações;
- Validação de cálculos;
- Esperas automáticas do Cypress;
- Rastreabilidade entre cenários BDD e automação;
- Pipeline de integração contínua com GitHub Actions.

O Page Object Model foi aplicado de maneira simples, centralizando ações reutilizáveis sem adicionar abstrações desnecessárias.

### Decisões técnicas

| Decisão | Justificativa |
|---|---|
| Capturar preços dinamicamente | Evitar dependência de valores fixos |
| Realizar cálculos em centavos | Reduzir problemas de precisão numérica |
| Validar toda a sequência de preços | Identificar inconsistências na ordenação |
| Utilizar atributos data-test | Reduzir dependência da estrutura visual |
| Evitar esperas fixas | Reduzir fragilidade relacionada à sincronização |
| Manter testes independentes | Evitar dependência entre cenários |
| Utilizar Page Object simples | Facilitar manutenção sem complexidade excessiva |
| Combinar testes isolados e E2E | Ampliar a cobertura dos comportamentos selecionados |

A automação foi utilizada como parte da estratégia de qualidade, não como objetivo isolado do projeto.

## Prevenção de regressões

Os cenários automatizados foram selecionados considerando comportamentos que devem permanecer consistentes após alterações na aplicação.

Entre os principais pontos estão:

- Controle de acesso;
- Encerramento da sessão;
- Ordenação de produtos;
- Consistência das informações do catálogo;
- Inclusão e remoção de produtos;
- Persistência do carrinho durante a navegação;
- Validação de campos obrigatórios;
- Consistência dos valores do pedido;
- Finalização da compra.

A repetição dessas verificações pode contribuir para identificar regressões introduzidas durante alterações no sistema.

A efetividade da suíte ainda precisa ser comprovada durante a execução dos testes.

## Tecnologias e ferramentas

| Ferramenta | Finalidade |
|---|---|
| Cypress | Automação de testes Web |
| JavaScript | Desenvolvimento dos testes automatizados |
| BDD | Documentação dos cenários |
| Page Object Model | Organização e reutilização de código |
| Node.js | Ambiente de execução |
| Git | Controle de versionamento |
| GitHub | Versionamento e documentação |
| GitHub Actions | Integração contínua |

### Decisão sobre testes de API

Não foram incluídos testes utilizando Postman, pois não existe um contrato de API de negócio confirmado para as funcionalidades selecionadas.

A inclusão de ferramentas deve estar relacionada às necessidades do projeto e aos objetivos da estratégia de testes.

Neste projeto, o foco está na validação funcional, nas regras de negócio e na jornada End-to-End do usuário.

## Bugs encontrados

Até o momento, não existem defeitos confirmados, pois os testes ainda não foram executados na aplicação.

Foi elaborado um modelo de registro de defeitos contemplando:

- Identificador do defeito;
- Título e descrição;
- Cenário relacionado;
- Ambiente de execução;
- Passos para reprodução;
- Resultado esperado;
- Resultado obtido;
- Severidade;
- Prioridade;
- Impacto no usuário;
- Evidências.

A classificação dos defeitos deverá considerar o comportamento observado, a possibilidade de reprodução e o impacto causado pela falha.

Em um e-commerce real, inconsistências relacionadas aos valores do pedido podem representar impactos financeiros e comprometer a confiança do consumidor.

A investigação deverá diferenciar defeitos reais, comportamentos intencionais da plataforma e falhas na implementação da automação.

[Registro de bugs](docs/registro-de-bugs.md)

## Estrutura do projeto

- [Plano de testes](docs/plano-de-testes.md)
- [Cenários de testes BDD](docs/cenarios-de-testes.md)
- [Registro de bugs](docs/registro-de-bugs.md)
- `cypress/e2e`: testes automatizados;
- `cypress/pages`: Page Object;
- `cypress/support`: configurações de suporte;
- `.github/workflows`: pipeline de testes.

## Como executar o projeto

### Pré-requisitos

- Node.js 22;
- npm;
- Git.

### Clonar o repositório

```bash
git clone https://github.com/Breninnn17/saucedemo-qa.git
```

### Acessar o projeto

```bash
cd saucedemo-qa
```

### Instalar as dependências

```bash
npm install
```

Após a instalação, recomenda-se versionar o arquivo `package-lock.json` para permitir instalações reproduzíveis utilizando `npm ci`.

### Executar os testes automatizados

Executar todos os testes:

```bash
npm test
```

Abrir a interface do Cypress:

```bash
npm run teste:abrir
```

Executar utilizando o navegador Chrome:

```bash
npm run teste:chrome
```

### Executar pelo GitHub Actions

Acesse a aba Actions do repositório e acione manualmente o workflow de testes automatizados.

A pipeline está configurada para disponibilizar evidências das execuções quando existentes.

A execução manual evita disparos desnecessários contra o ambiente público de demonstração.

### Dados de teste

As credenciais utilizadas são disponibilizadas publicamente pela própria plataforma para fins de demonstração.

Utilize exclusivamente dados fictícios durante o preenchimento dos formulários.

## Resultados e indicadores

| Indicador | Resultado |
|---|---:|
| Cenários funcionais documentados | 18 |
| Cenários automatizados com Cypress | 18 |
| Funcionalidades principais cobertas | 4 |
| Perfis de usuário considerados | 4 |
| Perfis contemplados na automação | 2 |
| Perfis considerados para exploração | 2 |
| Cobertura de automação dos cenários BDD | 100% |
| Testes executados | 0 |
| Defeitos confirmados | 0 |

A cobertura de automação representa a proporção dos cenários BDD que possuem implementação automatizada, não a cobertura total da aplicação.

Ainda não existem indicadores de aprovação, reprovação ou estabilidade dos testes automatizados.

## Limitações do projeto

- Os testes ainda não foram executados.
- Os seletores precisam ser validados em execução.
- As regras de negócio esperadas precisam ser confirmadas.
- A pipeline ainda precisa ser validada.
- Os testes exploratórios permanecem planejados.
- Não existem evidências de execução.
- Não existem defeitos confirmados.
- Não foram realizados testes de API.
- Não foram realizados testes de desempenho.
- Não existe processamento de pagamentos reais.
- A correção da alíquota de impostos não foi validada de forma independente.
- Alterações no ambiente público podem afetar a automação.

## Status do projeto

- [x] Planejamento e estratégia de testes
- [x] Definição do escopo
- [x] Identificação de pontos de atenção
- [x] Seleção dos cenários funcionais
- [x] Documentação de 18 cenários BDD
- [x] Implementação de 18 cenários Cypress
- [x] Implementação da validação dinâmica de preços
- [x] Implementação da validação dos valores do pedido
- [x] Implementação da jornada End-to-End
- [x] Organização da automação com Page Object
- [x] Planejamento de investigação exploratória
- [x] Modelo de registro de defeitos
- [x] Configuração do GitHub Actions

      
## Conclusão

O projeto demonstra uma abordagem de qualidade de software que considera planejamento, seleção de cenários, validação de regras de negócio, consistência de dados e prevenção de regressões.

O principal diferencial está na validação da jornada completa de compra, considerando a continuidade das informações entre catálogo, carrinho e checkout.

A estratégia busca verificar não apenas se as funcionalidades operam individualmente, mas também se os dados permanecem consistentes durante toda a operação.

A automação é utilizada como parte do processo de qualidade, contribuindo para a repetibilidade das validações e para a identificação de possíveis regressões.

## Autor

**Breno Neves**

Analista de Qualidade de Software (QA)

GitHub: https://github.com/Breninnn17
