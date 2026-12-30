# 🐳 Docker — Configuração Local

tags: #docker #dev #localhost #infraestrutura
related: [[🏠 Início]] · [[Ambientes — Dev e Produção]]

---

## Visão Geral

O ambiente de desenvolvimento usa **Docker** para garantir consistência entre máquinas e isolar as dependências do Node.js.

| Item | Valor |
|---|---|
| Imagem base | `node:22-alpine` |
| Container | `icenv_site-web-1` |
| Porta exposta | `127.0.0.1:3070` (host) → `3000` (container) |
| URL local | http://localhost:3070 |

---

## Arquivos de Configuração

### `Dockerfile`

```dockerfile
FROM node:22-alpine

WORKDIR /app

# Instala dependências antes de copiar todo o código para aproveitar o cache do Docker
COPY package.json package-lock.json ./
RUN npm ci

# Copia o restante do código
COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
```

### `docker-compose.yml`

```yaml
services:
  web:
    build: .
    ports:
      - "127.0.0.1:3070:3000"
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      - CHOKIDAR_USEPOLLING=true
      - WATCHPACK_POLLING=true
```

---

## Comandos Essenciais

### Iniciar o ambiente

```powershell
# Subir container em background
docker compose up -d

# Ver logs em tempo real (Ctrl+C para sair)
docker compose logs -f web
```

### Rebuild completo (quando mudar dependências ou Dockerfile)

```powershell
docker compose up -d --build --renew-anon-volumes
```

### Lint e Build

```powershell
docker compose exec web npm run lint
docker compose exec web npm run build
```

### Parar o ambiente

```powershell
docker compose down
```

---

## Script npm `dev`

O container executa:

```bash
vite --port=3000 --host=0.0.0.0 --mode development
```

- `--host=0.0.0.0` → torna o servidor acessível de fora do container
- `--port=3000` → porta interna mapeada para `127.0.0.1:3070` no host

---

## Solução de Problemas

| Sintoma | Causa Provável | Solução |
|---|---|---|
| Hot reload não funciona | `CHOKIDAR_USEPOLLING` não ativo | Verificar variáveis de ambiente no `docker-compose.yml` |
| Porta 3070 em uso | Outro container ou processo | `docker compose down` e reiniciar |
| Módulos não encontrados / `ENOENT` | Volume `/app/node_modules` desatualizado | `docker compose up -d --build --renew-anon-volumes` |
| `no configuration file provided` | Comando rodado fora da pasta do projeto | `cd C:\Docker\projects\icenv_site` |

---

## `.dockerignore`

Os seguintes arquivos/pastas **não** são copiados para a imagem Docker:

```
node_modules
dist
build
.git
.github
.dockerignore
Dockerfile
docker-compose.yml
.env*
*.zip
*.log
docs
vault
.agents
.obsidian
.interface-design
scripts
supabase
```
