# Ata de Revisão Técnica

**Data:** 2026-12-01  
**Formato:** registro técnico assíncrono  
**Participantes:** não informados; preencher pela equipe.

## Itens revisados

- Separação entre configuração Express e início do servidor.
- Validação de negócio e constraints no PostgreSQL.
- Isolamento do banco de teste e execução sequencial de integração.
- Scripts npm, ESLint, cobertura e CI.
- Documentação e rastreabilidade dos casos de teste.

## Decisões / pendências

1. O limite de cobertura de linhas do backend foi elevado a 80%.
2. O limite específico de `regraNegocios.js` permanece 90%.
3. A cobertura integral não foi aprovada: faltou `paggoapp_test`.
4. Docker CLI não está disponível nesta estação; a role `paggo` não pode criar
   databases no PostgreSQL local.
5. Reexecutar CI/cobertura após resolver o bloqueio; completar revisão de UI e
   registrar participantes e aprovação nominal.
