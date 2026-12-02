import { clearAuthToken, getAuthToken, SESSION_EXPIRED_EVENT } from '../utils/auth'

/*
Cliente unico para hablar con la API REST.
Todos los services pasan por aca, asi el manejo de errores, del token y de la
URL base vive en un solo lugar.
*/

const API_URL = (import.meta.env.VITE_APP_URL_BACKEND || '').replace(/\/+$/, '')

if (!API_URL) {
    console.warn('[API] Falta la variable VITE_APP_URL_BACKEND en el .env: las consultas a la API van a fallar.')
}

export class ApiError extends Error {
    constructor(message, status, details) {
        super(message)
        this.name = 'ApiError'
        this.status = status
        this.details = details
    }
}

/*
El backend responde { ok, status, message } y, cuando falla la validacion de input,
suma un array `errors` con { campo, mensaje }. Si hay detalle lo mostramos en lugar
del mensaje generico, asi la persona sabe exactamente que corregir.
*/
function buildErrorMessage(response_body, status) {
    if (Array.isArray(response_body?.errors) && response_body.errors.length > 0) {
        return response_body.errors.map(error => error.mensaje).join('. ')
    }
    return response_body?.message || `Error inesperado del servidor (${status})`
}

/*
apiRequest('/api/workspaces', { method: 'POST', body: {...}, auth: true })

- auth: true agrega el header Authorization (Bearer + token de la sesion).
  Si la API responde 401 la sesion se da por terminada: se borra el token
  y se avisa a la app para que redirija al login.
- Devuelve el body de la respuesta cuando salio bien (ok: true).
- Lanza ApiError (con message en espanol y status HTTP) cuando algo falla.
*/
export async function apiRequest(path, { method = 'GET', body, auth = false } = {}) {
    const headers = {}

    if (body !== undefined) {
        headers['Content-Type'] = 'application/json'
    }
    if (auth) {
        headers['Authorization'] = `Bearer ${getAuthToken()}`
    }

    let response_http
    try {
        response_http = await fetch(
            API_URL + path,
            {
                method,
                headers,
                body: body !== undefined ? JSON.stringify(body) : undefined
            }
        )
    }
    catch {
        //fetch solo falla (reject) cuando no hay conexion con el servidor
        throw new ApiError('No se pudo conectar con el servidor. Revisa tu conexion e intenta de nuevo.', 0)
    }

    let response_body = null
    try {
        response_body = await response_http.json()
    }
    catch {
        //La respuesta no era JSON (ej: una pagina de error del hosting)
    }

    if (!response_http.ok || !response_body?.ok) {
        if (auth && response_http.status === 401) {
            clearAuthToken()
            window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT))
        }
        throw new ApiError(
            buildErrorMessage(response_body, response_http.status),
            response_http.status,
            response_body?.errors
        )
    }

    return response_body
}
