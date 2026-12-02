
import express from "express"

import authMiddleware from "../middlewares/auth.middleware.js"
import workspaceMiddleware from "../middlewares/workspace.middleware.js"
import validate from "../middlewares/validate.middleware.js"

import {
    createMessage,
    getAllMessagesByChannelId,
    updateMessage,
    deleteMessage
} from "../controllers/message.controller.js"

import {
    createMessageBodySchema,
    messageParamsSchema
} from "../validators/message.validators.js"

import {
    createChannel,
    getAllChannelsByWorkspaceId,
    getChannelById,
    updateChannel,
    deleteChannel
} from "../controllers/channel.controller.js"

import {
    channelParamsSchema,
    workspaceChannelParamsSchema,
    createChannelBodySchema
} from "../validators/channel.validators.js"

const channel_router = express.Router({ mergeParams: true })

// Listar canales de un workspace
channel_router.get(
    "/",
    authMiddleware,
    validate({ params: workspaceChannelParamsSchema }),
    workspaceMiddleware([]),
    getAllChannelsByWorkspaceId
)

// Obtener un canal específico
channel_router.get(
    "/:channel_id",
    authMiddleware,
    validate({ params: channelParamsSchema }),
    workspaceMiddleware([]),
    getChannelById
)

// Crear canal
channel_router.post(
    "/",
    authMiddleware,
    validate({
        params: workspaceChannelParamsSchema,
        body: createChannelBodySchema
    }),
    workspaceMiddleware(["admin", "owner"]),
    createChannel
)

// Actualizar canal
channel_router.put(
    "/:channel_id",
    authMiddleware,
    validate({
        params: channelParamsSchema,
        body: createChannelBodySchema
    }),
    workspaceMiddleware(["admin", "owner"]),
    updateChannel
)

// Eliminar canal
channel_router.delete(
    "/:channel_id",
    authMiddleware,
    validate({ params: channelParamsSchema }),
    workspaceMiddleware(["admin", "owner"]),
    deleteChannel
)

// Obtener los mensajes de un canal
channel_router.get(
    "/:channel_id/messages",
    authMiddleware,
    validate({ params: channelParamsSchema }),
    workspaceMiddleware([]),
    getAllMessagesByChannelId
)

// Enviar un mensaje a un canal
channel_router.post(
    "/:channel_id/messages",
    authMiddleware,
    validate({
        params: channelParamsSchema,
        body: createMessageBodySchema
    }),
    workspaceMiddleware([]),
    createMessage
)

// Editar un mensaje propio
channel_router.put(
    "/:channel_id/messages/:message_id",
    authMiddleware,
    validate({
        params: messageParamsSchema,
        body: createMessageBodySchema
    }),
    workspaceMiddleware([]),
    updateMessage
)

// Eliminar un mensaje propio
channel_router.delete(
    "/:channel_id/messages/:message_id",
    authMiddleware,
    validate({ params: messageParamsSchema }),
    workspaceMiddleware([]),
    deleteMessage
)

export default channel_router
