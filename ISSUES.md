# Tareas de la prueba

Trabaja en el backend que elegiste (`backend-node/` **o** `backend-go/`). Estas descripciones aplican a ambos.

## 1. El proyecto no levanta

Al ejecutar `docker compose up --build` la API no arranca correctamente. Encuentra la causa, corrígela y explica en `NOTES.md` qué pasaba.

Pista: revisa los logs de cada servicio.

## 2. Una entrega ya entregada cambia de estado

**Reporte de soporte:** "Una entrega marcada como `delivered` volvió a `in_transit` y luego se canceló. Eso no debería pasar."

Flujo válido de estados:

```
pending → assigned → in_transit → delivered
   └────────┴────────────┴──→ cancelled
```

`delivered` y `cancelled` son estados finales. Corrige la causa raíz (no un parche en un solo endpoint). Los tests existentes deben pasar.

## 3. La paginación de `GET /deliveries` devuelve datos incorrectos

**Reporte de soporte:** "La primera página aparece vacía o salta registros, y con `limit=100000` la API se pone lenta."

Reglas esperadas:

- `page` empieza en 1. Si falta o es inválido, usa 1.
- `limit` por defecto 20 y máximo 100. Si es inválido o menor a 1, usa 20.

Los tests existentes deben pasar. Si ves otros problemas de rendimiento, anótalos en `NOTES.md`.

## 4. Nuevo endpoint: historial de una entrega

Agrega `GET /deliveries/:id/events`:

- Devuelve los eventos de estado de la entrega, ordenados del más reciente al más antiguo.
- `id` debe ser un entero positivo; si no, responde `400` con un mensaje claro.
- Si la entrega no existe, responde `404`.
- Escribe tests para la validación y la lógica que agregues.

## 5. Frontend

1. **Error:** al cambiar el estado de una entrega en la lista, la pantalla no se actualiza hasta recargar la página. Corrígelo (los tests de `frontend/` deben pasar).
2. **Filtro:** agrega un filtro por estado en la lista (por ejemplo, un `select`). Usa TypeScript con tipos correctos.

## 6. Incidente

Lee [`INCIDENT.md`](./INCIDENT.md) y el log en `logs/`. Escribe en `NOTES.md` cómo lo reproducirías, la causa probable y cómo lo corregirías. No necesitas implementar la corrección.

## 7. NOTES.md

Completa `NOTES.md`: decisiones, qué harías con más tiempo y el registro de uso de IA.
