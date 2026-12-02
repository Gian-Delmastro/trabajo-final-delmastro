import channel_service from "../services/channel.service.js"

export async function createChannel(request, response) {
    const { nombre, descripcion } = request.body
    const { workspace_id } = request.params

    const channel = await channel_service.createChannel(
        nombre,
        descripcion,
        workspace_id
    )

    response.status(201).send({
        ok: true,
        message: "Canal creado correctamente",
        data: channel
    })
}

export async function getAllChannelsByWorkspaceId(request, response) {
    const { workspace_id } = request.params

    const channels = await channel_service.getAllChannelsByWorkspaceId(
        workspace_id
    )

    response.send({
        ok: true,
        message: "Canales obtenidos correctamente",
        data: channels
    })
}

export async function getChannelById(request, response) {
    const { workspace_id, channel_id } = request.params

    const channel = await channel_service.getChannelById(
        channel_id,
        workspace_id
    )

    response.send({
        ok: true,
        message: "Canal obtenido correctamente",
        data: channel
    })
}

export async function updateChannel(request, response) {
    const { workspace_id, channel_id } = request.params
    const { nombre, descripcion } = request.body

    const channel = await channel_service.updateChannel(
        channel_id,
        workspace_id,
        nombre,
        descripcion
    )

    response.send({
        ok: true,
        message: "Canal actualizado correctamente",
        data: channel
    })
}

export async function deleteChannel(request, response) {
    const { workspace_id, channel_id } = request.params

    const channel = await channel_service.deleteChannel(
        channel_id,
        workspace_id
    )

    response.send({
        ok: true,
        message: "Canal eliminado correctamente",
        data: channel
    })
}
