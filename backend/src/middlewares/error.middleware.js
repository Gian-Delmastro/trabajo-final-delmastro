/* 
Middleware de errores (Oficina de errores)
Con este middleware centralizamos el manejo de cualquier error de la API: 
todos los errores (throw en controllers, services, middlewares) terminan aca.

Aunque recibe 'next', no lo usamos porque no hay una oficina siguiente a la de errores.
*/
function errorHandlerMiddleware(error, request, response, next) {

    //Error esperable del sistema (ServerError)
    if (error.status) {
        const body = {
            ok: false,
            status: error.status,
            message: error.message
        }

        //Detalle opcional (ej: lista de campos invalidos)
        if (error.details) {
            body.errors = error.details
        }

        return response.status(error.status).send(body)
    }

    //JSON mal formado en el body (lo lanza express.json())
    if (error.type === 'entity.parse.failed') {
        return response.status(400).send({
            ok: false,
            status: 400,
            message: 'El body de la consulta no es un JSON valido'
        })
    }

    //Es un error inesperado
    console.error('[Middleware de Error]:', error)
    return response.status(500).send({
        ok: false,
        status: 500,
        message: 'Internal server error'
    })
}

export default errorHandlerMiddleware
