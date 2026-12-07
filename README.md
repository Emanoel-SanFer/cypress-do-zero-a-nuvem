# 🌲 Cypress, do Zero à Nuvem

Projeto de automação de testes end-to-end (E2E) desenvolvido durante o curso **Cypress, do Zero à Nuvem**, ministrado por [Walmyr Filho](https://github.com/wlsf82) na escola **Talking About Testing**.

## 📋 Sobre o Projeto

O objetivo deste repositório é aplicar boas práticas de automação de testes web utilizando o framework Cypress, cobrindo desde a configuração inicial do ambiente até a execução de testes em pipelines de Integração Contínua (CI) e acompanhamento na nuvem.

### Principais tópicos praticados:
- Configuração de projeto Cypress do zero;
- Interação com elementos web (inputs, selects, checkboxes, radio buttons e upload de arquivos);
- Verificações e asserções de resultados esperados;
- Criação e reutilização de **Custom Commands**;
- Simulação de *viewport* para testes responsivos (mobile);
- Execução de testes em modo *headless*;
- Integração com **GitHub Actions** e **Cypress Cloud**.

---

## 🛠️ Pré-requisitos

Antes de começar, certifique-se de ter instalados em sua máquina (versões mínimas recomendadas):
- **Git** instalado e configurado
- **Node.js** (versão mínima `v20.13.1`)
- **npm** (versão mínima `10.8.1`)
- **IDE de desenvolvimento** (sugiro o **VS Code**)

> **Nota:** Este projeto foi desenvolvido e testado utilizando **Node.js `v26.13.1`** e **npm `11.20.1`**.

---

## 🚀 Instalação

1. Clone este repositório:
   ```bash
   git clone https://github.com/Emanoel-SanFer/cypress-do-zero-a-nuvem.git
   ```

2. Acesse a pasta do projeto:
   ```bash
   cd cypress-do-zero-a-nuvem           
   ```

3. Instale as dependências:
   ```bash
   npm install
   ```

---

## ▶️ Executando os Testes

Você pode rodar a suíte de testes utilizando os scripts configurados no `package.json`:

### Modo Interativo (Cypress App)
Abre a interface gráfica do Cypress em resolução desktop padrão:
```bash
npm run cy:open
```

### Modo Interativo Mobile (Viewport `370x660`)
Abre a interface gráfica do Cypress simulando um dispositivo móvel:
```bash
npm run cy:open:mobile
```

### Modo Headless (Terminal)
Executa todos os testes em segundo plano via linha de comando:
```bash
npm test
```

### Modo Headless Mobile (Viewport `370x660`)
Executa todos os testes em segundo plano simulando um dispositivo móvel:
```bash
npm run test:mobile
```

---

## 📁 Estrutura do Projeto

```text
├── .github/
│   └── workflows/
│       └── ci.yml               # Pipeline de Integração Contínua (GitHub Actions)
├── cypress/
│   ├── downloads/               # Arquivos baixados durante a execução dos testes
│   ├── e2e/                     # Arquivos de especificação de testes
│   │   ├── CAC-TAT.cy.js        # Testes da aplicação principal (CAC TAT)
│   │   └── privacyPolicy.cy.js  # Testes da página de política de privacidade
│   ├── fixtures/                # Massas de dados e arquivos estáticos para testes
│   └── support/                 # Comandos customizados (commands.js) e configurações globais (e2e.js)
├── lessons/                     # Instruções e exercícios das aulas do curso
├── src/                         # Código-fonte da aplicação web testada
├── .gitignore                   # Arquivos e pastas ignorados pelo Git
├── cypress.config.js            # Configurações principais do Cypress
├── LICENSE                      # Licença do projeto
├── package-lock.json            # Registro exato das versões das dependências
├── package.json                 # Dependências e scripts do projeto
└── README.md                    # Documentação do projeto
```

---

## ☁️ Integração Contínua e Cypress Cloud

Este repositório inclui configuração de pipeline para execução automatizada dos testes via **GitHub Actions**, com integração ao **Cypress Cloud** para acompanhamento de execuções e gravações/resultados na nuvem.

> **Nota:** Caso execute o pipeline em um fork ou conta própria, configure as variáveis/segredos necessários no repositório do GitHub conforme as instruções da aula.

---

## 📄 Licença

Este projeto segue os termos da licença **MIT**.

---

## 🙌 Agradecimentos

Agradecimentos a [Walmyr Filho](https://github.com/wlsf82) e à **Talking About Testing** pelo conteúdo do curso [Cypress, do Zero à Nuvem](https://github.com/wlsf82/cypress-do-zero-a-nuvem).

---

Feito por **Emanoel** 🎸🎤