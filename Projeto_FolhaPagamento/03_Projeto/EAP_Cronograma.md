# EAP e cronograma de trabalho

**Planejamento indicativo:** estimativas abaixo não representam datas ou
aprovações já realizadas.

## Estrutura Analítica do Projeto

1. Gestão do projeto
   1.1 Requisitos e critérios de aceitação  
   1.2 Revisões e rastreabilidade
2. Análise e projeto
   2.1 Regras de negócio  
   2.2 UML e arquitetura
3. Implementação
   3.1 Interface  
   3.2 API e persistência  
   3.3 Scripts de banco e execução
4. Verificação
   4.1 Testes unitários  
   4.2 Integração com PostgreSQL  
   4.3 Lint, cobertura e revisão
5. Entrega
   5.1 Manuais e evidências  
   5.2 Homologação  
   5.3 Apresentação

## Cronograma estimado

| Fase | Duração estimada | Estado observado |
|---|---:|---|
| Requisitos e análise | 1 semana | Documentação consolidada; validar com equipe |
| Projeto e arquitetura | 1 semana | Implementação existente documentada |
| Implementação | 2 semanas | Aplicação existente |
| Testes e qualidade | 1 semana | Unitários/lint executados; integração bloqueada pelo DB |
| Homologação e entrega | 1 semana | Pendente de execução e assinaturas |

Dependência crítica: disponibilizar PostgreSQL de testes e concluir a suíte de
cobertura antes da homologação.
