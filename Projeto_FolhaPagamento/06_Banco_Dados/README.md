# Banco de Dados

Banco de desenvolvimento: `paggoapp`. Banco isolado para testes: `paggoapp_test`.
`paggo` é o usuário PostgreSQL configurado no Compose, não o nome do database.

- `schema.sql`: tabela, tipos permitidos e constraints.
- `seed.sql`: massa inicial de desenvolvimento.
- `docker-compose.yml`: PostgreSQL 15 e criação inicial do banco de teste.

Para recriar o banco de teste, use `npm run db:test:reset`; o script restringe a
operação ao database exato `paggoapp_test` e host local. Para inicializar schema,
use `npm run db:test:init`. Nunca use o banco `paggoapp` nos testes.
