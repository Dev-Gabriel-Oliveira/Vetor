# Vetor 💰

**Vetor** é um projeto de dashboard financeiro desenvolvido para facilitar o acompanhamento e a visualização da saúde financeira de um negócio.

A proposta é oferecer uma interface moderna, intuitiva e responsiva, reunindo indicadores financeiros e gráficos em um único ambiente.

## 🖥️ Preview

### Dashboard
![Dashboard do Vetor](src/assets/screenshots/Dashboard.png)

### Movimentações 
![Página de movimentações](src/assets/screenshots/Movimentacoes.png)

### Relatórios
![Página de relatórios](src/assets/screenshots/Relatorios.png)

### Configurações
![Página de configurações](src/assets/screenshots/Configuracoes.png)

## ✨ Funcionalidades

- **Dashboard**: indicadores financeiros dinâmicos (saldo total, receitas, despesas, lucro líquido e margem), resumo financeiro do mês, gráficos de fluxo de caixa e receitas x despesas (últimos 12 meses) e lista das últimas movimentações.
- **Movimentações**: cadastro, edição e exclusão de lançamentos com modais customizados (incluindo confirmação ao excluir), filtros combinados (pesquisa, período predefinido ou personalizado, categoria, tipo e ordenação), paginação e indicadores do período filtrado.
- **Relatórios**: análise financeira por período com comparação percentual em relação ao período anterior, gráfico de resumo financeiro, gráfico de rosca por categoria, ranking das maiores despesas e comparativo mensal (últimos 6 meses).
- **Configurações**: salvamento de dados da empresa (com máscaras automáticas de CNPJ e telefone) e edição inline do nome do usuário com atualização automática das iniciais no avatar.
- **Persistência local**: armazenamento dos dados no navegador utilizando `localStorage`.
- **Experiência**: formatação de valores em Real brasileiro (BRL), gráficos interativos com Chart.js e interface responsiva para diferentes tamanhos de tela.

## 🚀 Tecnologias

### Atualmente utilizadas
- **HTML5** — estrutura da aplicação.
- **CSS3** — estilização e responsividade.
- **JavaScript** — lógica e interatividade.
- **Chart.js** — construção dos gráficos.
- **Lucide** — biblioteca de ícones.

### Tecnologias planejadas
- **TypeScript** — tipagem e organização do código.
- **Node.js** — desenvolvimento do backend.
- **PostgreSQL** — gerenciamento do banco de dados.
- **React** — evolução da interface frontend.
- **APIs REST** — comunicação entre frontend e backend.

## 🗺️ Roadmap do projeto

O Vetor está em desenvolvimento e será evoluído gradualmente de uma aplicação frontend para um sistema Full Stack.

- [x] Construção da interface inicial e navegação entre páginas.
- [x] Dashboard com indicadores financeiros e gráficos dinâmicos (Chart.js).
- [x] Responsividade das telas.
- [x] Gerenciamento completo de movimentações (CRUD, filtros combinados, ordenação e paginação).
- [x] Página de relatórios financeiros com filtros por período e gráficos interativos.
- [x] Persistência local de dados no navegador (`localStorage`).
- [x] Configurações iniciais no frontend (dados da empresa e nome do usuário).
- [ ] Preferências do sistema e gerenciamento dinâmico de categorias.
- [ ] Evolução do código JavaScript para TypeScript.
- [ ] Desenvolvimento do backend com Node.js.
- [ ] Criação de APIs REST para gerenciamento financeiro.
- [ ] Integração com PostgreSQL.
- [ ] Evolução do frontend com React.
- [ ] Implementação de autenticação de usuários.
- [ ] Persistência e gerenciamento completo dos dados no servidor.

## 🎯 Objetivo

Construir uma aplicação de gestão financeira que permita acompanhar receitas, despesas, saldo e resultados de um negócio.

O projeto também faz parte da minha jornada de aprendizado em desenvolvimento Full Stack, sendo desenvolvido por etapas, aplicando na prática conceitos de frontend, backend, banco de dados e arquitetura de software.

## 📁 Estrutura do projeto

```text
Controle-De-Gastos/
│
├── index.html
│
├── pages/
│   ├── movimentacoes.html
│   ├── relatorios.html
│   └── configuracoes.html
│
├── src/
│   └── assets/
│       ├── css/
│       │   ├── style.css
│       │   ├── movimentacoes.css
│       │   ├── relatorios.css
│       │   └── configuracoes.css
│       │
│       ├── js/
│       │   ├── script.js
│       │   ├── dados.js
│       │   ├── dashboard.js
│       │   ├── graficos.js
│       │   ├── movimentacoes.js
│       │   ├── relatorios.js
│       │   └── configuracoes.js
│       │
│       └── img/
│           └── logo.ico
│
└── README.md
```

## ⚙️ Como executar o projeto

Atualmente, o projeto utiliza HTML, CSS e JavaScript puro, sem necessidade de instalação de dependências.

1. Clone o repositório:

```bash
git clone https://github.com/Dev-Gabriel-Oliveira/Vetor.git
```

2. Entre na pasta do projeto:

```bash
cd Vetor
```

3. Abra o arquivo `index.html` no navegador.

Você também pode utilizar a extensão **Live Server** do Visual Studio Code para executar o projeto durante o desenvolvimento.

## 🔮 Próximos passos

- Concluir preferências do sistema (moeda padrão e notificações) e gerenciamento dinâmico de categorias em Configurações.
- Evoluir o código JavaScript para TypeScript.
- Desenvolver uma API REST com Node.js para integração com o sistema.
- Integrar banco de dados PostgreSQL.
- Implementar autenticação e gerenciamento real de conta de usuários.
- Evoluir a aplicação para uma arquitetura Full Stack com React.

## 👨‍💻 Desenvolvedor

Desenvolvido por **Gabriel Oliveira**.

[GitHub](https://github.com/Dev-Gabriel-Oliveira)

---

*Projeto em desenvolvimento.*
