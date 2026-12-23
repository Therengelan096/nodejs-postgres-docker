# My Store API

## Configuracion local

Usa Node.js 22 o superior. El archivo `.env` no se comparte; puedes tomar
`.env.example` como referencia y ajustar sus valores a los de tu PostgreSQL.

```bash
npm install
docker compose up -d postgres
npm run dev
```

La primera vez que PostgreSQL inicializa el volumen, Docker ejecuta
`database/schema.sql`. Si la base ya tenia un volumen creado, ejecuta ese SQL
una vez desde pgAdmin conectado a `my_store`.

## Consultas GET

Con el servidor iniciado, estas rutas devuelven datos de PostgreSQL:

- `GET http://localhost:3000/api/v1/categories`
- `GET http://localhost:3000/api/v1/categories/:id`
- `GET http://localhost:3000/api/v1/products`
- `GET http://localhost:3000/api/v1/products/:id` (UUID)
- `GET http://localhost:3000/api/v1/users`
- `GET http://localhost:3000/api/v1/users/:id`
- `GET http://localhost:3000/api/v1/orders`
- `GET http://localhost:3000/api/v1/orders/:id`

Si una tabla esta vacia, el GET de coleccion responde `[]`. La consulta de
usuarios omite intencionalmente la columna `password`.