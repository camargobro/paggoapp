# Código-fonte

Por compatibilidade com os comandos npm, Docker e GitHub Actions, o código
executável permanece na raiz do repositório. Este diretório registra o mapa da
entrega, sem cópias divergentes dos fontes.

| Área | Localização canônica |
|---|---|
| Interface | `../../frontend/` |
| Express, regras, controllers, routes e repository | `../../backend/` |
| Testes executáveis | `../../test/` |
| Scripts auxiliares | `../../scripts/` |
| Dependências e comandos | `../../package.json` |

O entrypoint do servidor é `backend/index.js`; a aplicação Express é exportada
por `backend/app.js`.
