
import React from 'react'
import { useNavigate } from 'react-router'
import useRequest from '../../hooks/useRequest'
import { createWorkspace } from '../../services/workspaceService'
import WorkspaceForm from '../../Components/WorkspaceForm/WorkspaceForm'
import './CreateWorkspaceScreen.css'

function CreateWorkspaceScreen() {
    const { loading, error, sendRequest } = useRequest()
    const navigate = useNavigate()

    async function handleSubmit(name, description) {
        const result = await sendRequest(() => createWorkspace(name, description))

        if (result) {
            navigate(`/workspace/${result.data.workspace_created._id}`)
        }
    }

    return (
        <div className='create-workspace-screen'>
            <div className='create-workspace-card'>
                <div className='create-workspace-card__header'>
                    <span className='create-workspace-card__eyebrow'>
                        NUEVO ESPACIO
                    </span>

                    <h1 className='create-workspace-card__title'>
                        Creá tu espacio de trabajo
                    </h1>

                    <p className='create-workspace-card__subtitle'>
                        Elegí un nombre que tu equipo pueda reconocer fácilmente.
                        Podrás modificarlo cuando quieras.
                    </p>
                </div>

                <WorkspaceForm
                    onSubmit={handleSubmit}
                    loading={loading}
                    error={error}
                    submitLabel='Crear espacio de trabajo'
                    loadingLabel='Creando…'
                />
            </div>
        </div>
    )
}

export default CreateWorkspaceScreen
