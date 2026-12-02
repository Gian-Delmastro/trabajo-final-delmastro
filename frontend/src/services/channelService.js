
import { apiRequest } from './apiClient'

/*
Interaccion con la API de canales.
Todas las operaciones requieren sesion iniciada.
*/

export function getAllChannels(workspace_id) {
    return apiRequest(`/api/workspaces/${workspace_id}/channels`, {
        auth: true
    })
}

export function getChannelById(workspace_id, channel_id) {
    return apiRequest(`/api/workspaces/${workspace_id}/channels/${channel_id}`, {
        auth: true
    })
}

export function createChannel(workspace_id, name, description) {
    return apiRequest(`/api/workspaces/${workspace_id}/channels`, {
        method: 'POST',
        body: {
            nombre: name,
            descripcion: description
        },
        auth: true
    })
}

export function updateChannel(workspace_id, channel_id, name, description) {
    return apiRequest(`/api/workspaces/${workspace_id}/channels/${channel_id}`, {
        method: 'PUT',
        body: {
            nombre: name,
            descripcion: description
        },
        auth: true
    })
}

export function deleteChannel(workspace_id, channel_id) {
    return apiRequest(`/api/workspaces/${workspace_id}/channels/${channel_id}`, {
        method: 'DELETE',
        auth: true
    })
}
