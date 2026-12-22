# Prueba técnica – Desarrollador/a Full-Stack (Boosmap)

¡Hola! Gracias por tu interés en Boosmap. Esta prueba se parece mucho al trabajo del día a día en el puesto: arreglar bugs, escribir tests, entender código que no escribiste tú y averiguar qué pasó cuando algo falla en producción.

- **Tiempo sugerido: 3–4 horas.** No tienes que terminar todo. Preferimos algo bien hecho a algo muy largo.
- **Fecha límite: 3 días** después de que recibas el enlace.
- Después hacemos una **videollamada de 30 minutos** para repasar tu solución juntos y hacer un cambio pequeño en vivo.

## Cómo empezar

1. Haz clic en **Use this template → Create a new repository** y crea una copia **privada** en tu cuenta. Por favor no hagas fork ni abras Pull Requests contra este repo.
2. Agrega como colaborador a la persona que te mandó la prueba (o mándanos un `.zip` al final).
3. Ve haciendo commits pequeños con mensajes que se entiendan.

## Qué trae el proyecto

Es una mini app para dar seguimiento a entregas (last-mile):

| Carpeta | Qué hay |
| --- | --- |
| `backend-node/` | API en Node.js + TypeScript (Express, PostgreSQL, Vitest) |
| `backend-go/` | La misma API en Go (net/http, PostgreSQL) |
| `frontend/` | Interfaz en React + TypeScript (Vite, Vitest) |
| `db/init.sql` | Esquema y datos de ejemplo |
| `docker-compose.yml` | PostgreSQL y la API |
| `INCIDENT.md`, `logs/` | Un reporte de incidente para que lo investigues |

**Elige un solo backend** (Node.js/TypeScript **o** Go) y trabaja solo en ese. Si te animas con Go, suma puntos, pero no es obligatorio. El frontend es el mismo para todos.

## Qué tienes que hacer

Los detalles están en [`ISSUES.md`](./ISSUES.md) e [`INCIDENT.md`](./INCIDENT.md). En resumen:

1. **Levantar el proyecto** con Docker y arreglar lo que lo impida.
2. **Corregir los bugs del backend** que elegiste. Los tests que ya están fallan hasta que lo logres.
3. **Agregar el endpoint nuevo**, con validación y tests.
4. **Corregir el bug del frontend** y agregar el filtro por estado.
5. **Investigar el incidente** y escribir tu diagnóstico.
6. **Escribir dos consultas SQL** en `reports.sql`.
7. **Completar `NOTES.md`** con tus decisiones y cómo usaste IA.

### Cómo correrlo

```bash
# Backend (elige uno)
BACKEND=node docker compose up --build   # o BACKEND=go

# Frontend
cd frontend && npm install && npm run dev
```

Tests:

```bash
cd backend-node && npm install && npm test
cd backend-go && go test ./...
cd frontend && npm install && npm test
```

## Sobre el uso de IA

Puedes usar IA (Claude, Copilot, ChatGPT, etc.). Aquí también la usamos todos los días. Solo te pedimos tres cosas:

- Anota en `NOTES.md` qué herramientas usaste y para qué.
- **Tienes que poder explicar cada línea que entregues.** En la videollamada te lo vamos a preguntar.
- Si la IA te propuso algo que no usaste, cuéntanos por qué.

## Qué vamos a mirar

Que entiendas lo que haces antes de entregarlo, que tus cambios sean pequeños y estén probados, que escribas buenos tests y que te expliques con claridad (en el código, en los commits y en `NOTES.md`). También cómo razonas cuando algo falla. No nos importa qué tan rápido lo hagas ni cuánto código escribas.

## Cómo entregar

Un repo privado al que podamos entrar, o un `.zip` sin `node_modules`. Incluye `NOTES.md` completo.

¡Mucho éxito!
