
import message_service from "../services/message.service.js"

export async function createMessage(request, response) {
    const { contenido } = request.body
    const { workspace_id, channel_id } = request.params
    const user_id = request.user.id

    const message = await message_service.createMessage(
        contenido,
        channel_id,
        workspace_id,
        user_id
    )

    response.status(201).send({
        ok: true,
        message: "Mensaje enviado correctamente",
        data: message
    })
}

export async function getAllMessagesByChannelId(request, response) {
    const { workspace_id, channel_id } = request.params

    const messages = await message_service.getAllMessagesByChannelId(
        channel_id,
        workspace_id
    )

    response.send({
        ok: true,
        message: "Mensajes obtenidos correctamente",
        data: messages
    })
}

export async function updateMessage(request, response) {
    const { workspace_id, channel_id, message_id } = request.params
    const { contenido } = request.body
    const user_id = request.user.id

    const message = await message_service.updateMessage(
        message_id,
        channel_id,
        workspace_id,
        user_id,
        contenido
    )

    response.send({
        ok: true,
        message: "Mensaje actualizado correctamente",
        data: message
    })
}

export async function deleteMessage(request, response) {
    const { workspace_id, channel_id, message_id } = request.params
    const user_id = request.user.id

    await message_service.deleteMessage(
        message_id,
        channel_id,
        workspace_id,
        user_id
    )

    response.send({
        ok: true,
        message: "Mensaje eliminado correctamente"
    })
}
