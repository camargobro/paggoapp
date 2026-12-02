# Casos de Teste

Matriz consolidada para rastrear os cenários do escopo recebido. A execução
integrada continua bloqueada até existir `paggoapp_test`. “Automatizado” indica
cenário coberto ou destinado à suíte; não significa aprovação da execução atual.

| CT | Cenário e resultado esperado | Tipo / estado |
|---|---|---|
| CT001 | Cadastrar colaborador PADRAO; retornar 201 e persistir | Integração / bloqueado |
| CT002 | Cadastrar COMISSIONADO com campos válidos | Integração / bloqueado |
| CT003 | Cadastrar PRODUCAO com campos válidos | Integração / bloqueado |
| CT004 | Listar colaboradores cadastrados | Integração / bloqueado |
| CT005 | Consultar matrícula existente e inexistente | Integração / bloqueado |
| CT006 | Calcular remuneração PADRAO e salário zero | Unitário / aprovado |
| CT007 | Calcular COMISSIONADO e arredondar centavos | Unitário / aprovado |
| CT008 | Calcular PRODUCAO | Unitário / aprovado |
| CT009 | M3 deve produzir três linhas na folha | Integração / bloqueado |
| CT010 | M3 deve resumir três colaboradores e R$ 9.500 | Integração / bloqueado |
| CT011 | Cadastrar colaborador pela interface e atualizar tabela | Manual / pendente |
| CT012 | Editar colaborador pela interface e conferir resumo | Manual / pendente |
| CT013 | Excluir com confirmação e atualizar tabela | Manual / pendente |
| CT014 | Atualizar cadastro via API e persistência SQL | Integração / bloqueado |
| CT015 | Excluir via API e confirmar ausência no banco | Integração / bloqueado |
| CT016 | Rejeitar campos inválidos sem inserir registro | Integração / bloqueado |
| CT017 | Reiniciar servidor e comparar registros antes/depois | Integração / bloqueado |
| CT018 | Conferir POST/GET no DevTools e guardar HAR | Manual / pendente |
| CT019 | Rejeitar matrícula zero, negativa, fracionária ou textual | Unitário/API / parcial |
| CT020 | M6 deve totalizar R$ 16.000 | Integração / bloqueado |
| CT021 | Rejeitar matrícula duplicada e manter um só registro | Integração / bloqueado |
| CT022 | Dois cadastros concorrentes da mesma matrícula: só um vence | Integração / bloqueado |
| CT023 | Rejeitar JSON malformado com HTTP 400 | Integração / bloqueado |
| CT024 | Consultar `/colaboradores/abc` sem erro interno | Integração / bloqueado |
| CT025 | Valores zero e centavos respeitam arredondamento | Unitário / aprovado |
| CT026 | INSERT inválido viola constraint PostgreSQL | Integração / bloqueado |
| CT027 | Nielsen, 360/768/1366 px e três avaliadores externos | Manual / parcial |
| CT028 | Demonstrar modalidade HORISTA sem alterar calculadoras atuais | Experimental / regressão documentada |
| CT029 | Soma dos custos por modalidade igual ao total do resumo | Unitário/API / parcial |
| CT030 | Executar lint, regressão automatizada e cobertura mínima | Qualidade / não aprovado (DB ausente) |
| CT031 | Regressão de interface em Chrome e Firefox | Manual / pendente |

**Estado da última execução:** `npm test` 17/17 aprovado e lint aprovado. As
seis suítes de integração não iniciaram porque `paggoapp_test` não existe.
