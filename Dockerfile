FROM oven/bun:1-alpine

WORKDIR /usr/src/app

# Copia o package.json completo da sua máquina para dentro do container
COPY package.json ./

# Instala todas as dependências (NestJS, Swagger, Passport, TypeORM, etc.) via Bun
RUN bun install

# Copia o restante do código fonte
COPY . .

EXPOSE 3000

# Executa o NestJS usando o gerenciador do Bun
CMD ["bun", "run", "start:dev"]