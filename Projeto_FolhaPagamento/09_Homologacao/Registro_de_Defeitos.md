# Registro de Defeitos

| ID | Descrição | Estado | Observação |
|---|---|---|---|
| BUG001 | Ambiente de teste sem banco isolado `paggoapp_test`, impedindo a execução segura da integração. | Corrigido | O banco de teste foi disponibilizado; a suíte completa passou (28/28). |
| BUG002 | Valor padrão de `DATABASE_URL` aponta para o banco `paggo`, divergindo do banco de desenvolvimento documentado (`paggoapp`). | Aberto | Alinhar a configuração padrão e a documentação sem alterar a proteção do banco de testes. |
| BUG003 | Inconsistência no nome/capitalização do controller e no tratamento de erros. | Aberto | Padronizar nomes e respostas de erro e adicionar regressão focada. |
| BUG004 | Mensagem de validação para matrícula zero não descreve precisamente a restrição. | Aberto | Ajustar a mensagem e manter a validação de inteiro positivo. |

BUG001 é considerado corrigido para esta execução porque a conexão segura com
`paggoapp_test` foi utilizada e os testes de integração concluíram. BUG002 a
BUG004 permanecem ressalvas registradas, sem alterações nesta tarefa.
