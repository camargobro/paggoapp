# Guia de execução

## Pré-requisitos

- Node.js 22 ou superior e npm.
- PostgreSQL 15 recomendado (Compose disponível na raiz).

## Instalação e execução

Na raiz do repositório:

```sh
npm ci
docker compose up -d --wait
cp .env.example .env
npm run db:init
npm start
```

Abra `http://localhost:3000`. Os comandos e arquivos de ambiente permanecem na
raiz; este guia centraliza o procedimento de entrega.

## Testes

```sh
npm test
npm run lint
npm run test:integration
npm run test:cov
```

Antes de integração/cobertura, confirme `paggoapp_test`; não altere `.env.test`
para apontar ao banco de desenvolvimento.
