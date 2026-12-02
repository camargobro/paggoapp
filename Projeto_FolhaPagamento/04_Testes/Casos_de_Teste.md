# Casos de Teste

Matriz consolidada dos 32 casos. A situação reflete as evidências da execução
de 2026-12-01: 25 aprovados, 3 parciais, 3 pendentes e 1 documentado.

| CT | Cenário e resultado esperado | Tipo / situação |
|---|---|---|
| CT001 | Cadastrar colaborador PADRAO; retornar 201 e persistir | API / aprovado |
| CT002 | Cadastrar COMISSIONADO com campos válidos | API / aprovado |
| CT003 | Cadastrar PRODUCAO com campos válidos | API / aprovado |
| CT004 | Listar colaboradores cadastrados | API / aprovado |
| CT005 | Consultar matrícula existente e inexistente | API / aprovado |
| CT006 | Calcular remuneração PADRAO e salário zero | Unitário / aprovado |
| CT007 | Calcular COMISSIONADO e arredondar centavos | Unitário / aprovado |
| CT008 | Calcular PRODUCAO | Unitário / aprovado |
| CT009 | M3 deve produzir três linhas na folha | Integração / aprovado |
| CT010 | M3 deve resumir três colaboradores e R$ 9.500 | Integração / aprovado |
| CT011 | Cadastrar colaborador pela interface e atualizar tabela | Manual / pendente |
| CT012 | Editar colaborador pela interface e conferir resumo | Manual / parcial |
| CT013 | Excluir com confirmação e atualizar tabela | Manual / parcial |
| CT014 | Atualizar cadastro via API e persistência SQL | Integração / aprovado |
| CT015 | Excluir via API e confirmar ausência no banco | Integração / aprovado |
| CT016 | Rejeitar campos inválidos sem inserir registro | API / aprovado |
| CT017 | Reiniciar servidor e comparar registros antes/depois | Integração / aprovado |
| CT018 | Conferir POST/GET no DevTools e guardar HAR | Manual / parcial |
| CT019 | Rejeitar matrícula zero, negativa, fracionária ou textual | Unitário/API / aprovado |
| CT020 | M6 deve totalizar R$ 16.000 | Integração / aprovado |
| CT021 | Rejeitar matrícula duplicada e manter um só registro | Integração / aprovado |
| CT022 | Dois cadastros concorrentes da mesma matrícula: só um vence | Integração / aprovado |
| CT023 | Rejeitar JSON malformado com HTTP 400 | Integração / aprovado |
| CT024 | Consultar `/colaboradores/abc` sem erro interno | Integração / aprovado |
| CT025 | Valores zero e centavos respeitam arredondamento | Unitário / aprovado |
| CT026 | INSERT inválido viola constraint PostgreSQL | Integração / aprovado |
| CT027 | Nielsen, larguras 360/768/1366 px e três avaliadores externos | Manual / pendente |
| CT028 | Demonstrar modalidade HORISTA sem alterar calculadoras atuais | Experimental / documentado |
| CT029 | Soma dos custos por modalidade igual ao total do resumo | Unitário/API / aprovado |
| CT030 | Executar lint e regressão automatizada | Qualidade / aprovado |
| CT031 | Regressão de interface em Chrome e Firefox | Manual / pendente |
| CT032 | Validar mínimo de 80% no backend e 90% nas regras de negócio | Qualidade / aprovado |

**Evidência automatizada:** `npm run test:cov` concluiu 28/28 testes; cobertura
de linhas global 90,04%, `regraNegocios.js` 100%; `npm run lint` sem erros.
Os estados manuais não são inferidos a partir da suíte automatizada.
