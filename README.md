# API de Microserviços

Projeto para praticar APIs e separação de serviços.

## Stack
- Node.js
- Express
- Docker (opcional)

## Serviços
- **users** (porta 3001) — lista e cria utilizadores
- **orders** (porta 3002) — lista e cria pedidos

## Como correr

### Sem Docker
```bash
cd users && npm install && node index.js
cd orders && npm install && node index.js
```

### Com Docker
```bash
docker-compose up
```

Os dados ficam em memória (reinicia perde).
