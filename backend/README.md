# Slack Clone - Backend

API REST desarrollada con Node.js, Express y MongoDB para una aplicación de comunicación colaborativa inspirada en Slack.

El backend permite gestionar usuarios, autenticación, espacios de trabajo, membresías, canales y mensajes.

## Tecnologías utilizadas

- **Node.js:** entorno de ejecución.
- **Express 5:** framework para la API REST.
- **MongoDB:** base de datos NoSQL.
- **Mongoose:** modelado y conexión con MongoDB.
- **JWT (jsonwebtoken):** autenticación mediante tokens.
- **Bcrypt:** hash de contraseñas.
- **Nodemailer:** envío de correos electrónicos.
- **Zod:** validación de datos de entrada.
- **Swagger / OpenAPI 3.1:** documentación interactiva de la API.
- **Dotenv:** gestión de variables de entorno.
- **CORS:** configuración de acceso desde el frontend.

## Requisitos previos

- Node.js 20 o superior.
- npm.
- Una base de datos MongoDB (local o MongoDB Atlas).
- Una cuenta de Gmail con contraseña de aplicación para el envío de correos.

## Instalación

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresar a la carpeta del proyecto:

```bash
cd slack-clone-backend
```

Instalar las dependencias:

```bash
npm install
```

## Variables de entorno

Crear un archivo `.env` en la raíz del proyecto, tomando como referencia `.env.example`.

```env
MONGO_DB_URI=mongodb+srv://usuario:password@cluster.mongodb.net
MONGO_DB_NAME=nombre-db
JWT_SECRET_KEY=cambiame-por-un-texto-largo-y-aleatorio
PORT=8080
JWT_EXPIRES_IN=1d
URL_FRONTEND=http://localhost:5173
URL_BACKEND=http://localhost:8080
GMAIL_USER=tu-correo@gmail.com
GMAIL_PASSWORD=tu-contraseña-de-aplicacion
LOGGER_PRIVATE_KEY=cambiame-por-otro-texto-largo
```

### Descripción de las variables

| Variable | Descripción |
|---|---|
| `MONGO_DB_URI` | URI de conexión a MongoDB. |
| `MONGO_DB_NAME` | Nombre de la base de datos. |
| `JWT_SECRET_KEY` | Clave secreta utilizada para firmar y verificar JWT. |
| `PORT` | Puerto del servidor. Por defecto, `8080`. |
| `JWT_EXPIRES_IN` | Duración del token de sesión. Por defecto, `1d`. |
| `URL_FRONTEND` | URL del frontend, utilizada para CORS y enlaces de verificación y recuperación. |
| `URL_BACKEND` | URL del backend. |
| `GMAIL_USER` | Cuenta de Gmail utilizada para enviar correos. |
| `GMAIL_PASSWORD` | Contraseña de aplicación de Gmail. |
| `LOGGER_PRIVATE_KEY` | Clave utilizada para cifrar los registros de solicitudes. |

Las variables `MONGO_DB_URI`, `MONGO_DB_NAME` y `JWT_SECRET_KEY` son obligatorias para iniciar el servidor.

Las variables de correo, frontend y cifrado del logger son recomendadas para utilizar todas las funcionalidades.

**Importante:** no subir el archivo `.env` al repositorio. Contiene credenciales y claves privadas. Utilizar `.env.example` como plantilla.

## Ejecución

Iniciar el servidor en modo desarrollo:

```bash
npm run dev
```

Iniciar el servidor en modo producción:

```bash
npm start
```

Por defecto, el backend estará disponible en:

```text
http://localhost:8080
```

## Documentación de la API

La API cuenta con documentación interactiva generada mediante Swagger y OpenAPI 3.1.

- **Swagger UI:** `http://localhost:8080/api/docs`
- **OpenAPI JSON:** `http://localhost:8080/api/docs/openapi.json`

La documentación se genera a partir de los comentarios OpenAPI definidos en los archivos de rutas.

## Arquitectura del proyecto

El backend utiliza una arquitectura por capas para separar responsabilidades y facilitar el mantenimiento del código.

```text
src/
├── config/
├── controllers/
├── docs/
├── middlewares/
├── models/
├── repositories/
├── routes/
├── services/
├── utils/
├── validators/
└── main.js
```

### Responsabilidades

- **config:** configuración de MongoDB, variables de entorno y servicios externos.
- **controllers:** reciben las solicitudes HTTP y construyen las respuestas.
- **docs:** configuración de Swagger y OpenAPI.
- **middlewares:** autenticación, autorización, validaciones, logging y manejo de errores.
- **models:** esquemas y modelos de MongoDB mediante Mongoose.
- **repositories:** operaciones de acceso y persistencia de datos.
- **routes:** definición y organización de los endpoints.
- **services:** lógica de negocio y reglas de la aplicación.
- **utils:** funciones auxiliares, hash de contraseñas, plantillas de correo y manejo de errores.
- **validators:** esquemas de validación con Zod.

## Funcionalidades principales

### Autenticación y usuarios

- Registro de usuarios.
- Verificación de correo electrónico.
- Inicio de sesión.
- Autenticación mediante JWT.
- Reenvío del correo de verificación.
- Recuperación y restablecimiento de contraseñas.
- Consulta de usuarios.

Las contraseñas se almacenan mediante hash bcrypt.

Los tokens de sesión tienen una duración configurable mediante `JWT_EXPIRES_IN` (por defecto, un día).

Los tokens de verificación de correo tienen una duración de 7 días y los de recuperación de contraseña, de 1 hora.

### Espacios de trabajo

- Crear espacios de trabajo.
- Consultar espacios de trabajo.
- Obtener información de un espacio de trabajo.
- Actualizar espacios de trabajo.
- Eliminar espacios de trabajo.
- Consultar sus integrantes.
- Agregar nuevos integrantes mediante su correo electrónico.

Al crear un espacio de trabajo, el usuario creador obtiene automáticamente el rol de `owner`.

### Membresías y roles

La aplicación utiliza tres roles:

| Rol | Permisos |
|---|---|
| `owner` | Control total del espacio de trabajo. |
| `admin` | Puede actualizar el espacio de trabajo, administrar canales y agregar integrantes con rol `user`. |
| `user` | Puede consultar el espacio de trabajo, sus integrantes y canales, además de participar en conversaciones. |

Los permisos se verifican desde el backend mediante middlewares y lógica de negocio.

### Canales

- Crear canales.
- Consultar canales de un espacio de trabajo.
- Obtener un canal por su identificador.
- Actualizar canales.
- Eliminar canales.

La administración de canales está restringida a los roles `owner` y `admin`.

### Mensajes

- Consultar mensajes de un canal.
- Enviar mensajes.
- Editar mensajes propios.
- Eliminar mensajes propios.

Los mensajes están asociados a un canal y a su autor. Las operaciones verifican que el canal pertenezca al espacio de trabajo correspondiente.

## Autenticación de endpoints protegidos

Los endpoints protegidos requieren un JWT en el encabezado HTTP `Authorization`.

```http
Authorization: Bearer TU_TOKEN
```

El token se obtiene al iniciar sesión mediante:

```http
POST /api/auth/login
```

El middleware de autenticación verifica la validez del token y consulta MongoDB para comprobar que el usuario exista y su cuenta permanezca activa.

## Endpoints principales

Todos los endpoints de la API utilizan el prefijo `/api`.

### Auth

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/auth/register` | Registrar usuario. |
| POST | `/auth/login` | Iniciar sesión. |
| GET | `/auth/verify-email` | Verificar correo electrónico. |
| GET | `/auth/verify-email/:email/resend` | Reenviar verificación. |
| POST | `/auth/forgot-password` | Solicitar recuperación de contraseña. |
| POST | `/auth/reset-password` | Restablecer contraseña. |

### Users

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/users` | Consultar usuarios. |
| GET | `/users/:user_id` | Consultar usuario por ID. |

### Workspaces

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/workspaces` | Listar espacios de trabajo del usuario. |
| POST | `/workspaces` | Crear espacio de trabajo. |
| GET | `/workspaces/:workspace_id` | Consultar espacio de trabajo. |
| PUT | `/workspaces/:workspace_id` | Actualizar espacio de trabajo. |
| DELETE | `/workspaces/:workspace_id` | Eliminar espacio de trabajo. |
| GET | `/workspaces/:workspace_id/members` | Consultar integrantes. |
| POST | `/workspaces/:workspace_id/members` | Agregar integrante. |

### Channels

Los endpoints de canales están anidados dentro de un espacio de trabajo:

`/workspaces/:workspace_id/channels`

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/` | Listar canales. |
| GET | `/:channel_id` | Consultar canal. |
| POST | `/` | Crear canal. |
| PUT | `/:channel_id` | Actualizar canal. |
| DELETE | `/:channel_id` | Eliminar canal. |

### Messages

Los endpoints de mensajes también están anidados dentro de un espacio de trabajo y un canal:

`/workspaces/:workspace_id/channels/:channel_id/messages`

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/` | Listar mensajes del canal. |
| POST | `/` | Crear mensaje. |
| PUT | `/:message_id` | Editar mensaje propio. |
| DELETE | `/:message_id` | Eliminar mensaje propio. |

Para consultar los parámetros, cuerpos de solicitud, respuestas y códigos HTTP de cada operación, utilizar Swagger UI.

## Respuestas de la API

Las respuestas exitosas y los errores manejados por la API utilizan un formato JSON uniforme.

Respuesta exitosa:

```json
{
  "ok": true,
  "status": 200,
  "message": "Operación realizada correctamente",
  "data": {}
}
```

Respuesta de error:

```json
{
  "ok": false,
  "status": 400,
  "message": "Descripción del error"
}
```

Los errores inesperados se centralizan mediante un middleware de manejo de errores.

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor en modo desarrollo con reinicio automático. |
| `npm start` | Inicia el servidor. |
| `npm test` | Ejecuta las pruebas con Node.js Test Runner. |
| `npm run postman` | Genera la colección de Postman a partir de la documentación OpenAPI. |
| `npm run descifrar-log:db` | Ejecuta el script para descifrar registros almacenados en la base de datos. |

## Logging y seguridad

El backend cuenta con un middleware de logging que registra información de las solicitudes HTTP, incluyendo método, endpoint, fecha, duración, estado de respuesta y datos de identificación disponibles.

Los registros se almacenan cifrados mediante AES-256-GCM.

Las solicitudes relacionadas con autenticación excluyen información sensible del logging para evitar almacenar credenciales y tokens.

Además, se implementan:

- Hash de contraseñas con bcrypt.
- Autenticación mediante JWT.
- Validación de entradas con Zod.
- Control de acceso basado en roles.
- Manejo centralizado de errores.
- Configuración CORS para el frontend.

## Integración con el frontend

Este backend está diseñado para trabajar con el frontend desarrollado en React y Vite.

En el entorno local, el frontend debe configurar:

```env
VITE_APP_URL_BACKEND=http://localhost:8080
```

La variable `URL_FRONTEND` del backend debe apuntar a la dirección donde se ejecuta el frontend para permitir las solicitudes CORS y generar correctamente los enlaces de verificación y recuperación de contraseña.

## Autor

Proyecto desarrollado como trabajo integrador de la Diplomatura Web Full Stack.