# Proyecto Backend II — clases 1 y 2

Proyecto incremental de Express para acompañar las primeras dos clases de Programación Backend II.

## Cómo usarlo

```bash
npm install
cp .env.example .env
npm run start
```

La API se inicia en `http://localhost:3000` o en el puerto definido en `.env`.

## Endpoints del último commit

| Request | Respuesta esperada |
|---|---|
| `GET /products` | `200` y la lista. |
| `GET /products/:id` | `200` y el producto; `400` para ID inválido; `404` si no existe. |
| `POST /products` | `201` y el producto creado; `400` para body inválido. |

Ejemplo de creación:

```http
POST /products
Content-Type: application/json

{ "name": "Azúcar", "price": 1200 }
```

## Recorrido por commits

Cada commit representa un checkpoint didáctico. Para observar uno:

```bash
git log --oneline
git switch --detach <hash-del-commit>
```

Para volver al último checkpoint:

```bash
git switch main
```

| Orden | Clase | Commit | Qué muestra |
|---:|---:|---|---|
| 1 | 1 | `chore: initialize node project` | `package.json`, script y archivos base. |
| 2 | 1 | `chore: add express and dotenv` | Dependencias instaladas. |
| 3 | 1 | `feat(products): add express server and list endpoint` | Servidor Express y primer GET. |
| 4 | 1 | `chore: configure port with environment variables` | `.env`, dotenv y puerto configurable. |
| 5 | 1 | `feat(products): create products from request body` | `express.json()`, body y POST inicial. |
| 6 | 2 | `feat(products): return explicit success statuses` | `200` y `201` explícitos. |
| 7 | 2 | `feat(products): add input validation rules` | Regla manual de nombre y precio. |
| 8 | 2 | `feat(products): add product detail endpoint` | Path param y búsqueda directa por ID. |
| 9 | 2 | `refactor(products): move data access to async repository` | Repository en memoria con promesas. |
| 10 | 2 | `refactor(products): delegate logic to service` | Service, middleware de errores y flujo final. |

La implementación final incluye `GET /products`, `GET /products/:id` y `POST /products`, validación manual, respuestas de error y repository asíncrono en memoria.

## Relación con el material docente

- [Guía docente de clase 1](../clases/clase-01-backend-http/01-guia-docente.md)
- [Guía docente de clase 2](../clases/clase-02-typescript-nest-git/01-guia-docente.md)
- [Ejercicios de casa de clase 2](../clases/clase-02-typescript-nest-git/02-ejercicios-casa.md)

Cada modificación necesaria para ejecutar el último checkpoint está descrita en la guía de clase 2. Este repositorio conserva los estados intermedios para que el docente pueda mostrarlos, compararlos o recuperarlos.
