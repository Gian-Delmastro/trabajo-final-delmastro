import mongoose from "mongoose"
import { CHANNEL_COLLECTION_NAME } from "./channel.model.js"
import { USER_COLLECTION_NAME } from "./user.model.js"

const messageSchema = new mongoose.Schema(
    {
        contenido: {
            type: String,
            required: true,
            maxlength: 5000
        },
        fk_id_canal: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: CHANNEL_COLLECTION_NAME
        },
        fk_id_usuario: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: USER_COLLECTION_NAME
        },
        fecha_creacion: {
            type: Date,
            default: Date.now
        }
    }
)

export const MESSAGE_COLLECTION_NAME = 'Mensaje'

const Message = mongoose.model(MESSAGE_COLLECTION_NAME, messageSchema)

export default Message
