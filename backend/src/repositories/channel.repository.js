
import Channel from "../models/channel.model.js"

class ChannelRepository {
    async createChannel(name, description, workspace_id) {
        const result = await Channel.create({
            nombre: name,
            descripcion: description,
            fk_id_espacio_trabajo: workspace_id
        })

        return result
    }

    async getAllChannelsByWorkspaceId(workspace_id) {
        const result = await Channel.find({
            fk_id_espacio_trabajo: workspace_id
        })

        return result
    }

    async getByIdAndWorkspaceId(channel_id, workspace_id) {
        const result = await Channel.findOne({
            _id: channel_id,
            fk_id_espacio_trabajo: workspace_id
        })

        return result
    }

    async updateById(channel_id, workspace_id, name, description) {
        const result = await Channel.findOneAndUpdate(
            {
                _id: channel_id,
                fk_id_espacio_trabajo: workspace_id
            },
            {
                nombre: name,
                descripcion: description
            },
            {
                new: true,
                runValidators: true
            }
        )

        return result
    }

    async deleteById(channel_id, workspace_id) {
        const result = await Channel.findOneAndDelete({
            _id: channel_id,
            fk_id_espacio_trabajo: workspace_id
        })

        return result
    }
}

const channel_repository = new ChannelRepository()

export default channel_repository
