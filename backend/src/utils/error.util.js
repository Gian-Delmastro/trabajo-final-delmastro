/* 
NO TODOS LOS ERRORES SON IGUALES, EN BACKEND VAMOS A TENER 2 GRANDES TIPOS DE ERROR:
- Incontrolables => API RESPONDE 500 Internal server error
- Controlados => Son errores que si estan contemplados, la API lanza un ServerError con mensaje y status

Un ServerError es un error contemplado del lado del servidor.
Lo diferenciamos de los errores comunes porque tiene status.
Opcionalmente puede llevar 'details' (ej: el detalle de campos invalidos en una validacion).
*/
class ServerError extends Error {
    constructor(message, status, details) {
        super(message)
        this.status = status
        this.details = details
    }
}

export default ServerError
