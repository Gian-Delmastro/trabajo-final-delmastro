import { z } from 'zod'
import { objectIdSchema } from './common.validators.js'

export const userIdParamsSchema = z.object({
    user_id: objectIdSchema('user_id')
})
