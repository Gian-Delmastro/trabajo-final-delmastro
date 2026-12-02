import ServerError from '../utils/error.util.js'

/*
Middleware de validacion de input (usa schemas de zod).

Se usa como factory, indicando que partes del request hay que validar:

    router.post('/', validate({ body: createWorkspaceSchema }), controller)
    router.get('/:workspace_id', validate({ params: workspaceIdParamsSchema }), controller)

Si algun dato es invalido, responde 400 con el detalle de cada campo (via errorHandlerMiddleware).
Si todo esta bien, el body queda reemplazado por la version validada (con trim aplicado,
sin campos que no esten en el schema) y sigue al siguiente middleware.

Nota: en Express 5 request.body es undefined si el cliente no envio body,
por eso validamos contra {} en ese caso para que el error sea un 400 claro y no un TypeError.
*/
function validate({ body, params, query } = {}) {
    return function (request, response, next) {
        const errors = []

        const check = (schema, data, source) => {
            const result = schema.safeParse(data ?? {})

            if (result.success) {
                return result.data
            }

            for (const issue of result.error.issues) {
                errors.push({
                    campo: issue.path.length > 0 ? issue.path.join('.') : source,
                    origen: source,
                    mensaje: issue.message
                })
            }
            return null
        }

        const validated_body = body ? check(body, request.body, 'body') : null
        if (params) check(params, request.params, 'params')
        if (query) check(query, request.query, 'query')

        if (errors.length > 0) {
            return next(new ServerError('Datos de entrada invalidos', 400, errors))
        }

        if (body) {
            request.body = validated_body
        }

        next()
    }
}

export default validate
