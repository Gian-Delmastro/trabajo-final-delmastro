import React, { useEffect, useState } from 'react'
import { Outlet, Navigate } from 'react-router'
import { isSessionActive, getAuthToken, clearAuthToken, SESSION_EXPIRED_EVENT } from '../utils/auth'

/* 
Protege las rutas privadas.
- Si hay una sesion activa (token con formato valido y sin vencer) sigue su ruta normal
- Sino borra el token y redirecciona a login

Tambien escucha el evento que dispara apiClient cuando la API responde 401
(token vencido o invalido): vuelve a evaluar la sesion y manda al login.
*/

export default function AuthMiddleware() {
    //Solo sirve para forzar un nuevo render cuando se vence la sesion
    const [, setSessionVersion] = useState(0)

    useEffect(
        () => {
            function handleSessionExpired() {
                setSessionVersion(version => version + 1)
            }
            window.addEventListener(SESSION_EXPIRED_EVENT, handleSessionExpired)
            return () => window.removeEventListener(SESSION_EXPIRED_EVENT, handleSessionExpired)
        },
        []
    )

    if (isSessionActive()) {
        return <Outlet/>
    }

    //Si habia un token guardado es porque la sesion se vencio (si nunca inicio sesion, no mostramos el aviso)
    const session_expired = Boolean(getAuthToken())
    clearAuthToken()
    return <Navigate to='/login' replace state={{ session_expired }}/>
}
