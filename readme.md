## Pré-requisitos

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- Conta no [Supabase](https://supabase.com/)

## Configuração do Ambiente

1. **Configure o banco de dados no Supabase**

   - Crie um novo projeto no [Supabase](https://supabase.com/)
   - Acesse o **SQL Editor** e execute o seguinte comando:

   ```sql
   -- Create custom user
   create user "prisma" with password 'custom_password' bypassrls createdb;
   -- extend prisma's privileges to postgres (necessary to view changes in Dashboard)
   grant "prisma" to "postgres";
   -- Grant it necessary permissions over the relevant schemas (public)
   grant usage on schema public to prisma;
   grant create on schema public to prisma;
   grant all on all tables in schema public to prisma;
   grant all on all routines in schema public to prisma;
   grant all on all sequences in schema public to prisma;
   alter default privileges for role postgres in schema public grant all on tables to prisma;
   alter default privileges for role postgres in schema public grant all on routines to prisma;
   alter default privileges for role postgres in schema public grant all on sequences to prisma;
   ```

2. **Obtenha as URLs de conexão**

   - Na página inicial do projeto, desça até **"Connect to your project"**
   - Clique em **Connect** → **ORM** → **Prisma**
   - Copie as duas URLs (`DATABASE_URL` e `DIRECT_URL`)
   - Substitua `postgresql://postgres` por `postgresql://prisma`
   - Substitua a senha pela senha definida no comando SQL (`custom_password`)

3. **Configure as variáveis de ambiente**

   Copie o arquivo [example.env](example.env) para `.env`:

   ```sh
   cp example.env .env
   ```

   Edite o `.env` com as URLs do Supabase:

   ```env
   DATABASE_URL="postgresql://prisma:custom_password@...?pgbouncer=true"
   DIRECT_URL="postgresql://prisma:custom_password@..."
   JWT_SECRET_KEY="sua-chave-secreta"
   FRONTEND_ORIGINS="http://localhost:3000"
   ```

4. **Instale as dependências**

   ```sh
   npm install
   ```

5. **Gere o client do Prisma**

   ```sh
   npm run db:generate
   ```

6. **Envie o schema para o banco**

   ```sh
   npm run db:push
   ```

## Rodando o Projeto

- **Modo desenvolvimento:**

  ```sh
  npm run dev
  ```

- **Build para produção:**

  ```sh
  npm run build
  npm start
  ```

## Estrutura do Projeto

```
.
├── prisma/
│   ├── schema.prisma
│   └── generated/
├── src/
│   ├── controllers/
│   ├── database/
│   ├── middlewares/
│   ├── routes/
│   └── utils/
├── .env
├── package.json
└── readme.md
```

## Comandos Úteis

- Gerar client do Prisma: `npm run db:generate`
- Enviar schema para o banco: `npm run db:push`
