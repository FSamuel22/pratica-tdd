# Prática de TDD — TypeScript + Vitest

**Aluno:** [INFORME SEU NOME COMPLETO]  
**Disciplina:** [INFORME A DISCIPLINA]

Projeto com três funcionalidades desenvolvidas com testes automatizados usando TypeScript e Vitest.

## Requisitos

- Node.js 20 ou superior
- npm

## Instalação

```bash
npm install
```

## Executar os testes

```bash
npm test
```

Para executar os testes em modo de observação:

```bash
npm run test:watch
```

## Organização

```text
src/
  calculadora.ts
  descontos.ts
  frete.ts
tests/
  calculadora.test.ts
  descontos.test.ts
  frete.test.ts
package.json
package-lock.json
tsconfig.json
vitest.config.ts
README.md
```

## Regras implementadas

1. **Calculadora:** soma, subtração, multiplicação e divisão. Divisão por zero lança `Error` com a mensagem `Divisão por zero`.
2. **Descontos:** abaixo de R$ 100 não há desconto; de R$ 100 até menos de R$ 200 há 10%; a partir de R$ 200 há 20%. O valor final é arredondado para duas casas decimais.
3. **Frete:** abaixo de R$ 100 custa R$ 20; de R$ 100 até menos de R$ 200 custa R$ 10; a partir de R$ 200 é gratuito.

As funções de desconto e frete rejeitam valores negativos, conforme a condição de entrada não negativa definida no enunciado.

## Evidências do ciclo TDD

O histórico Git deve registrar, para cada funcionalidade, primeiro os testes (Red), depois a implementação (Green) e, quando pertinente, uma refatoração sem alteração do comportamento (Refactor). Uma sequência sugerida de mensagens de commit:

```text
TDD 01 - Red: adiciona testes da calculadora
TDD 01 - Green: implementa operações da calculadora
TDD 01 - Refactor: organiza validação da divisão
TDD 02 - Red: adiciona testes do sistema de descontos
TDD 02 - Green: implementa cálculo de descontos
TDD 02 - Refactor: simplifica seleção do percentual
TDD 03 - Red: adiciona testes do cálculo de frete
TDD 03 - Green: implementa cálculo do frete
TDD 03 - Refactor: simplifica regras de frete
```

> Para demonstrar o ciclo de forma fiel, execute `npm test` após adicionar os testes e antes de implementar cada funcionalidade, registrando a falha observada. Depois implemente até os testes passarem. Refatorações devem preservar os testes verdes; não é necessário inventar uma refatoração quando não houver melhoria útil.

## Publicação no GitHub

Crie um repositório público ou conceda acesso ao professor. Na pasta do projeto, execute:

```bash
git init
git add .
git commit -m "Entrega: prática de TDD com TypeScript e Vitest"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/pratica-tdd-typescript-vitest.git
git push -u origin main
```

Substitua `SEU-USUARIO` pelo seu usuário do GitHub e envie ao professor o endereço do repositório. Não inclua `node_modules`.
