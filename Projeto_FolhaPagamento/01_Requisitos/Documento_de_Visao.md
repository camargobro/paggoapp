# Documento de Visão — Paggo

**Versão:** 1.1
**Data:** 2026-12-01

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
exportação contábil nem implantação em produção.

## 4. Premissas e restrições

- Aplicação Node.js 22, Express e PostgreSQL.
- Testes automatizados usam exclusivamente banco cujo nome termina em `_test`
  (padrão: `paggoapp_test`); a conexão real é verificada antes da limpeza.
- O usuário PostgreSQL `paggo` é uma conta/role, não o nome do banco de teste.
- A aplicação valida entradas no backend e persiste os dados no PostgreSQL.

## 5. Critérios de sucesso

1. Cadastro, consulta, atualização e exclusão funcionam.
2. Os três cálculos de remuneração produzem resultados consistentes.
3. M3 totaliza R$ 9.500 e M6 totaliza R$ 16.000.
4. A suíte automatizada conclui sem erros e a cobertura alcança ao menos 80%
   no backend e 90% em `regraNegocios.js`.
5. Testes automatizados não alteram o banco de desenvolvimento.

## 6. Situação e riscos

Na execução de 2026-12-01, os 28 testes automatizados passaram e a cobertura
atingiu 90,04% no backend; o lint também passou. BUG002–BUG004 e os cenários
manuais/parciais listados no plano de testes permanecem como ressalvas para a
homologação final.
