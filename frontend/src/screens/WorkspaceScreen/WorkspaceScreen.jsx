
import React, { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { FaArrowLeft } from 'react-icons/fa6'
import { useWorkspaceContext } from '../../Contexts/WorkspaceContext'
import useRequest from '../../hooks/useRequest'
import { deleteWorkspace } from '../../services/workspaceService'
import { canManageWorkspace, ROLE_LABELS } from '../../utils/members'
import MemberList from '../../Components/MemberList/MemberList'
import AddMemberForm from '../../Components/AddMemberForm/AddMemberForm'
import ConfirmDialog from '../../Components/ConfirmDialog/ConfirmDialog'
import Alert from '../../Components/Alert/Alert'
import './WorkspaceScreen.css'

const WORKSPACE_AVATAR_URL = 'https://a.slack-edge.com/80588/img/avatars-teams/ava_0018-88.png'

function formatDate(date_string) {
  return new Date(date_string).toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

function WorkspaceScreen() {
  const { workspace_id } = useParams()
  const navigate = useNavigate()

  const {
    workspace,
    my_membership,
    members,
    workspace_loading,
    workspace_error,
    members_loading,
    members_error,
    reloadWorkspace,
    reloadMembers
  } = useWorkspaceContext()

  const [show_delete_dialog, setShowDeleteDialog] = useState(false)

  const {
    loading: delete_loading,
    error: delete_error,
    sendRequest: sendDeleteRequest,
    reset: resetDelete
  } = useRequest()

  async function handleDelete() {
    const result = await sendDeleteRequest(() => deleteWorkspace(workspace_id))

    if (result) {
      navigate('/home')
    }
  }

  function closeDeleteDialog() {
    setShowDeleteDialog(false)
    resetDelete()
  }

  if (workspace_loading && !workspace) {
    return (
      <div className='page'>
        <p className='workspace-screen__status'>
          Cargando espacio de trabajo…
        </p>
      </div>
    )
  }

  if (workspace_error || !workspace) {
    return (
      <div className='page'>
        <Link className='back-link' to='/home'>
          <FaArrowLeft aria-hidden='true' /> Mis espacios de trabajo
        </Link>

        <Alert type='error'>
          {workspace_error ?? 'No se pudo cargar el espacio de trabajo.'}
        </Alert>

        <button type='button' className='btn' onClick={reloadWorkspace}>
          Reintentar
        </button>
      </div>
    )
  }

  const my_role = my_membership?.rol
  const can_manage = canManageWorkspace(my_role)

  return (
    <div className='page'>
      <Link className='back-link' to='/home'>
        <FaArrowLeft aria-hidden='true' /> Mis espacios de trabajo
      </Link>

      <section className='workspace-header'>
        <img
          className='workspace-header__avatar'
          src={WORKSPACE_AVATAR_URL}
          alt=''
        />

        <div className='workspace-header__info'>
          <h1 className='workspace-header__name'>{workspace.nombre}</h1>

          <p className='workspace-header__description'>
            {workspace.description || 'Este espacio de trabajo no tiene descripción.'}
          </p>

          <p className='workspace-header__meta'>
            Creado el {formatDate(workspace.fecha_creacion)}
            {
              my_role &&
              <>
                {' '}· Tu rol:{' '}
                <span className={`role-badge role-badge--${my_role}`}>
                  {ROLE_LABELS[my_role]}
                </span>
              </>
            }
          </p>
        </div>

        {
          can_manage &&
          <div className='workspace-header__actions'>
            <Link className='btn' to={`/workspace/${workspace_id}/edit`}>
              Editar
            </Link>

            {
              my_role === 'owner' &&
              <button
                type='button'
                className='btn btn--danger'
                onClick={() => setShowDeleteDialog(true)}
              >
                Eliminar
              </button>
            }
          </div>
        }
      </section>

      <section className='workspace-section'>
        <h2 className='workspace-section__title'>
          Miembros ({members.length})
        </h2>

        {
          members_error &&
          <>
            <Alert type='error'>{members_error}</Alert>

            <button type='button' className='btn' onClick={reloadMembers}>
              Reintentar
            </button>
          </>
        }

        {
          members_loading && members.length === 0 &&
          <p className='workspace-screen__status'>
            Cargando miembros…
          </p>
        }

        {
          !members_error && !(members_loading && members.length === 0) &&
          <MemberList
            members={members}
            my_member_id={my_membership?.member_id}
          />
        }

        {
          can_manage &&
          <AddMemberForm
            workspace_id={workspace_id}
            my_role={my_role}
            onAdded={reloadMembers}
          />
        }
      </section>

      <ConfirmDialog
        open={show_delete_dialog}
        title='Eliminar espacio de trabajo'
        confirmLabel='Eliminar'
        loadingLabel='Eliminando…'
        loading={delete_loading}
        error={delete_error}
        onConfirm={handleDelete}
        onCancel={closeDeleteDialog}
      >
        Vas a eliminar <strong>{workspace.nombre}</strong> y se van a quitar todos sus miembros.
        Esta acción no se puede deshacer.
      </ConfirmDialog>
    </div>
  )
}

export default WorkspaceScreen
