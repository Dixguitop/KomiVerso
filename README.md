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
└── styles/                   base (Tailwind), animaciones y densidad
```

## Apoyo

Lyria es completamente gratuita. El único canal de apoyo económico es el botón voluntario «Cómprame un café» de Ko-fi: <https://ko-fi.com/dixguitop>. No desbloquea funciones ni cambia permisos.
