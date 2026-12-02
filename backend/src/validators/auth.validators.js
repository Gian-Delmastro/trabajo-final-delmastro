import { z } from 'zod'
import { emailSchema, newPasswordSchema } from './common.validators.js'

export const registerBodySchema = z.object({
    username: z
        .string({ error: 'El username es requerido' })
        .trim()
        .min(2, 'El username debe tener al menos 2 caracteres')
        .max(50, 'El username no puede superar los 50 caracteres'),
    email: emailSchema,
    password: newPasswordSchema
})

export const loginBodySchema = z.object({
    email: emailSchema,
    password: z
        .string({ error: 'La contrasena es requerida' })
        .min(1, 'La contrasena es requerida')
})

export const verifyEmailQuerySchema = z.object({
    verification_token: z
        .string({ error: 'El token de verificacion es requerido' })
        .min(1, 'El token de verificacion es requerido')
})

export const resendVerificationParamsSchema = z.object({
    email: emailSchema
})

export const forgotPasswordBodySchema = z.object({
    email: emailSchema
})

export const resetPasswordBodySchema = z.object({
    reset_token: z
        .string({ error: 'El token de restablecimiento es requerido' })
        .min(1, 'El token de restablecimiento es requerido'),
    password: newPasswordSchema
})
