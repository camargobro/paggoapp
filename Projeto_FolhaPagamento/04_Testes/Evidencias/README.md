# Evidências de teste

## Execuções registradas

- Relatórios text, LCOV, HTML e resumo JSON da última tentativa de cobertura
  estão em `../../10_Qualidade/Relatorios_Cobertura/`.
- A tentativa foi parcial: as suítes de integração pararam antes dos cenários,
  pois `paggoapp_test` não existe no servidor local.
- A regressão exploratória CT028 está em
  `../../../test/evidence/ct028-regressao.txt`; o diff está em
  `../../../test/evidence/ct028-horista.patch`.

Não usar estes relatórios parciais como comprovação de que o limite de 80% foi
atingido.
