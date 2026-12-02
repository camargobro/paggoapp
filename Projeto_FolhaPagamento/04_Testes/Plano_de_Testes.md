# Plano de Testes

## Objetivo e escopo

Verificar cálculos, validações, CRUD, API, persistência, constraints do banco e
interface. A suíte automatizada usa Node.js `node:test`; integração opera
exclusivamente em banco cujo nome termina em `_test`.

## Ambiente e dados

- Node.js 22 e dependências do projeto.
- PostgreSQL; banco isolado `paggoapp_test`, configurado em `.env.test`.
- M0: massa vazia; M3: três modalidades, total esperado R$ 9.500; M6: seis
  colaboradores, total esperado R$ 16.000.
- `golden-m3.json`: resultado de referência para folha M3.
- Comandos: `npm test`, `npm run test:integration`, `npm run test:cov` e
  `npm run lint`.

## Estratégia e critérios de saída

1. Executar testes unitários e lint.
2. Confirmar a proteção da conexão e executar integrações sequencialmente no
   banco de teste.
3. Executar cobertura combinada; exigir pelo menos 80% de linhas no backend e
   90% em `regraNegocios.js`.
4. Não considerar testes manuais concluídos sem evidência própria.
5. Registrar resultado, defeitos e ressalvas na matriz dos 32 CTs.

## Resultado registrado

Em 2026-12-01, `npm run test:cov` aprovou 28/28 testes (17 unitários e 11 de
integração), com 90,04% de cobertura de linhas do backend e 100% em
`regraNegocios.js`. `npm run lint` também foi aprovado. Permanecem pendentes ou
parciais CT011, CT012, CT013, CT018, CT027 e CT031.

## Segurança e riscos

Não apontar testes para o banco de desenvolvimento. BUG002–BUG004 e a conclusão
dos cenários manuais permanecem como ressalvas; consultar o Registro de
Defeitos e o Relatório de Testes e Aceitação.
