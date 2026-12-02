import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import AuthMiddleware from './AuthMiddleware'
import { setAuthToken } from '../utils/auth'
import { makeToken } from '../test/helpers'

function renderApp() {
    return render(
        <MemoryRouter initialEntries={['/privada']}>
            <Routes>
                <Route element={<AuthMiddleware/>}>
                    <Route path='/privada' element={<p>Contenido privado</p>}/>
                </Route>
                <Route path='/login' element={<p>Pantalla de login</p>}/>
            </Routes>
        </MemoryRouter>
    )
}

describe('AuthMiddleware', () => {
    it('sin sesion redirige al login', () => {
        renderApp()
        expect(screen.getByText('Pantalla de login')).toBeInTheDocument()
        expect(screen.queryByText('Contenido privado')).not.toBeInTheDocument()
    })

    it('con una sesion vigente deja pasar', () => {
        setAuthToken(makeToken())
        renderApp()
        expect(screen.getByText('Contenido privado')).toBeInTheDocument()
    })

    it('con un token vencido redirige al login y lo borra', () => {
        setAuthToken(makeToken({ expiresInSeconds: -10 }))
        renderApp()
        expect(screen.getByText('Pantalla de login')).toBeInTheDocument()
        expect(localStorage.getItem('auth_token')).toBeNull()
    })
})
