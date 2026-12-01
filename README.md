# Prática de TDD — TypeScript + Vitest

**Aluno:** Francisco Samuel Sousa Lima  
**Disciplina:** Engenharia de Software

Este projeto apresenta a implementação de três atividades práticas utilizando TypeScript e Vitest, aplicando a abordagem de Desenvolvimento Orientado a Testes (TDD).

## Requisitos

- Node.js 20 ou superior
- npm

## Instalação e execução

Para instalar as dependências do projeto, execute:

```bash
npm install
```

Para executar os testes automatizados:

```bash
npm test
```

## Estrutura do projeto

```text
pratica-tdd/
├── .github/
│   └── workflows/
│       └── tests.yml
├── src/
│   ├── calculadora.ts
│   ├── descontos.ts
│   └── frete.ts
├── tests/
│   ├── calculadora.test.ts
│   ├── descontos.test.ts
│   └── frete.test.ts
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── vitest.config.ts
```

## Funcionalidades implementadas

**1. Calculadora de operações**

Implementação das operações de soma, subtração, multiplicação e divisão, incluindo tratamento de erro para divisão por zero.

**2. Sistema de descontos**

Cálculo de descontos conforme o valor da compra:
- Abaixo de R$ 100: sem desconto.
- De R$ 100 até menos de R$ 200: 10% de desconto.
- A partir de R$ 200: 20% de desconto.

**3. Cálculo de frete**

Definição do valor do frete conforme o valor da compra:
- Abaixo de R$ 100: R$ 20 de frete.
- De R$ 100 até menos de R$ 200: R$ 10 de frete.
- A partir de R$ 200: frete gratuito.

As funcionalidades que recebem valores de compra consideram apenas números não negativos.

## Histórico de desenvolvimento

O desenvolvimento foi realizado utilizando o ciclo TDD, com a criação dos testes antes da implementação das funcionalidades.

- **Desafio 01:** testes e implementação da calculadora.
- **Desafio 02:** testes e implementação do sistema de descontos.
- **Desafio 03:** testes e implementação do cálculo de frete.

