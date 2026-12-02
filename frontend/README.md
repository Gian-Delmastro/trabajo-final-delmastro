# Slack Clone - Frontend

Aplicación web de comunicación colaborativa inspirada en Slack, desarrollada con React. Permite a los usuarios gestionar espacios de trabajo, administrar integrantes y comunicarse mediante canales y mensajes.

Este proyecto forma parte de un trabajo integrador de la Diplomatura Web Full Stack y se conecta con una API REST desarrollada con Node.js, Express y MongoDB.

## Tecnologías utilizadas

- **React:** desarrollo de la interfaz de usuario mediante componentes.
- **Vite:** herramienta de desarrollo y compilación.
- **JavaScript:** lógica de la aplicación.
- **React Router:** navegación y gestión de rutas.
- **CSS:** estilos y diseño responsive.
- **Fetch API:** comunicación con el backend mediante solicitudes HTTP.
- **Session Storage:** almacenamiento del token de autenticación durante la sesión.

## Requisitos previos

- Node.js 20 o superior.
- npm.
- Backend del proyecto en funcionamiento.

## Instalación

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresar a la carpeta del proyecto:

```bash
cd slack-clone-frontend
```

Instalar las dependencias:

```bash
npm install
```

## Variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
VITE_APP_URL_BACKEND=http://localhost:8080
```

Esta variable define la URL base del backend al que se realizan las solicitudes HTTP.

Para trabajar en local, el backend debe estar ejecutándose en `http://localhost:8080`.

**Importante:** no subir archivos `.env` con configuraciones privadas al repositorio.

## Ejecución

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Por defecto, Vite inicia la aplicación en:

```text
http://localhost:5173
```

Para generar la versión optimizada de producción:

```bash
npm run build
```

Para ejecutar una vista previa de la compilación:

```bash
npm run preview
```

## Funcionalidades principales

### Autenticación

- Registro de usuarios.
- Inicio de sesión.
- Verificación de correo electrónico.
- Reenvío del correo de verificación.
- Solicitud de recuperación de contraseña.
- Restablecimiento de contraseña.
- Cierre de sesión.

El token JWT recibido al iniciar sesión se almacena en `sessionStorage` y se utiliza para realizar solicitudes a los endpoints protegidos del backend.

### Espacios de trabajo

- Visualización de los espacios de trabajo del usuario.
- Creación de espacios de trabajo.
- Consulta de sus integrantes.
- Edición de espacios de trabajo.
- Eliminación de espacios de trabajo.

### Integrantes y roles

La interfaz permite consultar los integrantes de cada espacio de trabajo y administrar nuevas membresías según los permisos del usuario.

Se contemplan tres roles:

- **Owner:** propietario del espacio de trabajo.
- **Admin:** administrador.
- **User:** integrante.

Las opciones disponibles en la interfaz dependen del rol, mientras que el backend realiza las verificaciones definitivas de autorización.

### Canales

- Visualización de los canales de un espacio de trabajo.
- Creación de canales.
- Edición de canales.
- Eliminación de canales.
- Navegación entre canales.

La administración de canales está disponible para los usuarios con permisos de `owner` o `admin`.

### Mensajes

- Visualización de los mensajes de un canal.
- Envío de mensajes.
- Edición de mensajes propios.
- Eliminación de mensajes propios.

La interfaz presenta los mensajes en un área de conversación con desplazamiento independiente y un formulario para enviar nuevos mensajes.

## Integración con el backend

El frontend consume la API REST del proyecto para realizar las operaciones de autenticación, gestión de usuarios, espacios de trabajo, integrantes, canales y mensajes.

La URL base de la API se obtiene de la variable de entorno:

```env
VITE_APP_URL_BACKEND=http://localhost:8080
```

Las solicitudes a endpoints protegidos incluyen el token JWT en el encabezado `Authorization`:

```http
Authorization: Bearer TU_TOKEN
```

El backend se encarga de validar la autenticación, los permisos y las operaciones solicitadas.

## Diseño responsive

La interfaz está diseñada para adaptarse a distintos tamaños de pantalla, desde dispositivos móviles hasta pantallas de escritorio.

Se busca mantener una navegación clara y una experiencia de uso consistente en las distintas resoluciones.

## Integración con el backend

Para ejecutar la aplicación completa en local:

1. Configurar las variables de entorno del backend.
2. Iniciar el backend.
3. Configurar `VITE_APP_URL_BACKEND` en el frontend.
4. Iniciar el frontend.

Una vez ejecutados ambos proyectos, la aplicación queda disponible para utilizar sus funcionalidades.

## Autor

Proyecto desarrollado como trabajo integrador de la Diplomatura Web Full Stack.