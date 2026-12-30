FROM node:22-alpine

WORKDIR /app

# Instala dependências antes de copiar todo o código para aproveitar o cache do Docker
COPY package.json package-lock.json ./
RUN npm ci

# Copia o restante do código
COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
