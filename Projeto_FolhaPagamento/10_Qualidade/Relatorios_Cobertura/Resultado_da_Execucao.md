# Resultado da execução de cobertura

**Data:** 2026-12-01  
**Comando:** `npm run test:cov`  
**Estado:** falhou por pré-condição de ambiente; relatório parcial.

| Indicador | Resultado | Meta |
|---|---:|---:|
| Testes unitários | 17 aprovados | Todos |
| Arquivos/suítes de integração | 6 não iniciaram | Todos |
| Cobertura agregada incluída | 59,73% | 80% |
| `regraNegocios.js` | 98,2% | 90% |

As suítes de integração foram bloqueadas com erro PostgreSQL `3D000`, pois o
banco `paggoapp_test` não existe. A tentativa de criar o database retornou
`42501` (permissão negada para `CREATE DATABASE`). O Docker CLI não está
instalado neste ambiente.

Arquivos ao lado deste registro (`coverage-summary.json`, `lcov.info` e
`lcov-report/`) são os artefatos produzidos pela execução parcial. Eles não
comprovam a aprovação da meta de cobertura. Reexecutar após disponibilizar um
PostgreSQL de testes e substituir estes artefatos.
