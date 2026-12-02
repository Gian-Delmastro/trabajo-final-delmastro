# Slack Clone – Trabajo Integrador Full Stack

Aplicación web de comunicación y colaboración inspirada en Slack, desarrollada como trabajo integrador de la Diplomatura Full Stack.

El proyecto permite a los usuarios registrarse, verificar su correo electrónico, iniciar sesión y trabajar en espacios de trabajo compartidos. Dentro de cada espacio pueden administrar miembros, crear canales y comunicarse mediante mensajes.

La aplicación está desarrollada con **React en el frontend** y **Node.js, Express y MongoDB en el backend**, con una API REST para la comunicación entre ambas partes.

## Demo y repositorio

- **Aplicación web:** https://trabajo-final-delmastro.vercel.app
- **API Backend:** https://trabajo-final-delmastro-backend.vercel.app
- **Documentación Swagger:** https://trabajo-final-delmastro-backend.vercel.app/api/docs
- **Repositorio GitHub:** https://github.com/Gian-Delmastro/trabajo-final-delmastro

## Tecnologías utilizadas

### Frontend
- React
- Vite
- JavaScript
- CSS
- React Router

### Backend
- Node.js
- Express 5
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- Bcrypt
- Nodemailer
- Zod
- Swagger / OpenAPI
- CORS

## Funcionalidades principales

### Usuarios y autenticación
- Registro de usuarios.
- Inicio y cierre de sesión.
- Contraseñas almacenadas mediante hashing.
- Autenticación mediante tokens JWT.
- Verificación de correo electrónico.
- Reenvío del correo de verificación.
- Recuperación y restablecimiento de contraseña.

### Espacios de trabajo
- Creación de espacios de trabajo.
- Consulta de espacios disponibles.
- Edición y eliminación de espacios.
- Administración de miembros.
- Incorporación de usuarios mediante correo electrónico.
- Gestión de roles y permisos.

### Canales
- Creación de canales dentro de un espacio de trabajo.
- Consulta de canales.
- Edición de canales.
- Eliminación de canales.

### Mensajes
- Consulta de mensajes de un canal.
- Envío de mensajes.
- Edición de mensajes.
- Eliminación de mensajes.

## Arquitectura del proyecto

El repositorio contiene el frontend y el backend dentro de un mismo proyecto:

```text
trabajo-final-delmastro/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── docs/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── validators/
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── screens/
│   │   └── services/
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
└── README.md
```

### Organización del backend

El backend utiliza una arquitectura por capas para separar responsabilidades:

- **Routes:** definen los endpoints de la API.
- **Controllers:** reciben las solicitudes HTTP y gestionan las respuestas.
- **Services:** contienen la lógica de negocio.
- **Repositories:** centralizan el acceso a la base de datos.
- **Models:** definen los modelos y estructuras de MongoDB.
- **Middlewares:** gestionan autenticación, permisos, validaciones y errores.
- **Validators:** definen los esquemas de validación de datos.
- **Config:** contiene la configuración de la aplicación y sus dependencias.
- **Utils:** agrupa funciones auxiliares.

## Instalación y ejecución local

### Requisitos previos

Para ejecutar el proyecto localmente se necesita:

- Node.js 20 o superior.
- npm.
- Una base de datos MongoDB.
- Una cuenta de Gmail y una contraseña de aplicación para el envío de correos electrónicos.

### 1. Clonar el repositorio

```bash
git clone https://github.com/Gian-Delmastro/trabajo-final-delmastro.git
cd trabajo-final-delmastro
```

### 2. Configurar el backend

Ingresar a la carpeta del backend:

```bash
cd backend
npm install
```

Crear un archivo `.env` tomando como referencia `.env.example` y completar las variables de entorno necesarias:

```env
MONGO_DB_URI=mongodb+srv://usuario:password@cluster.mongodb.net
MONGO_DB_NAME=nombre-db
JWT_SECRET_KEY=clave-secreta-larga-y-segura
PORT=8080
JWT_EXPIRES_IN=1d
URL_FRONTEND=http://localhost:5173
URL_BACKEND=http://localhost:8080
GMAIL_USER=tu-correo@gmail.com
GMAIL_PASSWORD=tu-contraseña-de-aplicacion
LOGGER_PRIVATE_KEY=clave-privada-para-logs
```

Iniciar el servidor en modo desarrollo:

```bash
npm run dev
```

El backend quedará disponible en:

`http://localhost:8080`

La documentación de la API estará disponible en:

`http://localhost:8080/api/docs`

### 3. Configurar el frontend

Abrir otra terminal y volver a la carpeta raíz del proyecto. Luego ingresar al frontend:

```bash
cd frontend
npm install
```

Crear un archivo `.env` tomando como referencia `.env.example`:

```env
VITE_APP_URL_BACKEND=http://localhost:8080
```

Iniciar el frontend:

```bash
npm run dev
```

La aplicación estará disponible en:

`http://localhost:5173`

## Documentación de la API

La API REST cuenta con documentación interactiva desarrollada con Swagger y OpenAPI.

Desde Swagger es posible consultar los endpoints disponibles, sus parámetros, esquemas y respuestas, además de probar las solicitudes.

**Documentación online:**  
https://trabajo-final-delmastro-backend.vercel.app/api/docs

La API organiza sus recursos principalmente bajo los siguientes grupos:

- `/api/auth`: registro, autenticación y verificación de usuarios.
- `/api/users`: consulta de usuarios.
- `/api/workspaces`: administración de espacios de trabajo, miembros, canales y mensajes.

Los endpoints protegidos requieren autenticación mediante JWT, enviado en el encabezado HTTP:

```http
Authorization: Bearer <token>
```

## Base de datos

El proyecto utiliza MongoDB como sistema de almacenamiento, con Mongoose para la definición de modelos y las operaciones de persistencia.

Se almacenan los datos correspondientes a usuarios, espacios de trabajo, miembros, canales y mensajes.

La conexión se configura mediante variables de entorno para mantener las credenciales fuera del código fuente.

## Seguridad

El proyecto incorpora diferentes mecanismos de seguridad:

- Hashing de contraseñas mediante Bcrypt.
- Autenticación basada en JWT.
- Verificación de correo electrónico.
- Validación de datos de entrada mediante Zod.
- Middleware para proteger rutas y controlar permisos.
- Variables de entorno para configuraciones y credenciales.
- Registro de solicitudes mediante un sistema de logs que protege la información almacenada.

## Despliegue

La aplicación se encuentra desplegada en Vercel:

- Frontend: https://trabajo-final-delmastro.vercel.app
- Backend: https://trabajo-final-delmastro-backend.vercel.app

El frontend consume la API mediante la variable de entorno `VITE_APP_URL_BACKEND`, configurada con la URL pública del backend en el entorno de producción.

## Autor

**Gianluca Delmastro**

Proyecto desarrollado como trabajo integrador de la Diplomatura Full Stack.