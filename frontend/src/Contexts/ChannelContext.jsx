import { createContext, useContext } from "react";
import { Outlet, useParams } from "react-router";

/*
Guarda el canal seleccionado en la url /workspace/:workspace_id/:channel_id
(la pantalla de canales y mensajes se construye sobre este contexto)
*/
const ChannelContext = createContext(null)

export function ChannelContextProvider (){
    const { channel_id } = useParams()

    return (
        <ChannelContext.Provider value={{ channel_id }}>
            <Outlet/>
        </ChannelContext.Provider>
    )
}

export function useChannelContext() {
    return useContext(ChannelContext)
}
