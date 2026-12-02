# Arquitetura do sistema

## Visão lógica

```text
Navegador
  ├─ frontend estático (HTML/CSS/ES Modules)
  └─ HTTP/JSON
       ↓
Express (backend/app.js)
  ├─ rotas /colaboradores e /folha
  ├─ controllers
  ├─ regraNegocios.js
  └─ colaboradorRepository.js → PostgreSQL
```

`backend/app.js` configura Express e middlewares; `backend/index.js` inicia o
servidor. Os testes importam a aplicação sem executar `listen()` do processo
principal. O repositório encapsula SQL parametrizado; controladores convertem
operações em respostas HTTP; regras de negócio validam e calculam valores.

## Persistência

A tabela `colaboradores` usa matrícula como chave primária e constraints CHECK
para valores não negativos e modalidades aceitas. O schema e a carga inicial
estão em `../06_Banco_Dados/`.

## API observada

| Método | Caminho | Função |
|---|---|---|
| GET | `/colaboradores` | Listar |
| GET | `/colaboradores/:matricula` | Consultar |
| POST | `/colaboradores` | Cadastrar |
| PUT | `/colaboradores/:matricula` | Atualizar |
| DELETE | `/colaboradores/:matricula` | Excluir |
| GET | `/folha` | Folha completa |
| GET | `/folha/resumo` | Resumo da folha |
| GET | `/folha/:matricula` | Folha individual |

## Decisões e limitações

- Camadas separadas facilitam testes sem iniciar o servidor principal.
- A validação de matrícula duplicada é complementada pela chave primária para
  tratar cadastros concorrentes.
- Não há autenticação, autorização, deploy ou mecanismo de auditoria descritos.
