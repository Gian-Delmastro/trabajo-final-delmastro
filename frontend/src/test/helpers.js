/* Helpers para los tests: crea un JWT de prueba (sin firma real, el frontend solo lee el payload) */
function base64url(object) {
    return btoa(JSON.stringify(object)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_')
}

export function makeToken({ id = 'u1', name = 'Ana', email = 'ana@mail.com', expiresInSeconds = 3600 } = {}) {
    const payload = { id, name, email, exp: Math.floor(Date.now() / 1000) + expiresInSeconds }
    return `${base64url({ alg: 'HS256', typ: 'JWT' })}.${base64url(payload)}.firma`
}

/* Respuesta de fetch simulada */
export function jsonResponse(body, status = 200) {
    return Promise.resolve({
        ok: status >= 200 && status < 300,
        status,
        json: () => Promise.resolve(body)
    })
}
