import React, { createContext, useCallback, useContext, useEffect } from "react"
import { Outlet, useParams } from "react-router"
import useRequest from "../hooks/useRequest"
import { getWorkspaceById, getWorkspaceMembers } from "../services/workspaceService"

/*
Este contexto guarda a nivel de ruta los datos del workspace
determinado por el workspace_id de la url /workspace/:workspace_id

Consulta dos apis:
- /api/workspaces/:workspace_id          -> datos del workspace + membresia de quien consulta (my_membership)
- /api/workspaces/:workspace_id/members  -> lista de membresias

Expone ademas:
- workspace, my_membership y members ya "desempaquetados" de la respuesta de la API
- reloadWorkspace() / reloadMembers() para volver a consultar despues de editar o agregar miembros
*/

const WorkspaceContext = createContext(null)

export function WorkspaceProvider() {

    const { workspace_id } = useParams()

    const {
        loading: workspace_loading,
        response: workspace_response,
        error: workspace_error,
        sendRequest: sendWorkspaceRequest
    } = useRequest()

    const {
        loading: members_loading,
        response: members_response,
        error: members_error,
        sendRequest: sendMembersRequest
    } = useRequest()

    const reloadWorkspace = useCallback(
        () => sendWorkspaceRequest(() => getWorkspaceById(workspace_id)),
        [sendWorkspaceRequest, workspace_id]
    )

    const reloadMembers = useCallback(
        () => sendMembersRequest(() => getWorkspaceMembers(workspace_id)),
        [sendMembersRequest, workspace_id]
    )

    //Al entrar a un workspace (o cambiar de workspace) traemos sus datos y sus miembros
    useEffect(
        () => {
            reloadWorkspace()
            reloadMembers()
        },
        [reloadWorkspace, reloadMembers]
    )

    return (
        <WorkspaceContext.Provider
            value={
                {
                    workspace_loading,
                    workspace_response,
                    workspace_error,
                    members_loading,
                    members_response,
                    members_error,
                    workspace: workspace_response?.data.workspace_selected ?? null,
                    my_membership: workspace_response?.data.my_membership ?? null,
                    members: members_response?.data.members ?? [],
                    reloadWorkspace,
                    reloadMembers
                }
            }
        >
            <Outlet/>
        </WorkspaceContext.Provider>
    )
}

export function useWorkspaceContext() {
    return useContext(WorkspaceContext)
}
