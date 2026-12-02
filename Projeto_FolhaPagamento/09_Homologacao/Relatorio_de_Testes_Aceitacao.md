# Relatório de Testes e Aceitação

**Data da execução:** 2026-12-01
**Resultado automatizado:** aprovado; homologação com ressalvas.

## Execução automatizada

| Verificação | Resultado |
|---|---:|
| Testes unitários | 17/17 aprovados |
| Testes de integração | 11/11 aprovados |
| Total (`npm run test:cov`) | 28/28 aprovados |
| Cobertura de linhas do backend | 90,04% (mínimo: 80%) |
| Cobertura de `regraNegocios.js` | 100% (mínimo: 90%) |
| Branches | 80,59% |
| Funções | 96,42% |
| ESLint (`npm run lint`) | Aprovado, sem erros |

## Situação dos 32 casos de teste

| Situação | Casos |
|---|---|
| Aprovados (25) | CT001–CT010, CT014–CT017, CT019–CT026, CT029, CT030 e CT032 |
| Parciais (3) | CT012, CT013 e CT018 |
| Pendentes (3) | CT011, CT027 e CT031 |
| Documentado (1) | CT028 |

CT028 possui registro do experimento e da regressão. Os casos manuais pendentes
e parciais devem ser concluídos antes de remover as ressalvas da homologação.

## Evidências

As saídas integrais de `npm run test:cov` e `npm run lint` estão em
`../04_Testes/Evidencias/`. Os relatórios textuais, LCOV, HTML e JSON estão em
`../10_Qualidade/Relatorios_Cobertura/`.
