import express from 'express'
import { getUserById, getUsers } from '../controllers/user.controller.js'
import authMiddleware from '../middlewares/auth.middleware.js'
import validate from '../middlewares/validate.middleware.js'
import { userIdParamsSchema } from '../validators/user.validators.js'

const user_router = express.Router()

/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: Lista todos los usuarios
 *     description: |
 *       Devuelve los usuarios registrados. Requiere token (Bearer). El hash de la
 *       contrasena nunca se incluye en la respuesta.
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de usuarios
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok: { type: 'boolean' }
 *                 message: { type: 'string' }
 *                 status: { type: 'integer' }
 *                 data:
 *                   type: object
 *                   properties:
 *                     users:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/User'
 *             example:
 *               message: Get users list
 *               ok: true
 *               status: 200
 *               data:
 *                 users:
 *                   - _id: 6aabff9a190ff6061955c889
 *                     nombre: maria
 *                     email: maria@mail.com
 *                     fecha_creacion: '2026-09-17T14:56:26.249Z'
 *                     activo: true
 *                     email_verificado: true
 *       400:
 *         description: Header Authorization ausente o mal formado
 *       401:
 *         description: Token invalido o expirado
 *       500:
 *         $ref: '#/components/responses/ServerError500'
 *       503:
 *         $ref: '#/components/responses/ServiceUnavailable503'
 */
user_router.get(
    '/',
    authMiddleware,
    getUsers
)

/**
 * @openapi
 * /api/users/{user_id}:
 *   get:
 *     summary: Obtiene un usuario por su id
 *     description: |
 *       Busca el usuario por ObjectId de MongoDB. Requiere token (Bearer).
 *       El hash de la contrasena nunca se incluye en la respuesta.
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: user_id
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId del usuario en MongoDB
 *         example: 6aabff9a190ff6061955c889
 *     responses:
 *       200:
 *         description: Usuario encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok: { type: 'boolean' }
 *                 message: { type: 'string' }
 *                 status: { type: 'integer' }
 *                 data:
 *                   type: object
 *                   properties:
 *                     user:
 *                       $ref: '#/components/schemas/User'
 *             example:
 *               message: Get user details successfully
 *               status: 200
 *               ok: true
 *               data:
 *                 user:
 *                   _id: 6aabff9a190ff6061955c889
 *                   nombre: maria
 *                   email: maria@mail.com
 *                   fecha_creacion: '2026-09-17T14:56:26.249Z'
 *                   activo: true
 *                   email_verificado: true
 *       400:
 *         description: user_id con formato invalido, o header Authorization ausente/mal formado
 *       401:
 *         description: Token invalido o expirado
 *       404:
 *         description: No existe un usuario con ese id
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               ok: false
 *               status: 404
 *               message: User not found
 *       500:
 *         description: Error inesperado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               ok: false
 *               status: 500
 *               message: Internal server error
 *       503:
 *         $ref: '#/components/responses/ServiceUnavailable503'
 */
user_router.get(
    '/:user_id',
    authMiddleware,
    validate({ params: userIdParamsSchema }),
    getUserById
)

export default user_router
