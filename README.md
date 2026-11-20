# Prática de TDD — TypeScript + Vitest

**Aluno:** Raphael Fernandes (confirme ou edite seu nome completo antes de entregar)  
**Disciplina:** [INFORME A DISCIPLINA]

Este repositório reúne os três desafios da atividade, implementados em TypeScript e testados com Vitest.

## Requisitos

- Node.js 20 ou superior
- npm (instalado junto com o Node.js)
- Git (para publicar o projeto)

## Instalar e executar

Abra um terminal nesta pasta e execute:

```bash
npm install
npm test
```

Para manter os testes em execução enquanto o código é alterado:

```bash
npm run test:watch
```

## Estrutura

```text
pratica-tdd/
├── .github/workflows/tests.yml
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

## Funcionalidades

1. **Calculadora:** soma, subtração, multiplicação e divisão. Divisão por zero lança um erro com a mensagem `Divisão por zero`.
2. **Descontos:** compras abaixo de R$ 100 não recebem desconto; de R$ 100 até menos de R$ 200 recebem 10%; a partir de R$ 200 recebem 20%. O resultado é arredondado para duas casas decimais.
3. **Frete:** compras abaixo de R$ 100 pagam R$ 20; de R$ 100 até menos de R$ 200 pagam R$ 10; a partir de R$ 200 têm frete gratuito.

As funções que recebem valores de compra rejeitam números negativos.

## Histórico do TDD

O histórico Git deste projeto registra os testes antes das respectivas implementações, em commits separados:

- TDD 01 — Red: testes da calculadora; Green: implementação.
- TDD 02 — Red: testes dos descontos; Green: implementação.
- TDD 03 — Red: testes do frete; Green: implementação.

Os commits Red representam a etapa em que os testes foram adicionados antes do código correspondente. Para demonstrar a execução observada de cada etapa, consulte os commits e, se solicitado pelo professor, execute os testes em cada revisão do histórico. Não foi criado commit de Refactor artificial: refatore somente quando houver uma melhoria real, preservando os testes.

## Integração contínua

O GitHub Actions está configurado em `.github/workflows/tests.yml`. Após publicar o repositório, o GitHub instalará as dependências e executará `npm test` a cada envio de código (push) e pull request. O resultado aparecerá na aba **Actions**.

## Publicar no GitHub

1. Entre em https://github.com/new e crie um repositório chamado `pratica-tdd-typescript-vitest`.
2. Deixe o repositório vazio (não marque para criar README, licença ou `.gitignore`, pois estes arquivos já estão neste projeto).
3. Abra o terminal dentro desta pasta e execute, substituindo `SEU-USUARIO` pelo seu usuário do GitHub:

```bash
git remote add origin https://github.com/SEU-USUARIO/pratica-tdd-typescript-vitest.git
git branch -M main
git push -u origin main
```

4. Abra a aba **Actions** no GitHub e confira a execução dos testes.
5. Envie ao professor o endereço `https://github.com/SEU-USUARIO/pratica-tdd-typescript-vitest` e confirme que ele consegue acessar o repositório. Se for privado, adicione o professor como colaborador.

**Importante:** não envie a pasta `node_modules`. Ela já está excluída pelo `.gitignore`.
