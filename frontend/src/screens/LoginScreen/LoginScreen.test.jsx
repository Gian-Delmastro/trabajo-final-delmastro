import { describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import LoginScreen from './LoginScreen'
import * as authService from '../../services/authService'
import { getAuthToken } from '../../utils/auth'
import { makeToken } from '../../test/helpers'

vi.mock('../../services/authService')

function renderLogin(entry = '/login') {
    return render(
        <MemoryRouter initialEntries={[entry]}>
            <Routes>
                <Route path='/login' element={<LoginScreen/>}/>
                <Route path='/' element={<p>Inicio</p>}/>
            </Routes>
        </MemoryRouter>
    )
}

describe('LoginScreen', () => {
    it('avisa cuando la sesion se vencio', () => {
        renderLogin({ pathname: '/login', state: { session_expired: true } })
        expect(screen.getByText(/Tu sesión venció/)).toBeInTheDocument()
    })

    it('si el login sale bien guarda el token y va al inicio', async () => {
        const token = makeToken()
        authService.login.mockResolvedValue({ ok: true, data: { auth_token: token } })
        const user = userEvent.setup()
        renderLogin()

        await user.type(screen.getByLabelText(/Email/), 'ana@mail.com')
        await user.type(screen.getByLabelText(/Password/), 'clave-segura-1')
        await user.click(screen.getByRole('button', { name: /iniciar sesión/i }))

        expect(await screen.findByText('Inicio')).toBeInTheDocument()
        expect(authService.login).toHaveBeenCalledWith('ana@mail.com', 'clave-segura-1')
        expect(getAuthToken()).toBe(token)
    })

    it('si falla muestra el error del backend y no guarda nada', async () => {
        authService.login.mockRejectedValue(new Error('Credenciales invalidas'))
        const user = userEvent.setup()
        renderLogin()

        await user.type(screen.getByLabelText(/Email/), 'ana@mail.com')
        await user.type(screen.getByLabelText(/Password/), 'mala')
        await user.click(screen.getByRole('button', { name: /iniciar sesión/i }))

        expect(await screen.findByRole('alert')).toHaveTextContent('Credenciales invalidas')
        await waitFor(() => expect(getAuthToken()).toBeNull())
    })
})
