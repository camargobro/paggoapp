# Plano de Testes

## Objetivo e escopo

Verificar cálculos, validações, CRUD, API, persistência, constraints do banco e
interface. A suíte automatizada usa Node.js `node:test`; integração requer
PostgreSQL e só pode operar em banco terminado por `_test`.

## Ambiente

- Node.js 22; dependências instaladas por `npm ci`.
- PostgreSQL 15 recomendado; database de teste `paggoapp_test`.
- Configuração `.env.test`, com proteção por `current_database()`.
- `npm test`, `npm run test:integration`, `npm run test:cov`, `npm run lint`.

## Massa

- M0: sem colaboradores.
- M3: um colaborador de cada modalidade, total esperado R$ 9.500.
- M6: seis colaboradores, total esperado R$ 16.000.
- `golden-m3.json`: resultado de referência da folha M3.

## Estratégia e critérios de saída

1. Executar unitários e lint.
2. Criar/confirmar `paggoapp_test`, inicializar schema e executar integração.
3. Executar `npm run test:cov`; exigir 80% de linhas do backend e 90% em
   `regraNegocios.js`.
4. Registrar falhas sem marcar cenários não executados como aprovados.

## Riscos

Sem database de teste, integração para na precondição de segurança e não gera
evidência funcional. O banco de desenvolvimento nunca é alternativa para
“destravar” testes.
