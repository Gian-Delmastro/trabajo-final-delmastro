
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { FaArrowLeft } from 'react-icons/fa6'
import { useWorkspaceContext } from '../../Contexts/WorkspaceContext'
import { useChannelContext } from '../../Contexts/ChannelContext'
import useRequest from '../../hooks/useRequest'
import { getChannelById } from '../../services/channelService'
import { getAllMessages } from '../../services/messageService'
import MessageList from '../../Components/MessageList/MessageList'
import SendMessageForm from '../../Components/SendMessageForm/SendMessageForm'
import Alert from '../../Components/Alert/Alert'
import './ChannelScreen.css'

function ChannelScreen() {
  const { workspace_id } = useParams()
  const { channel_id } = useChannelContext()
  const { workspace } = useWorkspaceContext()

  const [messages_updated, setMessagesUpdated] = useState(0)

  const {
    loading: channel_loading,
    response: channel_response,
    error: channel_error,
    sendRequest: sendChannelRequest
  } = useRequest()

  const {
    loading: messages_loading,
    response: messages_response,
    error: messages_error,
    sendRequest: sendMessagesRequest
  } = useRequest()

  async function loadChannel() {
    await sendChannelRequest(() =>
      getChannelById(workspace_id, channel_id)
    )
  }

  async function loadMessages() {
    await sendMessagesRequest(() =>
      getAllMessages(workspace_id, channel_id)
    )
  }

  useEffect(() => {
    loadChannel()
  }, [workspace_id, channel_id])

  useEffect(() => {
    loadMessages()
  }, [workspace_id, channel_id, messages_updated])

  function handleMessageSent() {
    setMessagesUpdated((previous) => previous + 1)
  }

  const channel = channel_response?.data?.channel ?? channel_response?.data
  const messages = messages_response?.data ?? []

  if (channel_loading && !channel) {
    return (
      <div className='page'>
        <p className='channel-screen__status'>Cargando canal…</p>
      </div>
    )
  }

  if (channel_error || !channel) {
    return (
      <div className='page'>
        <Link className='back-link' to={`/workspace/${workspace_id}`}>
          <FaArrowLeft aria-hidden='true' /> Volver al espacio de trabajo
        </Link>

        <Alert type='error'>
          {channel_error ?? 'No se pudo cargar el canal.'}
        </Alert>

        <button type='button' className='btn' onClick={loadChannel}>
          Reintentar
        </button>
      </div>
    )
  }

  return (
    <div className='channel-screen'>
      <div className='channel-screen__topbar'>
        <Link className='back-link' to={`/workspace/${workspace_id}`}>
          <FaArrowLeft aria-hidden='true' />
          {workspace?.nombre ?? 'Volver al espacio de trabajo'}
        </Link>
      </div>

      <section className='channel-screen__header'>
        <h1 className='channel-screen__name'>
          # {channel.nombre}
        </h1>

        <p className='channel-screen__description'>
          {channel.descripcion || 'Este canal no tiene descripción.'}
        </p>
      </section>

      <section className='channel-screen__messages'>
        <div className='channel-screen__list'>
          {messages_error && (
            <>
              <Alert type='error'>{messages_error}</Alert>

              <button
                type='button'
                className='btn'
                onClick={loadMessages}
              >
                Reintentar
              </button>
            </>
          )}

          {messages_loading && (
            <p className='channel-screen__status'>
              Cargando mensajes…
            </p>
          )}

          {!messages_loading && !messages_error && (
            <MessageList
              messages={messages}
              workspace_id={workspace_id}
              channel_id={channel_id}
              onMessagesChanged={handleMessageSent}
            />
          )}
        </div>

        <div className='channel-screen__composer'>
          <SendMessageForm
            workspace_id={workspace_id}
            channel_id={channel_id}
            onSent={handleMessageSent}
          />
        </div>
      </section>
    </div>
  )
}

export default ChannelScreen
