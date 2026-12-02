
import React, { useEffect } from 'react'
import { NavLink } from 'react-router'
import useRequest from '../../hooks/useRequest'
import { getAllChannels, deleteChannel } from '../../services/channelService'
import Alert from '../Alert/Alert'
import './ChannelList.css'

function ChannelList({ workspace_id, channels_updated, can_manage }) {
    const {
        loading,
        response,
        error,
        sendRequest
    } = useRequest()

    async function loadChannels() {
        await sendRequest(() => getAllChannels(workspace_id))
    }

    useEffect(() => {
        loadChannels()
    }, [workspace_id, channels_updated])

    async function handleDelete(channel_id) {
        const confirmed = window.confirm('¿Seguro que querés eliminar este canal?')

        if (!confirmed) return

        const result = await sendRequest(() =>
            deleteChannel(workspace_id, channel_id)
        )

        if (result) {
            loadChannels()
        }
    }

    const channels = response?.data ?? []

    return (
        <section className='channel-list'>
            <h3 className='channel-list__title'>Canales</h3>

            {loading && <p className='channel-list__empty'>Cargando canales...</p>}

            {error && <Alert type='error'>{error}</Alert>}

            {!loading && channels.length === 0 && (
                <p className='channel-list__empty'>
                    Todavía no hay canales en este espacio de trabajo.
                </p>
            )}

            {!loading && channels.length > 0 && (
                <ul className='channel-list__items'>
                    {channels.map((channel) => (
                        <li className='channel-list__item' key={channel._id}>
                            <div className='channel-list__info'>
                                <NavLink
                                    className={({ isActive }) =>
                                        `channel-list__link ${isActive ? 'channel-list__link--active' : ''}`
                                    }
                                    to={`/workspace/${workspace_id}/channels/${channel._id}`}
                                >
                                    # {channel.nombre}
                                </NavLink>

                                {channel.descripcion && (
                                    <p>{channel.descripcion}</p>
                                )}
                            </div>

                            {can_manage && (
                                <button
                                    type='button'
                                    className='btn btn--danger'
                                    onClick={() => handleDelete(channel._id)}
                                >
                                    Eliminar
                                </button>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}

export default ChannelList
