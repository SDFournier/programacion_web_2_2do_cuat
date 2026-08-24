# Proyecto Backend II — clases 1 y 2

Proyecto incremental de Express para acompañar las primeras dos clases de Programación Backend II.

## Cómo usarlo

```bash
npm install
cp .env.example .env
npm run start
```

La API se inicia en `http://localhost:3000` o en el puerto definido en `.env`.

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

La implementación final de clase 2 incluye `GET /products`, `GET /products/:id` y `POST /products`, validación manual, respuestas de error y repository asíncrono en memoria.
