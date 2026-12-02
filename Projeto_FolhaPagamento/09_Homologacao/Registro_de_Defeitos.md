# Registro de Defeitos e Bloqueios

| ID | Descrição | Classificação | Estado |
|---|---|---|---|
| BUG001 | Banco `paggoapp_test` não existe no PostgreSQL local; a role `paggo` não tem permissão para criá-lo. | Bloqueio de ambiente, não defeito funcional confirmado | Aberto |

Não foram registrados defeitos funcionais confirmados nesta execução. Os casos
que não chegaram a executar devem permanecer como bloqueados, não como aprovados.

## Ação para BUG001

Um administrador PostgreSQL deve criar `paggoapp_test` com proprietário `paggo`,
ou deve ser disponibilizado Docker/PostgreSQL 15. Depois, executar
`npm run db:test:init` e repetir `npm run test:cov`.
