# Especificação de Requisitos de Software (ERS)

**Versão:** 1.0 — requisitos derivados da aplicação e do escopo fornecido.

## Requisitos funcionais

| ID | Requisito |
|---|---|
| RF01 | Cadastrar colaborador com matrícula, nome, salário-base e modalidade. |
| RF02 | Listar colaboradores persistidos. |
| RF03 | Consultar colaborador por matrícula. |
| RF04 | Atualizar dados do colaborador identificado pela matrícula. |
| RF05 | Excluir colaborador e refletir a exclusão na listagem. |
| RF06 | Calcular remuneração individual e folha completa. |
| RF07 | Resumir quantidade e custo total por modalidade. |
| RF08 | Validar dados e retornar erros HTTP/JSON compreensíveis. |

## Regras de negócio

| ID | Regra |
|---|---|
| RN01 | PADRAO: salário final = salário-base. |
| RN02 | COMISSIONADO: salário-base + vendas × percentual de comissão / 100. |
| RN03 | PRODUCAO: salário-base + quantidade produzida × valor por unidade. |
| RN04 | Valores monetários calculados são arredondados para duas casas decimais. |
| RN05 | Matrícula deve ser inteiro positivo, dentro do limite do INTEGER do banco, e única. |
| RN06 | Nome é obrigatório e não pode conter apenas espaços. |
| RN07 | Salário-base e parcelas aplicáveis devem ser números finitos e não negativos. |
| RN08 | Quantidade produzida deve ser inteiro não negativo. |
| RN09 | Tipo permitido: PADRAO, COMISSIONADO ou PRODUCAO. |

## Requisitos não funcionais

| ID | Requisito |
|---|---|
| RNF01 | A aplicação deve ser executável com Node.js 22 ou superior. |
| RNF02 | PostgreSQL é o armazenamento persistente; a infraestrutura recomendada é PostgreSQL 15. |
| RNF03 | Os testes devem conferir a conexão efetiva e recusar bancos sem sufixo `_test`. |
| RNF04 | Testes de integração executam sequencialmente para evitar disputa entre cenários. |
| RNF05 | O comando de qualidade deve exigir 80% de cobertura de linhas do backend e 90% em `regraNegocios.js`. |
| RNF06 | Entradas e respostas da API são JSON; falhas não devem resultar em sucesso silencioso. |

## Critérios de aceitação

- AC01: CRUD altera os dados no PostgreSQL e retorna os códigos HTTP previstos.
- AC02: tentativa de matrícula duplicada é rejeitada, inclusive em concorrência.
- AC03: M3 gera três linhas de folha e custo de R$ 9.500.
- AC04: M6 gera seis linhas e custo de R$ 16.000.
- AC05: folha vazia resulta em lista vazia e resumo zerado.
- AC06: testes com DB verificam `current_database()` antes de limpar registros.
- AC07: lint sem erros e cobertura nos limites definidos.

## Matriz de rastreabilidade

| Requisito | Casos relacionados |
|---|---|
| RF01, RF08, RN05–RN09 | CT001–CT003, CT016, CT019, CT021–CT026 |
| RF02–RF05 | CT004, CT005, CT011–CT015, CT017 |
| RF06, RN01–RN04 | CT006–CT009, CT020, CT025 |
| RF07 | CT010, CT029 |
| RNF01–RNF06 | CT017, CT018, CT027, CT030, CT031 |

**Nota:** IDs CT e critérios são uma consolidação rastreável do escopo recebido;
quando houver um roteiro institucional oficial, conferir a correspondência
antes da homologação final.
