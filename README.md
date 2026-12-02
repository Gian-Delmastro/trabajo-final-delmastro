# Slack Clone — Trabajo integrador final (Full-Stack React + Express)

Clon de Slack: aplicación web completa con **frontend en React** y **backend en Express + MongoDB**.
Los usuarios se registran (con verificación por email), inician sesión con JWT, crean espacios de trabajo
y administran sus miembros según el rol (owner / admin / user).

```
.
├── backend/    API REST (Node.js + Express + MongoDB)   → ver backend/README.md (endpoints, middlewares, arquitectura)
└── Frontend/   Aplicación web (React + Vite)              → ver Frontend/README.md (pantallas, estructura)
```

## Despliegues públicos

| | URL |
|---|---|
| Backend (API) | _completar_ |
| Frontend (Web) | _completar_ |
| Documentación Swagger | _`<URL del backend>`/api/docs_ |

## Cómo correrlo en local

Se necesita Node.js 20 o superior y una base MongoDB (por ejemplo, un cluster gratuito de MongoDB Atlas).

```bash
# 1) Backend
cd backend
npm install
cp .env.example .env        # completar MONGO_DB_URI, MONGO_DB_NAME, JWT_SECRET_KEY, Gmail, etc.
npm run dev                 # http://localhost:8080  (Swagger en /api/docs)

# 2) Frontend (en otra terminal)
cd Frontend
npm install
cp .env.example .env        # VITE_APP_URL_BACKEND=http://localhost:8080
npm run dev                 # http://localhost:5173
```

Para que el registro funcione de punta a punta hace falta configurar en el backend `GMAIL_USER` y
`GMAIL_PASSWORD` (contraseña de aplicación de Gmail) y `URL_FRONTEND=http://localhost:5173`, porque el mail
de verificación lleva un link al frontend.

### Tests

```bash
cd backend  && npm test     # 17 tests de la API (validación, JWT, 404; no necesitan base de datos)
cd Frontend && npm test     # 32 tests (sesión, cliente de API, pantallas, formularios)
```

## Despliegue

1. **Backend** (Vercel, o Render/Railway): cargar las variables del `.env` en el hosting. `URL_FRONTEND` debe ser la URL
   del frontend desplegado (sin `/` final); es la única que acepta CORS.
2. **Frontend** (Vercel): cargar `VITE_APP_URL_BACKEND` con la URL del backend desplegado y volver a desplegar.
3. Probar el flujo completo: registrarse → llegar el mail → verificar → iniciar sesión → crear un espacio de trabajo.

## Cumplimiento de la consigna

| Requisito | Estado |
|---|---|
| Frontend React (Vite), responsivo 2000px → 320px | ✅ (CSS pensado para ese rango; revisar a ojo en el navegador antes de entregar) |
| Backend Node.js + Express, MongoDB | ✅ |
| Arquitectura `routes → controllers → services → repositories` | ✅ |
| Middlewares: CORS, validación de input, errores centralizados, autenticación JWT | ✅ |
| bcrypt, JWT con expiración (Bearer), dotenv, nodemailer | ✅ |
| Verificación por email al registrarse (endpoint de verificación) | ✅ |
| CRUD completo de la entidad principal (espacios de trabajo) | ✅ backend y frontend |
| Entidad relacionada con `ref` + `populate` (miembros) | ✅ modelo y listado/alta; ⚠️ falta editar y quitar miembros |
| Rutas sensibles protegidas con JWT | ✅ |
| Pantallas: registro/login, listado, detalle, crear/editar/borrar | ✅ para espacios de trabajo; ⚠️ pendiente para la entidad relacionada |
| README completo + colección de Postman | ✅ (`backend/README.md`, `backend/docs/`, se regenera con `npm run postman`) |
| Repos en GitHub + despliegues públicos | ⏳ pendiente |

**Pendiente principal:** canales (y mensajes) con CRUD completo en backend y frontend. Completa el requisito de
"entidad relacionada con crear/editar/borrar" y es lo que convierte el proyecto en un Slack.
