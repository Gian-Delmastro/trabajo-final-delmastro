import { apiRequest } from './apiClient'

export function getAllMessages(workspace_id, channel_id) {
    return apiRequest(
        `/api/workspaces/${workspace_id}/channels/${channel_id}/messages`,
        {
            auth: true
        }
    )
}

export function createMessage(workspace_id, channel_id, contenido) {
    return apiRequest(
        `/api/workspaces/${workspace_id}/channels/${channel_id}/messages`,
        {
            method: 'POST',
            body: { contenido },
            auth: true
        }
    )
}

export function updateMessage(workspace_id, channel_id, message_id, contenido) {
    return apiRequest(
        `/api/workspaces/${workspace_id}/channels/${channel_id}/messages/${message_id}`,
        {
            method: 'PUT',
            body: { contenido },
            auth: true
        }
    )
}

export function deleteMessage(workspace_id, channel_id, message_id) {
    return apiRequest(
        `/api/workspaces/${workspace_id}/channels/${channel_id}/messages/${message_id}`,
        {
            method: 'DELETE',
            auth: true
        }
    )
}
