# Relatório de Testes e Aceitação

**Data da execução registrada:** 2026-12-01  
**Resultado geral:** não aprovado para homologação; validação incompleta.

| Verificação | Resultado |
|---|---|
| Testes unitários (`npm test`) | 17/17 aprovados |
| Lint (`npm run lint`) | Aprovado |
| Integração | 6 arquivos falharam na precondição; `paggoapp_test` ausente |
| Cobertura agregada reportada | 59,73%, abaixo de 80% |
| `regraNegocios.js` | 98,2%, acima de 90% |
| CT028 em regras de negócio | Regressão registrada: 19/19 unitários e lint aprovados |
| Navegadores / HAR / avaliadores externos | Pendentes |

Os arquivos LCOV, HTML e JSON da tentativa parcial estão em
`../10_Qualidade/Relatorios_Cobertura/`. A métrica não representa execução
completa da suíte de integração.

**Decisão:** homologação condicionada à criação do banco de teste, repetição
integral da cobertura e conclusão dos cenários manuais.
