# Relatório Final de Qualidade

**Data da execução:** 2026-12-01
**Resultado:** critérios automatizados de qualidade aprovados; entrega
homologada com ressalvas.

## Indicadores

| Indicador | Resultado | Meta | Situação |
|---|---:|---:|---|
| Testes automatizados | 28/28 | 100% aprovados | Aprovado |
| Cobertura de linhas do backend | 90,04% | 80% | Aprovado |
| Cobertura de `regraNegocios.js` | 100% | 90% | Aprovado |
| Cobertura de branches | 80,59% | — | Informativo |
| Cobertura de funções | 96,42% | — | Informativo |
| ESLint | Sem erros | Sem erros | Aprovado |

Os 32 casos estão consolidados como 25 aprovados, 3 parciais (CT012, CT013 e
CT018), 3 pendentes (CT011, CT027 e CT031) e 1 documentado (CT028).

## Não conformidades e risco residual

BUG001 está corrigido: a execução completa usou o banco isolado
`paggoapp_test`. BUG002–BUG004 permanecem abertos e descritos no Registro de
Defeitos. Os casos manuais e parcialmente executados ainda requerem evidências
para que as ressalvas sejam removidas.

## Evidências

As saídas integrais dos comandos estão em `../04_Testes/Evidencias/`.
Relatórios text, LCOV, HTML e JSON atualizados estão em
`Relatorios_Cobertura/`; foram gerados pela execução que concluiu 28/28 testes.
