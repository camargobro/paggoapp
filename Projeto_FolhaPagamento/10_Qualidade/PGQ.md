# Plano de Gestão da Qualidade (PGQ)

## Objetivo

Definir controles verificáveis para manter a aplicação consistente e impedir
que testes afetem dados de desenvolvimento.

## Controles e indicadores

| Controle | Indicador / meta | Evidência |
|---|---|---|
| Regras de negócio | Cobertura de linhas ≥ 90% | `npm run test:cov` |
| Backend | Cobertura de linhas ≥ 80% | `.c8rc.json` e `scripts/checkCoverage.js` |
| Código | ESLint sem erros | `npm run lint` |
| Unitários | Todos os cenários aprovados | `npm test` |
| Integração | Todos os casos aprovados com PostgreSQL isolado | `npm run test:integration` |
| Segurança de dados | Conexão real termina em `_test` antes de limpar | `test/helpers/db.js` |
| Regressão | CI executa lint, unitários, integração e cobertura | `.github/workflows/ci.yml` |

## Fluxo de qualidade

1. Revisar requisito e critério de aceitação.
2. Implementar alteração pequena e coberta por teste.
3. Executar unitários e lint localmente.
4. Executar integração e cobertura em PostgreSQL de teste.
5. Registrar resultado, falhas e evidências antes de homologar.

## Gestão de não conformidades

Registrar defeito confirmado ou bloqueio de ambiente separadamente. Repetir
testes após correção e não alterar limiares para acomodar execução incompleta.
Toda aprovação deve se referir a saída efetivamente observada.
