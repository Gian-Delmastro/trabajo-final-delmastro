import { useCallback, useState } from "react";


/* 
Este hook nos va a permitir manejar mediante estados la respuesta del servidor

sendRequest(requestFn) ejecuta la consulta y actualiza loading / response / error.
Devuelve la respuesta cuando salio bien o null cuando fallo (el detalle queda en `error`),
asi quien lo llama puede hacer: const res = await sendRequest(...); if (res) navigate(...)
*/

function useRequest (){
    const [loading, setLoading] = useState(false)
    const [response, setResponse] = useState(null)
    const [error, setError] = useState(null)

    //useCallback: la funcion es estable entre renders y se puede usar como dependencia de un useEffect
    const sendRequest = useCallback(
        async (requestFn) => {
            try{
                setLoading(true)
                const response = await requestFn()
                setResponse(response)
                setError(null)
                return response
            }
            catch(error){
                setResponse(null)
                setError(error.message)
                return null
            }
            finally{
                setLoading(false)
            }
        },
        []
    )

    //Limpia el resultado anterior (util para ocultar un mensaje de exito o de error)
    const reset = useCallback(
        () => {
            setResponse(null)
            setError(null)
        },
        []
    )

    return {
        loading,
        response,
        error,
        sendRequest,
        reset
    }
}

export default useRequest
