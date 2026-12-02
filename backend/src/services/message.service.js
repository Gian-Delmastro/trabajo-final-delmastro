
import message_repository from "../repositories/message.repository.js"
import channel_repository from "../repositories/channel.repository.js"
import ServerError from "../utils/error.util.js"

class MessageService {
    async createMessage(contenido, channel_id, workspace_id, user_id) {
        const channel = await channel_repository.getByIdAndWorkspaceId(
            channel_id,
            workspace_id
        )

        if (!channel) {
            throw new ServerError("Canal no encontrado", 404)
        }

        const message = await message_repository.createMessage(
            contenido,
            channel_id,
            user_id
        )

        return message
    }

    async getAllMessagesByChannelId(channel_id, workspace_id) {
        const channel = await channel_repository.getByIdAndWorkspaceId(
            channel_id,
            workspace_id
        )

        if (!channel) {
            throw new ServerError("Canal no encontrado", 404)
        }

        const messages = await message_repository.getAllMessagesByChannelId(
            channel_id
        )

        return messages
    }

    async updateMessage(message_id, channel_id, workspace_id, user_id, contenido) {
        const channel = await channel_repository.getByIdAndWorkspaceId(
            channel_id,
            workspace_id
        )

        if (!channel) {
            throw new ServerError("Canal no encontrado", 404)
        }

        const message = await message_repository.updateMessage(
            message_id,
            channel_id,
            user_id,
            contenido
        )

        if (!message) {
            throw new ServerError("Mensaje no encontrado o no tenés permiso para modificarlo", 404)
        }

        return message
    }

    async deleteMessage(message_id, channel_id, workspace_id, user_id) {
        const channel = await channel_repository.getByIdAndWorkspaceId(
            channel_id,
            workspace_id
        )

        if (!channel) {
            throw new ServerError("Canal no encontrado", 404)
        }

        const message = await message_repository.deleteMessage(
            message_id,
            channel_id,
            user_id
        )

        if (!message) {
            throw new ServerError("Mensaje no encontrado o no tenés permiso para eliminarlo", 404)
        }

        return message
    }
}

const message_service = new MessageService()

export default message_service
