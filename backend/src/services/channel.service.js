import channel_repository from "../repositories/channel.repository.js"
import message_repository from "../repositories/message.repository.js"
import ServerError from "../utils/error.util.js"

class ChannelService {
    async createChannel(name, description, workspace_id) {
        const channel = await channel_repository.createChannel(
            name,
            description,
            workspace_id
        )

        return channel
    }

    async getAllChannelsByWorkspaceId(workspace_id) {
        const channels = await channel_repository.getAllChannelsByWorkspaceId(
            workspace_id
        )

        return channels
    }

    async getChannelById(channel_id, workspace_id) {
        const channel = await channel_repository.getByIdAndWorkspaceId(
            channel_id,
            workspace_id
        )

        if (!channel) {
            throw new ServerError("Canal no encontrado", 404)
        }

        return channel
    }

    async updateChannel(channel_id, workspace_id, name, description) {
        const channel = await channel_repository.updateById(
            channel_id,
            workspace_id,
            name,
            description
        )

        if (!channel) {
            throw new ServerError("Canal no encontrado", 404)
        }

        return channel
    }

    async deleteChannel(channel_id, workspace_id) {
        const channel = await channel_repository.getByIdAndWorkspaceId(
            channel_id,
            workspace_id
        )

        if (!channel) {
            throw new ServerError("Canal no encontrado", 404)
        }

        await message_repository.deleteAllByChannelId(channel_id)

        const deleted_channel = await channel_repository.deleteById(
            channel_id,
            workspace_id
        )

        return deleted_channel
    }
}

const channel_service = new ChannelService()

export default channel_service
