# Tareas de la prueba

Trabaja en el backend que elegiste (`backend-node/` **o** `backend-go/`). Todo lo que sigue aplica igual para los dos.

## 1. El proyecto no levanta

Cuando corres `docker compose up --build`, la API no arranca bien. Encuentra por qué, arréglalo y cuéntanos en `NOTES.md` qué estaba pasando.

Pista: revisa los logs de cada servicio.

## 2. Una entrega ya entregada cambia de estado

**Reporte de soporte:** "Una entrega marcada como `delivered` volvió a `in_transit` y luego se canceló. Eso no debería pasar."

Así deberían moverse los estados:

```
pending → assigned → in_transit → delivered
   └────────┴────────────┴──→ cancelled
```

`delivered` y `cancelled` son estados finales: de ahí no se sale. Arregla el problema de fondo, no solo en un endpoint. Los tests que ya existen deben pasar.

## 3. La paginación de `GET /deliveries` devuelve datos mal

**Reporte de soporte:** "La primera página sale vacía o se salta registros, y si pido `limit=100000` la API se pone muy lenta."

Lo que esperamos:

- `page` empieza en 1. Si no viene o no es válido, se usa 1.
- `limit` es 20 por defecto y 100 como máximo. Si no es válido o es menor que 1, se usa 20.

Los tests que ya existen deben pasar. Si notas otros problemas de rendimiento, anótalos en `NOTES.md`.

## 4. Endpoint nuevo: historial de una entrega

Agrega `GET /deliveries/:id/events`:

- Devuelve los eventos de estado de esa entrega, del más reciente al más antiguo.
- `id` tiene que ser un entero positivo. Si no lo es, responde `400` con un mensaje claro.
- Si la entrega no existe, responde `404`.
- Escribe tests para la validación y para la lógica que agregues.

## 5. Frontend

1. **Bug:** cuando cambias el estado de una entrega en la lista, la pantalla no se actualiza hasta que recargas la página. Arréglalo (los tests de `frontend/` deben pasar).
2. **Filtro:** agrega un filtro por estado en la lista (un `select` está bien). Usa TypeScript con los tipos correctos.

## 6. Incidente

Lee [`INCIDENT.md`](./INCIDENT.md) y el log en `logs/`. En `NOTES.md` cuéntanos cómo lo reproducirías, cuál crees que es la causa y cómo lo arreglarías. No necesitas implementar el arreglo.

## 7. SQL

Crea el archivo `reports.sql` en la raíz del repo con dos consultas. Debes poder correrlas contra la base de datos de `docker compose`.

1. **Reporte por estado:** para cada estado de `deliveries`, devuelve cuántas entregas hay y el tiempo promedio entre el primer y el último evento de cada entrega. Incluye también las entregas que no tienen eventos.
2. **Datos inconsistentes:** lista las entregas que cumplen alguna de estas condiciones, indicando cuál:
   - su `status` no coincide con el de su evento más reciente;
   - tienen algún evento posterior a `delivered` o `cancelled`;
   - no tienen eventos.

No cambies los datos de ejemplo. En `NOTES.md` explica brevemente cada consulta y qué pasaría con ella si `delivery_events` tuviera 10 millones de filas.

## 8. NOTES.md

Completa `NOTES.md` con tus decisiones, lo que harías si tuvieras más tiempo y cómo usaste IA.
