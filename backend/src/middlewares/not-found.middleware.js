/*
Se ejecuta cuando ninguna ruta coincidio con el request.
Responde con el mismo formato JSON que el resto de la API.
*/
function notFoundMiddleware(request, response) {
    return response.status(404).send({
        ok: false,
        status: 404,
        message: `Ruta no encontrada: ${request.method} ${request.originalUrl}`
    })
}

export default notFoundMiddleware
