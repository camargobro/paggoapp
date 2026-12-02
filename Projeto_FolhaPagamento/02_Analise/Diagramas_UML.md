# Diagramas UML

Diagramas em PlantUML, mantidos como texto-fonte para revisão e renderização.

## Casos de uso

```plantuml
@startuml
left to right direction
actor "Operador de RH" as RH
rectangle Paggo {
  usecase "Manter colaboradores" as CRUD
  usecase "Consultar colaborador" as Consultar
  usecase "Gerar folha individual" as Individual
  usecase "Gerar folha completa" as Folha
  usecase "Consultar resumo por modalidade" as Resumo
}
RH --> CRUD
RH --> Consultar
RH --> Individual
RH --> Folha
RH --> Resumo
@enduml
```

## Classes/componentes de domínio

```plantuml
@startuml
class Colaborador {
  matricula: integer
  nome: string
  salarioBase: decimal
  tipo: PADRAO | COMISSIONADO | PRODUCAO
  valorVendas: decimal?
  percentualComissao: decimal?
  quantidadeProduzida: integer?
  valorPorUnidade: decimal?
}
class ColaboradorController
class FolhaPagamentoController
class ColaboradorRepository
class RegraNegocios
database PostgreSQL
ColaboradorController --> RegraNegocios : validar
ColaboradorController --> ColaboradorRepository : CRUD
FolhaPagamentoController --> ColaboradorRepository : consultar
FolhaPagamentoController --> RegraNegocios : calcular/resumir
ColaboradorRepository --> PostgreSQL
@enduml
```

## Sequência — cadastro

```plantuml
@startuml
actor Operador
participant Frontend
participant "Express / Router" as API
participant ColaboradorController as Controller
participant RegraNegocios as Regras
participant ColaboradorRepository as Repo
database PostgreSQL as DB
Operador -> Frontend : envia formulário
Frontend -> API : POST /colaboradores (JSON)
API -> Controller : postColaborador
Controller -> Regras : validarColaborador
Regras -> Repo : existeMatricula
Repo -> DB : SELECT por matrícula
DB --> Repo : resultado
Repo --> Regras : não existe
Regras --> Controller : válido
Controller -> Repo : inserir
Repo -> DB : INSERT
DB --> Repo : confirmado
Controller --> Frontend : 201 Created
@enduml
```

Os diagramas descrevem o fluxo observado no código, sem incluir autenticação,
que não faz parte da implementação atual.
