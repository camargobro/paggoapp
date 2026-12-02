# Relatório Final de Qualidade

**Data:** 2026-12-01  
**Estado:** relatório de encerramento técnico parcial; entrega não aprovada.

## Resultado

- Meta configurada: 80% de cobertura de linhas do backend.
- Meta de `regraNegocios.js`: 90%, mantida.
- Última cobertura disponível: 59,73% agregado; regra de negócio em 98,2%.
- Unitários: 17/17 aprovados.
- Lint: aprovado.
- Integração: bloqueada antes da execução funcional, porque falta
  `paggoapp_test`.
- Requisito de cobertura global: **não atingido**.

## Risco e ação corretiva

O PostgreSQL local aceita conexão, mas a role `paggo` não tem privilégio
`CREATEDB`; `docker` também não está instalado nesta máquina. Um administrador
deve criar `paggoapp_test` com proprietário `paggo`, ou disponibilizar Docker
com PostgreSQL 15. Não se deve apontar testes para o database de desenvolvimento
chamado `paggo` ou `paggoapp`.

Após liberar o banco, executar:

```sh
npm run db:test:init
npm run test:cov
```

## Artefatos

`Relatorios_Cobertura/` contém os relatórios gerados pela tentativa que falhou
na precondição de banco. São evidência diagnóstica, não um relatório de
aprovação. Atualizar o pacote após executar a suíte completa.
