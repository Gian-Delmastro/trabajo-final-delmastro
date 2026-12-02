import dotenv from 'dotenv'

/* 
Carga en process.env las variables de entorno definidas en el archivo .env
*/
dotenv.config()

const ENVIRONMENT = {
    MONGO_DB_URI: process.env.MONGO_DB_URI,
    MONGO_DB_NAME: process.env.MONGO_DB_NAME,
    JWT_SECRET_KEY: process.env.JWT_SECRET_KEY,
    /* Duracion del token de sesion (formato de jsonwebtoken: '15m', '1h', '1d', '7d'...) */
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1d',
    GMAIL_USER: process.env.GMAIL_USER,
    GMAIL_PASSWORD: process.env.GMAIL_PASSWORD,
    URL_BACKEND: process.env.URL_BACKEND,
    /* Sin slash final, para poder compararlo contra el header Origin en CORS */
    URL_FRONTEND: process.env.URL_FRONTEND?.replace(/\/+$/, ''),
    PORT: process.env.PORT || 8080,
    LOGGER_PRIVATE_KEY: process.env.LOGGER_PRIVATE_KEY
}

/*
Variables sin las cuales la API no puede funcionar: fallamos al arrancar con un
mensaje claro, en vez de descubrirlo en medio de un request (ej: jwt.sign sin secreto)
*/
const REQUIRED_VARIABLES = ['MONGO_DB_URI', 'MONGO_DB_NAME', 'JWT_SECRET_KEY']
const missing_variables = REQUIRED_VARIABLES.filter(name => !ENVIRONMENT[name])

if (missing_variables.length > 0) {
    throw new Error(
        `Faltan variables de entorno obligatorias en el .env: ${missing_variables.join(', ')}`
    )
}

/* Estas no frenan el arranque, pero algunas funcionalidades no van a andar */
const RECOMMENDED_VARIABLES = ['URL_FRONTEND', 'GMAIL_USER', 'GMAIL_PASSWORD', 'LOGGER_PRIVATE_KEY']
const unset_variables = RECOMMENDED_VARIABLES.filter(name => !ENVIRONMENT[name])

if (unset_variables.length > 0) {
    console.warn(
        `[ENV] Variables sin definir (algunas funciones no van a andar): ${unset_variables.join(', ')}`
    )
}

export default ENVIRONMENT
