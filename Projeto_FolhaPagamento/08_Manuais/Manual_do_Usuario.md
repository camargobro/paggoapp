# Manual do Usuário

## Acessar

Inicie o sistema conforme `../07_Executavel/Guia_de_Execucao.md` e abra
`http://localhost:3000`.

## Cadastrar e manter colaboradores

1. Abra a área de colaboradores e selecione cadastro.
2. Informe matrícula inteira positiva, nome, salário-base e modalidade.
3. Para COMISSIONADO, informe valor de vendas e percentual de comissão.
4. Para PRODUCAO, informe quantidade produzida e valor por unidade.
5. Salve e confirme a mensagem e a atualização da lista.
6. Use as ações da linha para consultar, editar ou excluir. A exclusão pede
   confirmação.

## Consultar remuneração

- A folha completa apresenta cada colaborador, salário-base, adicional e total.
- A folha individual pode ser consultada pela matrícula.
- O resumo apresenta quantidade e custo por modalidade e o custo geral.

## Erros comuns

- Matrícula já cadastrada: escolha outra matrícula.
- Campos obrigatórios ou modalidade inválida: revise os dados do formulário.
- Erro de conexão: solicite ao responsável técnico que verifique o PostgreSQL.

Valores são demonstrativos e não incluem impostos ou descontos legais.
