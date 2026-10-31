# PGATS - Automação Web 2026

Projeto de automação de testes E2E desenvolvido para o trabalho final da disciplina Automação de Testes na Camada de Interface (Web), utilizando Cypress para validar fluxos da aplicação [Automation Exercise](https://www.automationexercise.com).

## Tecnologias

- Node.js 20+
- Cypress 13
- cypress-mochawesome-reporter
- GitHub Actions

### Por que cada ferramenta foi usada

- **Cypress** centraliza navegação, interações, asserções e evidências visuais dos fluxos E2E.
- **Mochawesome** transforma os resultados de execução em um relatório HTML compartilhável.
- **Fixtures JSON** separa dados de teste do código dos cenários e facilita sua revisão.
- **GitHub Actions** executa a suíte em ambiente limpo e publica o relatório e os artefatos gerados.
- **Comandos customizados** concentram a geração de dados de teste reutilizáveis, como o e-mail único.

## Pré-requisitos

Antes de executar o projeto, instale:

- [Node.js](https://nodejs.org/) versão 20 ou superior
- [Git](https://git-scm.com/)

## Instalação

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/JulianaMalveira/pgats-automacao-web-2026.git
cd pgats-automacao-web-2026
npm ci
```

A pasta `node_modules` não deve ser enviada ao repositório e já está ignorada pelo arquivo `.gitignore`.

## Execução dos testes

Executar todos os testes em modo headless:

```bash
npm test
```

Ou diretamente com Cypress:

```bash
npx cypress run
```

Para executar somente os cenários do trabalho final:

```bash
npx cypress run --spec "cypress/e2e/trabalho_final.cy.js"
```

Abrir a interface gráfica do Cypress:

```bash
npx cypress open
```

Os testes utilizam como aplicação base a URL configurada em `cypress.config.js`:

```text
https://www.automationexercise.com
```

## Cenários automatizados

O arquivo principal de testes é `cypress/e2e/trabalho_final.cy.js` e contempla os seguintes casos:

| Caso | Cenário |
|---|---|
| 1 | Cadastro de usuário, criação da conta e exclusão |
| 2 | Login com e-mail e senha válidos |
| 3 | Login com credenciais inválidas |
| 4 | Logout de usuário |
| 5 | Tentativa de cadastro com e-mail já existente |
| 8 | Listagem de produtos e consulta dos detalhes do primeiro produto |
| 9 | Pesquisa de produtos pelo nome |
| 10 | Inscrição no newsletter |
| 15 | Realização de pedido após cadastro antes do checkout |
| 16 | Realização de pedido após login antes do checkout |

Os cenários usam dados centralizados em `cypress/fixtures/users.json` e e-mails únicos gerados pelo comando customizado `cy.uniqueEmail`. As contas criadas são removidas ao final dos testes ou pela limpeza executada após cada cenário.

## Arquitetura

O projeto adota módulos Page Object simplificados. As ações e seletores são centralizados por funcionalidade em `cypress/modules`:

```text
cypress/
├── e2e/
│   └── trabalho_final.cy.js
├── fixtures/
│   └── users.json
├── modules/
│   ├── cadastro/
│   ├── carrinho/
│   ├── login/
│   ├── produtos/
│   └── rodape/
└── support/
    ├── commands.js
    └── e2e.js
```

### Responsabilidades dos módulos

- `cadastro`: inicia e conclui o fluxo de cadastro.
- `login`: realiza login, logout, validações de autenticação e exclusão de conta.
- `produtos`: navega pela página de produtos, pesquisa itens e valida detalhes.
- `carrinho`: adiciona produtos, executa checkout e realiza pagamento.
- `rodape`: acessa o rodapé e valida a inscrição na newsletter.

O arquivo de suporte `cypress/support/commands.js` adiciona o comando `cy.uniqueEmail(prefixo)`, utilizado para criar endereços de e-mail exclusivos em cada execução.

## Relatórios e evidências

O projeto utiliza o Mochawesome para gerar relatórios HTML.

- Relatórios: `cypress/reports/`
- Capturas de tela: geradas automaticamente pelo Cypress em falhas
- Vídeos: `cypress/videos/`

Esses diretórios são ignorados pelo Git por serem artefatos gerados durante a execução.

## Configuração do Cypress

A configuração está em `cypress.config.js`.

- URL base: Automation Exercise
- Mudanças de arquivos não são monitoradas durante a execução
- Reporter: `cypress-mochawesome-reporter`
- Relatório: `cypress/reports`
- Falhas de JavaScript que não correspondam aos fluxos testados não são ignoradas automaticamente. Isso mantém o foco nas asserções do sistema e permite que erros da aplicação sejam investigados.

## Integração contínua

O workflow do GitHub Actions localizado em `.github/workflows/cypress.yml` executa os testes automaticamente em:

- Push para o repositório
- Pull requests
- Execução manual pelo GitHub Actions

O pipeline usa Node.js 20, instala as dependências com `npm ci`, executa o Cypress e publica relatórios, capturas de tela e vídeos como artefatos.

## Limpeza e entrega

Dependências e artefatos não fazem parte da entrega do código-fonte. Remova-os com os comandos abaixo quando necessário:

```bash
Remove-Item -Recurse -Force node_modules
```

No Git Bash ou Linux, use:

```bash
rm -rf node_modules
```

Para reinstalar as dependências, execute novamente:

```bash
npm install
```

## Estrutura de arquivos principais

```text
.
├── .github/workflows/cypress.yml
├── .gitignore
├── cypress.config.js
├── package.json
├── package-lock.json
├── cypress/
└── README.md
```

## Autora

Projeto desenvolvido por Juliana Malveira para a Pós Graduação em Automação de Testes de Software (PGATS).
