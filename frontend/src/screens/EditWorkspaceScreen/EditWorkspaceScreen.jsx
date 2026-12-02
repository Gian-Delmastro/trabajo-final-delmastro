import React from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import useRequest from '../../hooks/useRequest'
import { updateWorkspace } from '../../services/workspaceService'
import { useWorkspaceContext } from '../../Contexts/WorkspaceContext'
import { canManageWorkspace } from '../../utils/members'
import WorkspaceForm from '../../Components/WorkspaceForm/WorkspaceForm'
import Alert from '../../Components/Alert/Alert'

/*
Pantalla /workspace/:workspace_id/edit
Los datos actuales vienen del WorkspaceContext. Solo owner y admin pueden editar
(el backend tambien lo valida y responde 403 si no).
*/
function EditWorkspaceScreen() {
  const { workspace_id } = useParams()
  const { workspace, my_membership, workspace_loading, workspace_error, reloadWorkspace } = useWorkspaceContext()
  const { loading, error, sendRequest } = useRequest()
  const navigate = useNavigate()

  async function handleSubmit(name, description) {
    const result = await sendRequest(() => updateWorkspace(workspace_id, name, description))
    if (result) {
      //El contexto sigue montado: refrescamos sus datos antes de volver al detalle
      await reloadWorkspace()
      navigate(`/workspace/${workspace_id}`)
    }
  }

  return (
    <div className='form-screen'>
      <div className='form-card'>
        <h1 className='form-title form-title--wrap'>Editar espacio de trabajo</h1>
        {
          workspace_loading && !workspace
          &&
          <p className='form-subtitle'>Cargando…</p>
        }
        {
          workspace_error
          &&
          <div className='form-stack'>
            <Alert type='error'>{workspace_error}</Alert>
          </div>
        }
        {
          workspace && my_membership && !canManageWorkspace(my_membership.rol)
          &&
          <div className='form-stack'>
            <Alert type='error'>No tenés permisos para editar este espacio de trabajo.</Alert>
          </div>
        }
        {
          workspace && my_membership && canManageWorkspace(my_membership.rol)
          &&
          <WorkspaceForm
            key={workspace._id}
            initialValues={{ name: workspace.nombre, description: workspace.description ?? '' }}
            onSubmit={handleSubmit}
            loading={loading}
            error={error}
            submitLabel='Guardar cambios'
            loadingLabel='Guardando…'
          />
        }
        <p className='form-footer'>
          <Link to={`/workspace/${workspace_id}`}>Volver al espacio de trabajo</Link>
        </p>
      </div>
    </div>
  )
}

export default EditWorkspaceScreen
