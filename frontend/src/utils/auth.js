
/*
Manejo de la sesion en el navegador.

El auth_token (JWT) se guarda en sessionStorage.
Cada pestaña mantiene su propia sesion.
Lo decodificamos SOLO para saber cuando expira y mostrar
el nombre del usuario: la validez real del token siempre
la decide el backend.
*/

const TOKEN_KEY = 'auth_token'

export function getAuthToken() {
    return sessionStorage.getItem(TOKEN_KEY)
}

export function setAuthToken(auth_token) {
    sessionStorage.setItem(TOKEN_KEY, auth_token)
}

export function clearAuthToken() {
    sessionStorage.removeItem(TOKEN_KEY)
}

/* Lee el payload (la parte del medio) de un JWT. Devuelve null si el token es invalido */
function decodeTokenPayload(auth_token) {
    try {
        const base64 = auth_token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
        const json = decodeURIComponent(
            atob(base64)
                .split('')
                .map(character => '%' + ('00' + character.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        )
        return JSON.parse(json)
    }
    catch {
        return null
    }
}

/* Datos del usuario logueado ({ id, name, email }) o null si no hay sesion activa */
export function getCurrentUser() {
    const auth_token = getAuthToken()
    if (!auth_token) {
        return null
    }
    const payload = decodeTokenPayload(auth_token)
    if (!payload || !payload.id) {
        return null
    }
    return { id: payload.id, name: payload.name, email: payload.email }
}

/* true si hay un token con formato valido y que todavia no expiro */
export function isSessionActive() {
    const auth_token = getAuthToken()
    if (!auth_token) {
        return false
    }
    const payload = decodeTokenPayload(auth_token)
    if (!payload || !payload.id) {
        return false
    }
    if (payload.exp && payload.exp * 1000 <= Date.now()) {
        return false
    }
    return true
}

/* Evento que se dispara cuando la API responde 401 a una consulta autenticada */
export const SESSION_EXPIRED_EVENT = 'session-expired'
