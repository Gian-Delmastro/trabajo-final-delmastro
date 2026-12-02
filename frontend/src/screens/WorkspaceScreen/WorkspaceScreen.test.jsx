import { describe, expect, it, vi, beforeEach } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import WorkspaceScreen from './WorkspaceScreen'
import { WorkspaceProvider } from '../../Contexts/WorkspaceContext'
import * as workspaceService from '../../services/workspaceService'

vi.mock('../../services/workspaceService')

const MEMBERS = [
    { member_id: 'm1', member_nombre: 'Ana', member_rol: 'owner' },
    { member_id: 'm2', member_nombre: 'Beto', member_rol: 'admin' },
    { member_id: 'm3', member_nombre: 'Cami', member_rol: 'user' }
]

function mockApi(my_role, my_member_id) {
    workspaceService.getWorkspaceById.mockResolvedValue({
        ok: true,
        data: {
            workspace_selected: { _id: 'w1', nombre: 'Proyecto UTN', description: 'Para la materia', fecha_creacion: '2026-09-17T14:56:26.249Z' },
            my_membership: { member_id: my_member_id, rol: my_role }
        }
    })
    workspaceService.getWorkspaceMembers.mockResolvedValue({ ok: true, data: { members: MEMBERS } })
}

function renderScreen() {
    return render(
        <MemoryRouter initialEntries={['/workspace/w1']}>
            <Routes>
                <Route element={<WorkspaceProvider/>}>
                    <Route path='/workspace/:workspace_id' element={<WorkspaceScreen/>}/>
                </Route>
                <Route path='/home' element={<p>Pantalla home</p>}/>
            </Routes>
        </MemoryRouter>
    )
}

describe('WorkspaceScreen (detalle)', () => {
    beforeEach(() => vi.clearAllMocks())

    it('owner: ve datos, miembros, y todas las acciones', async () => {
        mockApi('owner', 'm1')
        renderScreen()

        expect(await screen.findByRole('heading', { name: 'Proyecto UTN' })).toBeInTheDocument()
        expect(screen.getByText('Para la materia')).toBeInTheDocument()
        expect(screen.getByText('Miembros (3)')).toBeInTheDocument()
        expect(screen.getByText('(vos)')).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Editar' })).toHaveAttribute('href', '/workspace/w1/edit')
        expect(screen.getByRole('button', { name: 'Eliminar' })).toBeInTheDocument()

        //El owner puede asignar admin o miembro
        const role_select = screen.getByLabelText('Rol:')
        expect(within(role_select).getAllByRole('option').map(o => o.value)).toEqual(['admin', 'user'])
    })

    it('admin: puede editar y agregar (solo como miembro) pero no eliminar', async () => {
        mockApi('admin', 'm2')
        renderScreen()

        await screen.findByRole('heading', { name: 'Proyecto UTN' })
        expect(screen.getByRole('link', { name: 'Editar' })).toBeInTheDocument()
        expect(screen.queryByRole('button', { name: 'Eliminar' })).not.toBeInTheDocument()
        const role_select = screen.getByLabelText('Rol:')
        expect(within(role_select).getAllByRole('option').map(o => o.value)).toEqual(['user'])
    })

    it('miembro comun: solo mira (sin acciones ni formulario)', async () => {
        mockApi('user', 'm3')
        renderScreen()

        await screen.findByRole('heading', { name: 'Proyecto UTN' })
        expect(screen.queryByRole('link', { name: 'Editar' })).not.toBeInTheDocument()
        expect(screen.queryByRole('button', { name: 'Eliminar' })).not.toBeInTheDocument()
        expect(screen.queryByText('Agregar un miembro')).not.toBeInTheDocument()
    })

    it('eliminar pide confirmacion y despues vuelve al inicio', async () => {
        mockApi('owner', 'm1')
        workspaceService.deleteWorkspace.mockResolvedValue({ ok: true })
        const user = userEvent.setup()
        renderScreen()

        await user.click(await screen.findByRole('button', { name: 'Eliminar' }))
        const dialog = await screen.findByRole('dialog')
        expect(dialog).toHaveTextContent('Proyecto UTN')
        expect(workspaceService.deleteWorkspace).not.toHaveBeenCalled() //todavia no confirmo

        await user.click(within(dialog).getByRole('button', { name: 'Eliminar' }))
        expect(await screen.findByText('Pantalla home')).toBeInTheDocument()
        expect(workspaceService.deleteWorkspace).toHaveBeenCalledWith('w1')
    })

    it('cancelar la confirmacion no elimina nada', async () => {
        mockApi('owner', 'm1')
        const user = userEvent.setup()
        renderScreen()

        await user.click(await screen.findByRole('button', { name: 'Eliminar' }))
        const dialog = await screen.findByRole('dialog')
        await user.click(within(dialog).getByRole('button', { name: 'Cancelar' }))

        expect(workspaceService.deleteWorkspace).not.toHaveBeenCalled()
        await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    })

    it('agregar un miembro llama a la API y recarga la lista', async () => {
        mockApi('owner', 'm1')
        workspaceService.addWorkspaceMember.mockResolvedValue({ ok: true })
        const user = userEvent.setup()
        renderScreen()

        await user.type(await screen.findByLabelText('Email:'), 'dani@mail.com')
        await user.click(screen.getByRole('button', { name: 'Agregar' }))

        expect(await screen.findByText(/dani@mail.com se agregó/)).toBeInTheDocument()
        //El rol por defecto es el menos privilegiado
        expect(workspaceService.addWorkspaceMember).toHaveBeenCalledWith('w1', 'dani@mail.com', 'user')
        //1 carga inicial + 1 recarga luego de agregar
        expect(workspaceService.getWorkspaceMembers).toHaveBeenCalledTimes(2)
    })

    it('si la API rechaza al agregar, muestra el motivo', async () => {
        mockApi('owner', 'm1')
        workspaceService.addWorkspaceMember.mockRejectedValue(new Error('User not found'))
        const user = userEvent.setup()
        renderScreen()

        await user.type(await screen.findByLabelText('Email:'), 'nadie@mail.com')
        await user.click(screen.getByRole('button', { name: 'Agregar' }))

        expect(await screen.findByRole('alert')).toHaveTextContent('User not found')
    })

    it('si el usuario no es miembro (403) muestra el error y permite reintentar', async () => {
        workspaceService.getWorkspaceById.mockRejectedValue(new Error('No sos miembro de este espacio de trabajo'))
        workspaceService.getWorkspaceMembers.mockRejectedValue(new Error('No sos miembro de este espacio de trabajo'))
        renderScreen()

        expect(await screen.findAllByRole('alert')).not.toHaveLength(0)
        expect(screen.getByText('No sos miembro de este espacio de trabajo')).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Reintentar' })).toBeInTheDocument()
    })
})
