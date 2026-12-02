# Documento de Visão — Paggo

**Versão:** 1.0 (documentação de trabalho)  
**Data:** 2026-12-01  
**Estado:** baseado no comportamento atual do repositório; validar com o solicitante.

## 1. Objetivo

O Paggo é uma aplicação web para manter cadastros de colaboradores e calcular
folhas de pagamento com remuneração padrão, comissionada ou por produção.

## 2. Stakeholders

- Operador de RH/folha: cadastra e consulta colaboradores e valores calculados.
- Responsável técnico: configura a aplicação e mantém o banco PostgreSQL.
- Avaliador: verifica requisitos, casos de teste e evidências.

## 3. Escopo

Inclui CRUD de colaboradores, validação de dados, persistência PostgreSQL,
cálculo individual e coletivo da folha, resumo por modalidade e interface web.

Não inclui autenticação/autorização, integração bancária, cálculo de impostos,
exportação contábil nem implantação em produção; esses itens não foram
especificados nem observados na implementação atual.

## 4. Premissas e restrições

- Aplicação Node.js 22, Express e PostgreSQL.
- A configuração local de desenvolvimento usa `paggoapp`; testes devem usar
  exclusivamente um banco cujo nome termine em `_test` (padrão: `paggoapp_test`).
- O usuário PostgreSQL `paggo` é uma conta/role, não o nome do banco de teste.
- A aplicação valida entradas no backend e persiste os dados no PostgreSQL.

## 5. Critérios de sucesso

1. As operações de cadastro, consulta, atualização e exclusão funcionam.
2. Os três cálculos de remuneração produzem resultados consistentes.
3. M3 totaliza R$ 9.500 e M6 totaliza R$ 16.000.
4. A suíte de testes conclui sem erros e a cobertura de linhas do backend atinge
   pelo menos 80%; `regraNegocios.js` mantém o limite de 90%.
5. Testes automatizados não podem alterar o banco de desenvolvimento.

## 6. Riscos conhecidos

A validação integrada depende de PostgreSQL acessível e de `paggoapp_test`
criado com permissões adequadas. Na execução registrada em 2026-12-01, esse
banco não existia e a role configurada não tinha permissão para criá-lo.
