import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

/*
jsdom todavia no implementa el elemento <dialog> (showModal / close):
lo simulamos para poder testear la ventana de confirmacion.
*/
if (!HTMLDialogElement.prototype.showModal) {
    HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', '') }
    HTMLDialogElement.prototype.close = function () { this.removeAttribute('open') }
}

//Variable de entorno que usa apiClient
vi.stubEnv('VITE_APP_URL_BACKEND', 'http://api.test')

afterEach(() => {
    cleanup()
    localStorage.clear()
    vi.restoreAllMocks()
})
