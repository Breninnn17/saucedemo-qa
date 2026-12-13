# Plano de testes
## Objetivo
Verificar a jornada de compra simulada, preservando produtos, preços e valores entre etapas.
## Estratégia
Executar primeiro autenticação como pré-condição, depois catálogo, carrinho e checkout. Usar testes independentes, dados fictícios, cenários positivos e negativos e comparação de valores em centavos. A taxa de imposto não é presumida: verifica-se a soma exibida.
## Escopo
18 cenários Web documentados. API, pagamento real, desempenho quantitativo e segurança aprofundada fora do escopo.
## Exploração planejada
Comparar o fluxo padrão com problem_user e performance_glitch_user, registrando diferenças e condições sem presumir defeitos ou SLA. Não automatizar expectativas de falhas intencionais.
## Critério de saída
Executar cenários, investigar falhas, registrar evidências e comunicar limitações. Nenhuma execução realizada.
