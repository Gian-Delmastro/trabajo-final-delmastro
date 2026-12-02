
import Message from "../models/message.model.js"

class MessageRepository {
    async createMessage(contenido, channel_id, user_id) {
        const result = await Message.create({
            contenido,
            fk_id_canal: channel_id,
            fk_id_usuario: user_id
        })

        return result
    }

    async getAllMessagesByChannelId(channel_id) {
        const result = await Message.find({
            fk_id_canal: channel_id
        })
            .populate("fk_id_usuario", "nombre")
            .sort({ fecha_creacion: 1 })

        return result
    }

    async updateMessage(message_id, channel_id, user_id, contenido) {
        const result = await Message.findOneAndUpdate(
            {
                _id: message_id,
                fk_id_canal: channel_id,
                fk_id_usuario: user_id
            },
            { contenido },
            { new: true, runValidators: true }
        )

        return result
    }

    async deleteMessage(message_id, channel_id, user_id) {
        const result = await Message.findOneAndDelete({
            _id: message_id,
            fk_id_canal: channel_id,
            fk_id_usuario: user_id
        })

        return result
    }

    async deleteAllByChannelId(channel_id) {
        const result = await Message.deleteMany({
            fk_id_canal: channel_id
        })

        return result
    }
}

const message_repository = new MessageRepository()

export default message_repository
