# Lyria

Lector web de manga, manhwa y manhua construido con React, Vite y Tailwind. Consume el catálogo, la autenticación, los comentarios, el progreso y el feedback desde el backend de Lyria (`komiverso-server` en Render, nombre técnico que se mantiene hasta migrar el servicio) (variable `VITE_API_URL`).

## Requisitos

- Node.js 18 o superior
- npm

## Uso

```bash
npm install
npm run dev
npm run build
npm run preview
```

`npm run dev` sirve la app en `http://localhost:5173` (con `host: true` para probar desde el móvil en la misma red). `npm run build` genera `dist/` con archivos estáticos.

## Configuración

| Variable | Uso | Valor por defecto |
| --- | --- | --- |
| `VITE_API_URL` | URL base de la API del backend | `https://komiverso-server.onrender.com/api` |

## Almacenamiento local

`src/services/storageShim.js` expone `window.storage` sobre `localStorage` con el prefijo `mangaverso:` (se conserva para no borrar las preferencias y sesiones ya guardadas). Se guardan ahí las preferencias (`prefs`), la sesión (`session`), el historial (`history:<email>`), la biblioteca de respaldo (`library:<email>`), los marcadores (`bookmarks:<mangaId>:<chapterId>`) y la posición del botón flotante (`fabPos`).

## Estructura

```
src/
├── main.jsx                  punto de entrada
├── App.jsx                   proveedores y layout
├── components/
│   ├── common/               Btn, Modal, Field, Avatar, Reveal, ProxyImg, ShelfRow, LoginPrompt, ErrorBoundary
│   ├── lyria/                LyriaArt, LyriaState, LyriaLoader, CrashScreen, MaintenanceScreen, OfflineBanner, WelcomeCard
│   ├── layout/               AppLayout, TabPages, TopBar, BottomNav, FloatingButtons, ThemedRoot
│   ├── navigation/           SideDrawer, DrawerMenu, DrawerScreen, drawerScreens
│   ├── modals/               AuthModals, SocialModal, ReportModal, SuggestionModal, TextInfoModal
│   ├── manga/                portadas, ficha de la obra, capítulos, filtros y resultados de búsqueda
│   ├── reader/               contenido, cabecera, barra de progreso, herramientas y navegación de capítulos
│   ├── library/              pestañas, cuadrícula, lista e historial
│   ├── profile/              avatar, cabecera, estadísticas, títulos, logros y edición
│   ├── comments/             sección, formulario y comentarios
│   └── settings/             controles de preferencias y pantallas de ajustes
├── pages/                    Home, Search, Manga, Reader, Library, Calendar, Profile
├── hooks/                    navegación, biblioteca, historial, datos y ajustes del lector, etc.
├── contexts/                 tema e idioma, autenticación
├── services/                 API, catálogo, autenticación, progreso, biblioteca, comentarios, feedback, almacenamiento
├── utils/                    capítulos, formato, gamificación, imágenes, novelas, URLs de recursos
├── constants/                catálogo, temas, idiomas, navegación, preferencias, enlaces y traducciones
└── styles/                   base (Tailwind), animaciones, densidad y lyria.css (ilustraciones)
```

## Ilustraciones de Lyria

Las 10 ilustraciones viven en `src/assets/lyria/` (WebP con transparencia) y se registran **una sola vez** en `src/constants/illustrations.js`. La app nunca referencia un archivo: pide una *escena* a `LyriaState`, `LyriaLoader` o `LyriaArt` y el registro decide la pose.

| Escena | Pose | Dónde se usa |
| --- | --- | --- |
| `loading` | dormida + rueda de carga | pantalla inicial, carga de páginas y secciones |
| `reading` | leyendo | preparar capítulos, carga de capítulos de una obra, historial vacío |
| `welcome` | de pie con su peluche | invitación a iniciar sesión (biblioteca, perfil) |
| `empty` / `unavailable` | encogida de hombros | favoritos y listas vacías, obra no disponible, sin capítulos, vacíos del perfil |
| `noResults` | pensativa con «?» | búsquedas sin resultados, sin recomendaciones |
| `error` | llorando | errores de conexión, de carga de páginas/imágenes, de envío, error inesperado |
| `notFound` | cartel 404 | rutas inexistentes |
| `maintenance` | casco y llave | pantalla de mantenimiento, sincronización en curso (admin) |
| `success` | guiño y corazón | gracias tras enviar reporte/sugerencia, fin de capítulo, sin comentarios, logros, bienvenida |
| `avatar` | retrato circular | avatar por defecto del perfil, aviso sin conexión, menú lateral |

- El resplandor y la sombra usan `--accent`, por lo que siguen al tema y al color de acento. Las animaciones son solo `transform`/`opacity` y se desactivan con `prefers-reduced-motion`.
- Las ilustraciones 404 y mantenimiento incluyen su rótulo en español dentro de la imagen.
- **Modo mantenimiento** (sin tocar el backend): define `VITE_MAINTENANCE=true` en Vercel y redespliega, o haz que la API responda `503` con `{ "maintenance": true }`. Un 503 normal no se interpreta como mantenimiento.
- Para añadir una pose nueva: coloca el WebP en `src/assets/lyria/`, impórtalo en `illustrations.js` y asígnale una escena.

## Apoyo

Lyria es completamente gratuita. El único canal de apoyo económico es el botón voluntario «Cómprame un café» de Ko-fi: <https://ko-fi.com/dixguitop>. No desbloquea funciones ni cambia permisos.
