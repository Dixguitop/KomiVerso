# Rutas dinámicas y sincronización automática

## Rutas
- `/` inicio · `/search` · `/library` · `/calendar` · `/profile` · `/admin` (protegida)
- `/<slug>` obra (p. ej. `/solo-leveling`) · `/<slug>/capitulo-<n>` lector · `/obra/<id>` enlace antiguo por id
- Cualquier otra ruta → 404 con el diseño de KōmiVerso.
- Sin dependencias nuevas: `src/utils/routes.js` + `src/hooks/useNavigation.js` sincronizan el estado con la URL (History API; atrás/adelante del navegador funcionan).
- `vercel.json` envía `/:slug` a `api/page.js`, que devuelve el `index.html` con título, description, canonical, Open Graph, Twitter Cards y JSON-LD de la obra. Si la API falla, devuelve el HTML normal.

## Despliegue (orden recomendado)
1. **Backend (Render)**: sube el código, define variables (`.env.example`: `ADMIN_EMAILS`, `CRON_SECRET`…) y ejecuta `npx prisma db push` (solo AÑADE: columnas `slug`, `syncedAt`, `syncError` nulas y la tabla `SyncRun`; no toca datos). Al arrancar rellena sola los slugs de las 6026 obras.
2. **Vercel**: variables `CRON_SECRET` (igual que en Render) y opcional `SYNC_API_URL`; `VITE_API_URL` si no usas el valor por defecto. Redespliega.
3. Entra con tu cuenta (cuyo correo está en `ADMIN_EMAILS`) a `/admin`.

## Límites reales
- Vercel Hobby: un cron al día como máximo, con hora aproximada (puede variar hasta ~1 h). `0 8 * * *` UTC = 3:00 a. m. Bogotá. El cambio de hora se hace en `vercel.json`.
- Render gratis se duerme: por eso el cron lo dispara Vercel (despierta el servidor). `SYNC_NODE_CRON=true` solo sirve si tu servidor no se duerme.
- Las fuentes (ManhwaWeb y Olympus) no ofrecen avisos/webhooks: se consulta obra por obra. «Actualizar todas» revisa un lote (`SYNC_BATCH_SIZE`, 500) de obras no finalizadas, las menos comprobadas primero; «Revisión completa» consulta todo.
- Las obras que la fuente no conoce (404) se registran como «sin fuente», nunca como éxito.

## Programación automática
- Diario (08:00 UTC = 3:00 a. m. Bogotá): lote inteligente de obras no finalizadas (`SYNC_BATCH_SIZE`).
- Semanal, domingos (09:00 UTC = 4:00 a. m. Bogotá): revisión completa de todo el catálogo.
- Vercel Hobby permite 2 crons; la hora exacta puede variar hasta ~1 h.
- Mientras corre una sincronización el servidor se auto-visita cada 4 min para que Render gratis no lo duerma a mitad.
