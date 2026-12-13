# NovaStore API

A NestJS backend for the NovaStore demo with a complete middleware, guard, pipe, controller, service, interceptor, and exception-filter request flow, paired with a React.js storefront (`client/`) built with `useState`, `useEffect`, `useMemo`, `useCallback`, and custom hooks (`useCart`, `useToast`). It uses in-memory sample data, so changes are lost when the server restarts.

## Run

```bash
npm install
npm run client:install
npm run client:build
npm run start:dev
```

The React storefront is served at `http://localhost:3000/` and the API listens on `http://localhost:3000/api`.

For React hot-reload during frontend development (in a second terminal while `npm run start:dev` is running):

```bash
npm run client:dev
```

## Endpoints

- `GET /api/products` — list all products
- `GET /api/products?category=Fashion&search=shoes` — filter by category and/or search name/category
- `GET /api/products/:id` — get a product; returns `404` when it does not exist
- `GET /api/reviews` — list reviews
- `POST /api/reviews` — add a review
- `GET /api/orders` — list orders
- `GET /api/orders/:id` — get an order
- `POST /api/orders` — place an order

Protected mutation endpoints require:

```text
x-api-key: novastore-client
```

Example review body:

```json
{
  "author": "Alex Johnson",
  "rating": 5,
  "comment": "Great quality and fast delivery."
}
```

Review input is validated; invalid or unexpected fields return `400 Bad Request`.
