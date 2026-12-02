import { describe, expect, it, vi } from 'vitest'
import { apiRequest, ApiError } from './apiClient'
import { getAuthToken, setAuthToken, SESSION_EXPIRED_EVENT } from '../utils/auth'
import { jsonResponse, makeToken } from '../test/helpers'

describe('apiClient', () => {
    it('arma la URL con la base del backend y manda el body como JSON', async () => {
        const fetchMock = vi.spyOn(globalThis, 'fetch').mockReturnValue(jsonResponse({ ok: true, data: 1 }))
        const result = await apiRequest('/api/auth/login', { method: 'POST', body: { email: 'a@b.com' } })

        expect(result).toEqual({ ok: true, data: 1 })
        const [url, options] = fetchMock.mock.calls[0]
        expect(url).toBe('http://api.test/api/auth/login')
        expect(options.method).toBe('POST')
        expect(options.headers['Content-Type']).toBe('application/json')
        expect(JSON.parse(options.body)).toEqual({ email: 'a@b.com' })
    })

    it('con auth:true manda el token como Bearer', async () => {
        const token = makeToken()
        setAuthToken(token)
        const fetchMock = vi.spyOn(globalThis, 'fetch').mockReturnValue(jsonResponse({ ok: true }))
        await apiRequest('/api/workspaces', { auth: true })

        expect(fetchMock.mock.calls[0][1].headers['Authorization']).toBe(`Bearer ${token}`)
    })

    it('muestra el detalle de la validacion cuando el backend lo manda', async () => {
        vi.spyOn(globalThis, 'fetch').mockReturnValue(jsonResponse({
            ok: false,
            status: 400,
            message: 'Datos de entrada invalidos',
            errors: [
                { campo: 'email', mensaje: 'El email no tiene un formato valido' },
                { campo: 'password', mensaje: 'La contrasena debe tener al menos 8 caracteres' }
            ]
        }, 400))

        const error = await apiRequest('/api/auth/register', { method: 'POST', body: {} }).catch(e => e)
        expect(error).toBeInstanceOf(ApiError)
        expect(error.status).toBe(400)
        expect(error.message).toBe('El email no tiene un formato valido. La contrasena debe tener al menos 8 caracteres')
    })

    it('usa el message del backend cuando no hay detalle', async () => {
        vi.spyOn(globalThis, 'fetch').mockReturnValue(jsonResponse({ ok: false, status: 404, message: 'User not found' }, 404))
        await expect(apiRequest('/api/users/1')).rejects.toThrow('User not found')
    })

    it('si no hay conexion lo avisa con un mensaje claro', async () => {
        vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'))
        const error = await apiRequest('/api/workspaces').catch(e => e)
        expect(error.status).toBe(0)
        expect(error.message).toMatch(/No se pudo conectar/)
    })

    it('una respuesta que no es JSON (ej: pagina de error) no rompe', async () => {
        vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: false, status: 502, json: () => Promise.reject(new Error('no json')) })
        await expect(apiRequest('/api/workspaces')).rejects.toThrow('Error inesperado del servidor (502)')
    })

    it('un 401 en una consulta autenticada cierra la sesion y avisa a la app', async () => {
        setAuthToken(makeToken())
        const listener = vi.fn()
        window.addEventListener(SESSION_EXPIRED_EVENT, listener)
        vi.spyOn(globalThis, 'fetch').mockReturnValue(jsonResponse({ ok: false, status: 401, message: 'Token invalido' }, 401))

        await expect(apiRequest('/api/workspaces', { auth: true })).rejects.toThrow()
        expect(getAuthToken()).toBeNull()
        expect(listener).toHaveBeenCalledTimes(1)
        window.removeEventListener(SESSION_EXPIRED_EVENT, listener)
    })

    it('un 401 en el login (credenciales incorrectas) NO toca la sesion ni redirige', async () => {
        const listener = vi.fn()
        window.addEventListener(SESSION_EXPIRED_EVENT, listener)
        vi.spyOn(globalThis, 'fetch').mockReturnValue(jsonResponse({ ok: false, status: 401, message: 'Credenciales invalidas' }, 401))

        await expect(apiRequest('/api/auth/login', { method: 'POST', body: {} })).rejects.toThrow('Credenciales invalidas')
        expect(listener).not.toHaveBeenCalled()
        window.removeEventListener(SESSION_EXPIRED_EVENT, listener)
    })
})
