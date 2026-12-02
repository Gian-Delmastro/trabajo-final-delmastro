import { z } from "zod"
import mongoose from "mongoose"

const object_id_schema = z.string().refine(
    (value) => mongoose.Types.ObjectId.isValid(value),
    "El ID no es válido"
)

export const channelParamsSchema = z.object({
    workspace_id: object_id_schema,
    channel_id: object_id_schema
})

export const workspaceChannelParamsSchema = z.object({
    workspace_id: object_id_schema
})

export const createChannelBodySchema = z.object({
    nombre: z
        .string({ error: "El nombre del canal es requerido" })
        .min(1, "El nombre del canal no puede estar vacío")
        .max(100, "El nombre del canal no puede superar los 100 caracteres"),

    descripcion: z
        .string()
        .max(1000, "La descripción no puede superar los 1000 caracteres")
        .optional()
})
