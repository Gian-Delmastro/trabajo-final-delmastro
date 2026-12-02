import jwt from 'jsonwebtoken'
import ENVIRONMENT from '../config/environment.config.js'
import ServerError from '../utils/error.util.js'
import user_repository from '../repositories/user.repository.js'

async function authMiddleware(request, response, next) {
    try {
        const auth_header = request.headers.authorization

        if (!auth_header) {
            throw new ServerError('Auth header is required', 400)
        }

        const auth_token = auth_header.split(' ')[1]

        if (!auth_token) {
            throw new ServerError('Auth header is malformed', 400)
        }

        const { id } = jwt.verify(
            auth_token,
            ENVIRONMENT.JWT_SECRET_KEY
        )

        // Rechazamos tokens que no sean de sesión.
        if (!id) {
            throw new jwt.JsonWebTokenError('Token de sesión inválido')
        }

        // Buscamos al usuario en MongoDB.
        const user = await user_repository.getById(id)

        // Comprobamos que exista y que su cuenta esté activa.
        if (!user || !user.activo) {
            throw new ServerError('Usuario no autorizado', 401)
        }

        // Guardamos los datos actuales del usuario en la request.
        request.user = {
            id: user._id,
            name: user.nombre,
            email: user.email
        }

        next()

    } catch (error) {
        if (
            error instanceof jwt.JsonWebTokenError
            || error instanceof jwt.NotBeforeError
            || error instanceof jwt.TokenExpiredError
        ) {
            return response.status(401).send({
                ok: false,
                status: 401,
                message: 'Auth token is invalid!'
            })
        }

        if (error.status) {
            return response.status(error.status).send({
                ok: false,
                status: error.status,
                message: error.message
            })
        }

        console.log('[Middleware de Error]:', error)

        return response.status(500).send({
            ok: false,
            status: 500,
            message: 'Internal server error'
        })
    }
}

export default authMiddleware
