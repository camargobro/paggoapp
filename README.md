<div align="center">

# 💸 Paggo — Gestão de Colaboradores e Folha de Pagamento

Aplicação web desenvolvida para o gerenciamento eficiente de colaboradores e cálculo automatizado da folha de pagamento, com suporte a diferentes modalidades de remuneração.

</div>

---

## 📋 Sobre o projeto

O **Paggo** foi criado para facilitar a rotina de gestão de pessoal e a geração de folhas de pagamento. 

A aplicação permite cadastrar, consultar, editar e excluir colaboradores, além de calcular remunerações dinamicamente conforme o tipo de pagamento e apresentar relatórios consolidados com todos os valores.

---

## ✨ Funcionalidades

### 👥 Gestão de Colaboradores
- Cadastro completo de colaboradores.
- Consulta de registros cadastrados.
- Edição e exclusão de dados.
- Definição de matrícula, nome e salário-base.
- Seleção da modalidade de remuneração.
- Alerta de confirmação antes de excluir registros.

### 💰 Modalidades de Remuneração

| Modalidade | Descrição |
| :--- | :--- |
| **Padrão** | Remuneração baseada exclusivamente no salário-base. |
| **Comissionado** | Considera o salário-base somado às vendas realizadas e percentual de comissão. |
| **Produção** | Considera o salário-base somado à quantidade produzida multiplicada pelo valor por unidade. |

### 📊 Folha de Pagamento
- Geração de relatórios completos da folha.
- Totalização dos salários-base.
- Apuração de adicionais.
- Cálculo do valor total da folha.
- Detalhamento dos valores individuais por colaborador.
- Resumo agrupado por modalidade de remuneração.

### 🎨 Interface
- Página inicial intuitiva com atalhos para as principais funcionalidades.
- Formulários dinâmicos que se adaptam conforme a modalidade de remuneração escolhida.
- Tabelas organizadas para consulta de colaboradores e folha.
- Mensagens de feedback visuais para o usuário.

---

## 🛠️ Tecnologias Utilizadas

### Frontend
- **HTML5**
- **CSS3**
- **JavaScript ES Modules**

### Backend
- **Node.js**
- **Express.js**
- **API HTTP** com suporte a JSON
- **CORS**
- **PostgreSQL** (driver `pg`)

---

## 🏗️ Estrutura do Projeto

```text
paggoapp/
├── docker-compose.yml
├── package.json
├── .c8rc.json
├── .env.test
├── test/
│   ├── helpers/
│   ├── fixtures/
│   ├── unit/
│   └── integration/
├── Projeto_FolhaPagamento/
│   ├── 01_Requisitos/            # Visão e ERS
│   ├── 02_Analise/               # Diagramas UML
│   ├── 03_Projeto/               # Arquitetura e planejamento
│   ├── 04_Testes/                # Plano, CTs e evidências
│   ├── 05_Codigo_Fonte/          # Mapa do código executável na raiz
│   ├── 06_Banco_Dados/           # Schema e seed SQL
│   ├── 07_Executavel/             # Instruções de execução
│   ├── 08_Manuais/                # Manuais do usuário e técnico
│   ├── 09_Homologacao/            # Defeitos, revisão e aceite
│   ├── 10_Qualidade/              # PGQ e relatórios
│   └── 11_Apresentacao/           # Roteiro da apresentação
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   ├── logo.png
│   ├── logo-claro.png
│   └── favicon.png
├── backend/
│   ├── app.js                    # cria e configura o Express
│   ├── index.js
│   ├── db.js                      # conexão (Pool) com o PostgreSQL
│   ├── regraNegocios.js
│   ├── scripts/initDb.js          # npm run db:init
│   ├── repository/colaboradorRepository.js
│   ├── controller/
│   └── routes/
│
└── README.md
```

---

## 🚀 Como Executar o Projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) **22** e **npm**
- [Docker Compose](https://www.docker.com/) (recomendado para PostgreSQL 15)

### Passo a passo

1. **Clone o repositório**
   ```bash
   git clone https://github.com/camargobro/paggoapp.git
   cd paggoapp
   ```

2. **Suba o PostgreSQL** (com Docker)
   ```bash
   docker compose up -d
   ```
   O Compose cria `paggoapp` e `paggoapp_test`; testes automatizados usam somente o segundo.

3. **Configure as variáveis de ambiente**
   ```bash
   cp .env.example .env
   ```
   O conteúdo padrão já bate com o `docker-compose.yml`:
   ```
   PORT=3000
   DATABASE_URL=postgresql://paggo:paggo123@localhost:5432/paggoapp
   ```

4. **Instale as dependências e crie a tabela**
   ```bash
   npm install
   npm run db:init
   ```
   O `db:init` cria a tabela `colaboradores` e insere 6 colaboradores de exemplo.
   Para criar só a tabela, sem os exemplos: `npm run db:init -- --sem-seed`.

5. **Inicie o servidor**
   ```bash
   npm start
   ```

Acesse a aplicação em [http://localhost:3000](http://localhost:3000).

### Testes

Os testes unitários não precisam de PostgreSQL. Os testes de integração carregam
`.env.test`, verificam o nome do banco na conexão antes de qualquer limpeza e
executam em sequência. As massas M0, M3 e M6 restauram o banco antes dos cenários;
M3 totaliza R$ 9.500 e M6, R$ 16.000.

```bash
npm test
npm run lint

# Suba o PostgreSQL antes dos testes de integração e cobertura
docker compose up -d --wait
npm run test:integration
npm run test:cov

# Recria exclusivamente paggoapp_test
npm run db:test:reset
npm run db:test:init
```

O comando `db:test:reset` lê `.env.test` e só permite recriar `paggoapp_test`
em um host local. Nunca configure testes para apontar ao banco `paggoapp`.
O `test:cov` executa testes unitários e de integração e falha se a cobertura
de linhas do backend ficar abaixo de 80% ou a de `regraNegocios.js` abaixo de 90%.
Os relatórios text, LCOV e HTML ficam em `coverage/`. O GitHub Actions executa
lint, testes e cobertura em cada push e pull request.

Documentos acadêmicos, SQL, manuais e relatórios de qualidade estão em
`Projeto_FolhaPagamento/`; os comandos e o código executável permanecem na raiz
para manter compatibilidade com npm, Docker e CI.

---

## 🔌 API

O backend disponibiliza dois grupos principais de rotas:

| Prefixo | Descrição |
| :--- | :--- |
| `/colaboradores` | Operações relacionadas ao cadastro e gestão de colaboradores. |
| `/folha` | Operações relacionadas ao cálculo e relatórios da folha de pagamento. |

---

## 🧮 Regras de Remuneração

O sistema contempla três modalidades de cálculo:
1. **Padrão:** Utiliza o salário-base.
2. **Comissionado:** Utiliza o salário-base acrescido do valor das vendas e o percentual de comissão.
3. **Produção:** Utiliza o salário-base acrescido da quantidade produzida multiplicada pelo valor unitário.
