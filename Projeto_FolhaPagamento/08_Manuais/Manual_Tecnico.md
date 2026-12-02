# Manual Técnico

## Componentes

- `frontend/`: interface estática.
- `backend/app.js`: configuração Express; `backend/index.js`: processo HTTP.
- `backend/controller/`: adaptação entre HTTP e domínio.
- `backend/regraNegocios.js`: validação, cálculos e resumo.
- `backend/repository/`: acesso parametrizado a PostgreSQL.
- `Projeto_FolhaPagamento/06_Banco_Dados/`: schema e seed canônicos.
- `test/`: testes unitários, integração, fixtures e helpers.

## Ambiente

Copie `.env.example` para `.env` para desenvolvimento. Testes carregam
`.env.test`; a conexão efetiva é validada para exigir sufixo `_test`.
Não use dados reais em fixtures nem execute `db:test:reset` contra host remoto.

## Operação do banco

- Desenvolvimento: `npm run db:init`.
- Teste: `npm run db:test:reset`, depois `npm run db:test:init`.
- Schema: `Projeto_FolhaPagamento/06_Banco_Dados/schema.sql`.
- Seed: `Projeto_FolhaPagamento/06_Banco_Dados/seed.sql`.

## Verificação

`npm test` executa unitários; `npm run test:integration` requer o banco isolado;
`npm run test:cov` combina as suítes e exige 80% de linhas total e 90% em
`regraNegocios.js`. Resultados atuais e limitações estão em
`../10_Qualidade/Relatorio_Final_Qualidade.md`.
