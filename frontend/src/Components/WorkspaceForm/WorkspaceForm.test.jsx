import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import WorkspaceForm, { DESCRIPTION_MAX_LENGTH, NAME_MAX_LENGTH } from './WorkspaceForm'

describe('WorkspaceForm', () => {
    it('limita el largo igual que el backend (30 y 200) y exige nombre', () => {
        render(<WorkspaceForm onSubmit={() => {}} submitLabel='Crear'/>)
        expect(NAME_MAX_LENGTH).toBe(30)
        expect(DESCRIPTION_MAX_LENGTH).toBe(200)
        const name = screen.getByLabelText(/Nombre/)
        expect(name).toBeRequired()
        expect(name).toHaveAttribute('maxlength', '30')
        expect(screen.getByLabelText(/Descripción/)).toHaveAttribute('maxlength', '200')
    })

    it('envia los datos sin espacios de mas', async () => {
        const onSubmit = vi.fn()
        const user = userEvent.setup()
        render(<WorkspaceForm onSubmit={onSubmit} submitLabel='Crear'/>)

        await user.type(screen.getByLabelText(/Nombre/), '  Proyecto UTN  ')
        await user.type(screen.getByLabelText(/Descripción/), '  Para la materia ')
        await user.click(screen.getByRole('button', { name: 'Crear' }))

        expect(onSubmit).toHaveBeenCalledWith('Proyecto UTN', 'Para la materia')
    })

    it('precarga los valores al editar', () => {
        render(
            <WorkspaceForm
                initialValues={{ name: 'Equipo', description: 'Desc' }}
                onSubmit={() => {}}
                submitLabel='Guardar cambios'
            />
        )
        expect(screen.getByLabelText(/Nombre/)).toHaveValue('Equipo')
        expect(screen.getByLabelText(/Descripción/)).toHaveValue('Desc')
    })

    it('muestra el error que viene de la API', () => {
        render(<WorkspaceForm onSubmit={() => {}} error='name no puede superar los 30 caracteres' submitLabel='Crear'/>)
        expect(screen.getByRole('alert')).toHaveTextContent('name no puede superar los 30 caracteres')
    })
})
