import { z } from 'zod'

/* Un ObjectId de MongoDB son 24 caracteres hexadecimales */
const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/

export const objectIdSchema = (nombre_campo) =>
    z.string({ error: `${nombre_campo} es requerido` })
        .regex(OBJECT_ID_REGEX, `${nombre_campo} no es un id valido`)

export const emailSchema = z
    .string({ error: 'El email es requerido' })
    .trim()
    .toLowerCase()
    .max(254, 'El email es demasiado largo')
    .pipe(z.email('El email no tiene un formato valido'))

/*
Regla para contrasenas NUEVAS (registro y restablecimiento).
Maximo 72 porque bcrypt ignora todo lo que supere los 72 bytes.
En el login NO se aplica esta regla: ahi solo se compara contra el hash.
*/
export const newPasswordSchema = z
    .string({ error: 'La contrasena es requerida' })
    .min(8, 'La contrasena debe tener al menos 8 caracteres')
    .max(72, 'La contrasena no puede superar los 72 caracteres')
