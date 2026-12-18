# Prueba técnica – Desarrollador/a Full-Stack (Boosmap)

Gracias por tu interés en Boosmap. Esta prueba refleja el trabajo real del puesto: corregir errores, escribir tests, entender código que no escribiste y diagnosticar incidentes.

- **Tiempo sugerido: 3–4 horas.** No necesitas terminarlo todo; preferimos lo bien hecho a lo extenso.
- **Plazo de entrega: 3 días** desde que recibes el enlace.
- Después habrá una **revisión en vivo de 30 minutos** donde recorreremos tu solución y haremos un pequeño cambio juntos.

## Cómo empezar

1. Haz clic en **Use this template → Create a new repository** y crea una copia **privada** a tu nombre. No hagas fork ni abras Pull Requests contra este repositorio.
2. Invita a quien te envió la prueba como colaborador de tu repositorio (o entrega un `.zip`).
3. Trabaja con commits pequeños y mensajes claros.

## Qué contiene el proyecto

Una mini aplicación de seguimiento de entregas (last-mile):

| Carpeta | Contenido |
| --- | --- |
| `backend-node/` | API en Node.js + TypeScript (Express, PostgreSQL, Vitest) |
| `backend-go/` | La misma API en Go (net/http, PostgreSQL) |
| `frontend/` | Interfaz en React + TypeScript (Vite, Vitest) |
| `db/init.sql` | Esquema y datos de ejemplo |
| `docker-compose.yml` | PostgreSQL y la API |
| `INCIDENT.md`, `logs/` | Reporte de incidente para diagnosticar |

**Elige un solo backend** (Node.js/TypeScript **o** Go) y trabaja solo en ese. Go suma puntos, pero no es obligatorio. El frontend es común.

## Qué debes hacer

Los detalles están en [`ISSUES.md`](./ISSUES.md) e [`INCIDENT.md`](./INCIDENT.md):

1. **Levantar el proyecto** con Docker y corregir lo que lo impida.
2. **Corregir los errores del backend** que elijas (los tests existentes fallan hasta que lo logres).
3. **Agregar el endpoint nuevo** con validación y tests.
4. **Corregir el error del frontend** y agregar el filtro por estado.
5. **Analizar el incidente** y escribir tu diagnóstico.
6. **Completar `NOTES.md`** con tus decisiones y el registro de uso de IA.

### Cómo levantarlo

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

## Uso de IA

Puedes usar herramientas de IA (Claude, Copilot, ChatGPT, etc.). Es parte del trabajo diario en Boosmap. Reglas:

- Registra en `NOTES.md` qué herramientas usaste y para qué.
- **Debes poder explicar cada línea que entregas.** En la revisión en vivo te lo vamos a pedir.
- Si la IA propuso algo que descartaste, cuéntanos por qué.

## Qué evaluamos

Entender antes de entregar, cambios pequeños y probados, tests, comunicación clara (código, commits, `NOTES.md`) y cómo razonas ante un incidente. No evaluamos velocidad ni cantidad de código.

## Entrega

Repositorio privado con acceso para nuestro equipo, o un `.zip` sin `node_modules`. Incluye `NOTES.md` completo.

¡Éxito!
