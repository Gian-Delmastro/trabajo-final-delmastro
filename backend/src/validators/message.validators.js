
import { z } from "zod"

export const createMessageBodySchema = z.object({
    contenido: z.string({ error: "El contenido del mensaje es requerido" })
        .min(1, "El mensaje no puede estar vacío")
        .max(5000, "El mensaje no puede superar los 5000 caracteres")
})

export const messageParamsSchema = z.object({
    workspace_id: z.string().regex(/^[0-9a-fA-F]{24}$/, "ID de workspace inválido"),
    channel_id: z.string().regex(/^[0-9a-fA-F]{24}$/, "ID de canal inválido"),
    message_id: z.string().regex(/^[0-9a-fA-F]{24}$/, "ID de mensaje inválido")
})
