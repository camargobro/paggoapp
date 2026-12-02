# Evidências de teste

## Execuções automatizadas — 2026-12-01

- `saida-test-cov.txt`: saída integral de `npm run test:cov`; 28/28 testes
  aprovados, cobertura backend de 90,04% e `regraNegocios.js` em 100%.
- `saida-lint.txt`: saída de `npm run lint`; aprovado sem erros.
- Relatórios text/HTML, LCOV e JSON de cobertura:
  `../../10_Qualidade/Relatorios_Cobertura/`.
- Evidência do experimento CT028:
  `../../../test/evidence/ct028-regressao.txt`; patch em
  `../../../test/evidence/ct028-horista.patch`.

As execuções automatizadas não substituem as evidências manuais de CT011,
CT012, CT013, CT018, CT027 e CT031; consultar a matriz de casos de teste.
