import { apiRequest } from './apiClient'

/*
Interaccion con la API de espacios de trabajo (todas requieren sesion iniciada)
*/

export function getAllWorkspaces() {
    return apiRequest('/api/workspaces', { auth: true })
}

export function getWorkspaceById(workspace_id) {
    return apiRequest(`/api/workspaces/${workspace_id}`, { auth: true })
}

export function getWorkspaceMembers(workspace_id) {
    return apiRequest(`/api/workspaces/${workspace_id}/members`, { auth: true })
}

export function createWorkspace(name, description) {
    return apiRequest('/api/workspaces', { method: 'POST', body: { name, description }, auth: true })
}

export function updateWorkspace(workspace_id, name, description) {
    return apiRequest(`/api/workspaces/${workspace_id}`, { method: 'PUT', body: { name, description }, auth: true })
}

export function deleteWorkspace(workspace_id) {
    return apiRequest(`/api/workspaces/${workspace_id}`, { method: 'DELETE', auth: true })
}

export function addWorkspaceMember(workspace_id, email, rol) {
    return apiRequest(`/api/workspaces/${workspace_id}/members`, { method: 'POST', body: { email, rol }, auth: true })
}
