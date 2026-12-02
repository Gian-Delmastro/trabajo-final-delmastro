import { z } from 'zod'
import { emailSchema, objectIdSchema } from './common.validators.js'

export const workspaceIdParamsSchema = z.object({
    workspace_id: objectIdSchema('workspace_id')
})

/* Los limites coinciden con los del modelo (nombre: 30, descripcion: 200) */
const nameSchema = z
    .string({ error: 'name es un campo requerido' })
    .trim()
    .min(1, 'name es un campo requerido')
    .max(30, 'name no puede superar los 30 caracteres')

const descriptionSchema = z
    .string()
    .trim()
    .max(200, 'description no puede superar los 200 caracteres')

export const createWorkspaceBodySchema = z.object({
    name: nameSchema,
    description: descriptionSchema.optional()
})

/* En la actualizacion solo name es obligatorio; description es opcional */
export const updateWorkspaceBodySchema = z.object({
    name: nameSchema,
    description: descriptionSchema.optional()
})

export const createMemberBodySchema = z.object({
    email: emailSchema,
    rol: z.enum(['admin', 'user'], { error: "rol debe ser 'admin' o 'user'" })
})
