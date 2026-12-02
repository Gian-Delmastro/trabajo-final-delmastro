import { apiRequest } from './apiClient'

/* 
Interaccion con la API: endpoints publicos de autenticacion
*/

export function login(email, password) {
    return apiRequest('/api/auth/login', { method: 'POST', body: { email, password } })
}

export function register(username, email, password) {
    return apiRequest('/api/auth/register', { method: 'POST', body: { username, email, password } })
}

/* 
Reenvio de verificacion: le pasamos el email al backend para que le re-cree
el token y le envie devuelta el mail con el link de verificacion
*/
export function resendEmailVerification(email) {
    return apiRequest(`/api/auth/verify-email/${encodeURIComponent(email)}/resend`)
}

/* 
Verificamos el email enviando el token que llego por querystring desde el link del correo
*/
export function verifyEmail(verification_token) {
    return apiRequest(`/api/auth/verify-email?verification_token=${encodeURIComponent(verification_token)}`)
}

/* 
Solicitud de restablecimiento de contrasena: le pasamos el email al backend para que
(cuando el usuario exista) le envie un mail con un link para crear una contrasena nueva
*/
export function forgotPassword(email) {
    return apiRequest('/api/auth/forgot-password', { method: 'POST', body: { email } })
}

/* 
Restablecimiento de contrasena: enviamos el reset_token que llego por querystring
desde el link del mail junto con la nueva password
*/
export function resetPassword(reset_token, password) {
    return apiRequest('/api/auth/reset-password', { method: 'POST', body: { reset_token, password } })
}
