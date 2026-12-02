import { describe, expect, it } from 'vitest'
import { clearAuthToken, getCurrentUser, isSessionActive, setAuthToken } from './auth'
import { makeToken } from '../test/helpers'

describe('sesion (utils/auth)', () => {
    it('sin token no hay sesion', () => {
        expect(isSessionActive()).toBe(false)
        expect(getCurrentUser()).toBeNull()
    })

    it('un token vigente es una sesion activa y expone el usuario', () => {
        setAuthToken(makeToken({ id: 'abc', name: 'Gianluca' }))
        expect(isSessionActive()).toBe(true)
        expect(getCurrentUser()).toMatchObject({ id: 'abc', name: 'Gianluca' })
    })

    it('un token vencido NO es una sesion activa', () => {
        setAuthToken(makeToken({ expiresInSeconds: -60 }))
        expect(isSessionActive()).toBe(false)
    })

    it('un token con basura no rompe nada', () => {
        setAuthToken('esto-no-es-un-jwt')
        expect(isSessionActive()).toBe(false)
        expect(getCurrentUser()).toBeNull()
    })

    it('un token de verificacion de email (sin id) no cuenta como sesion', () => {
        const payload = btoa(JSON.stringify({ email: 'a@b.com', purpose: 'email_verification' }))
        setAuthToken(`x.${payload}.y`)
        expect(isSessionActive()).toBe(false)
    })

    it('clearAuthToken cierra la sesion', () => {
        setAuthToken(makeToken())
        clearAuthToken()
        expect(isSessionActive()).toBe(false)
    })
})
