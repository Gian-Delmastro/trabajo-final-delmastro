import connectMongoDB from "./config/mongo.config.js";
import express from 'express'
import errorHandlerMiddleware from "./middlewares/error.middleware.js";
import notFoundMiddleware from "./middlewares/not-found.middleware.js";
import loggerMiddleware from "./middlewares/logger.middleware.js";
import auth_router from "./routes/auth.router.js";
import user_router from "./routes/user.router.js";
import workspace_router from "./routes/workspace.router.js";
import cors from 'cors'
import ENVIRONMENT from "./config/environment.config.js";
import swaggerUi from "swagger-ui-express";
import openapiSpec from "./docs/openapi.config.js";


const PORT = ENVIRONMENT.PORT
const app = express()


/*
CORS: solo aceptamos requests desde el frontend (URL_FRONTEND).
Si URL_FRONTEND no esta definida, CORS queda deshabilitado (el navegador bloquea los requests
de otros origenes) en vez de abrirse a todo el mundo. Postman/curl no se ven afectados por CORS.
*/
app.use(cors({
    origin: ENVIRONMENT.URL_FRONTEND ? [ENVIRONMENT.URL_FRONTEND] : false
}))
app.use(express.json())

/*
Documentacion con Swagger UI
- UI interactiva:  GET /api/docs
- Spec descargable: GET /api/docs/openapi.json
*/
app.get('/api/docs/openapi.json', (request, response) => {
    response.json(openapiSpec)
})
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openapiSpec))

app.use(async (req, res, next) => {
    try {
        await connectMongoDB();
        next();
    } catch (error) {
        console.error("Error conectando MongoDB:", error);

        res.status(503).json({
            message: "No se pudo conectar a la base de datos"
        });
    }
});


/*
Middleware de Logger
Registra cada consulta en la coleccion RequestLog (IP, User-Agent, URL, endpoint, metodo, timestamp, status, tiempo de ejecucion y user_id si requiere autenticacion)
Se monta despues de la conexion a MongoDB y antes de los routers, para que el logger tenga acceso a la DB y pueda registrar todas las consultas
No se registra el body en ninguna ruta /api/auth (login, register, forgot-password, reset-password, verify-email) ni la query string de esas rutas
*/
app.use(loggerMiddleware);


app.use('/api/auth', auth_router)
app.use('/api/users', user_router)
app.use('/api/workspaces', workspace_router)

//Cualquier ruta que no matcheo con ningun router => 404
app.use(notFoundMiddleware)

//Siempre al final: recibe los errores de todo lo anterior
app.use(errorHandlerMiddleware)


/*
En Vercel (serverless) no hay que escuchar en un puerto: Vercel usa la app exportada.
Localmente y en hostings tradicionales (Render, Railway, etc.) si hay que hacer listen.
*/
if (!process.env.VERCEL) {
    app.listen(
        PORT,
        () => {
            console.log(
                `El servidor se esta escuchando correctamente en http://localhost:${PORT}`
            )
        }
    )
}

export default app
