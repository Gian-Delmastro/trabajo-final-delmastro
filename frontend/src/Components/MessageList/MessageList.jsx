
import React, { useState } from 'react'
import { updateMessage, deleteMessage } from '../../services/messageService'
import { getCurrentUser } from '../../utils/auth'
import './MessageList.css'

function formatMessageDate(date_string) {
    return new Date(date_string).toLocaleString('es-AR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    })
}

function getInitials(name) {
    return name
        .split(' ')
        .filter((word) => word !== '')
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join('')
}

function MessageList({ messages, workspace_id, channel_id, onMessagesChanged }) {
    const current_user = getCurrentUser()

    const [editing_message_id, setEditingMessageId] = useState(null)
    const [edited_content, setEditedContent] = useState('')
    const [error, setError] = useState('')

    function handleEdit(message) {
        setEditingMessageId(message._id)
        setEditedContent(message.contenido)
        setError('')
    }

    function handleCancelEdit() {
        setEditingMessageId(null)
        setEditedContent('')
        setError('')
    }

    async function handleSaveEdit(message_id) {
        try {
            setError('')

            if (!edited_content.trim()) {
                setError('El mensaje no puede estar vacío')
                return
            }

            await updateMessage(
                workspace_id,
                channel_id,
                message_id,
                edited_content
            )

            handleCancelEdit()
            onMessagesChanged()
        } catch (error) {
            setError(error.message || 'No se pudo actualizar el mensaje')
        }
    }

    async function handleDeleteMessage(message_id) {
        const confirmed = window.confirm(
            '¿Estás seguro de que querés eliminar este mensaje?'
        )

        if (!confirmed) return

        try {
            setError('')

            await deleteMessage(
                workspace_id,
                channel_id,
                message_id
            )

            onMessagesChanged()
        } catch (error) {
            setError(error.message || 'No se pudo eliminar el mensaje')
        }
    }

    if (messages.length === 0) {
        return (
            <p className='message-list__empty'>
                Todavía no hay mensajes en este canal. ¡Escribí el primero!
            </p>
        )
    }

    return (
        <div className='message-list'>
            {messages.map((message) => {
                const is_owner = current_user?.id === message.fk_id_usuario?._id
                const is_editing = editing_message_id === message._id
                const author = message.fk_id_usuario?.nombre ?? 'Usuario'

                return (
                    <article className='message-list__item' key={message._id}>
                        <div className='message-list__avatar'>
                            {getInitials(author)}
                        </div>

                        <div className='message-list__main'>
                            <div className='message-list__header'>
                                <strong className='message-list__author'>
                                    {author}
                                </strong>

                                <time className='message-list__date'>
                                    {formatMessageDate(message.fecha_creacion)}
                                </time>
                            </div>

                            {is_editing ? (
                                <div>
                                    <textarea
                                        className='message-list__edit-input'
                                        value={edited_content}
                                        onChange={(event) => setEditedContent(event.target.value)}
                                        maxLength={5000}
                                    />

                                    {error && <p>{error}</p>}

                                    <div className='message-list__actions'>
                                        <button
                                            type='button'
                                            onClick={() => handleSaveEdit(message._id)}
                                        >
                                            Guardar
                                        </button>

                                        <button
                                            type='button'
                                            onClick={handleCancelEdit}
                                        >
                                            Cancelar
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <p className='message-list__content'>
                                    {message.contenido}
                                </p>
                            )}
                        </div>

                        {is_owner && !is_editing && (
                            <div className='message-list__actions message-list__actions--side'>
                                <button
                                    type='button'
                                    onClick={() => handleEdit(message)}
                                >
                                    Editar
                                </button>

                                <button
                                    type='button'
                                    onClick={() => handleDeleteMessage(message._id)}
                                >
                                    Eliminar
                                </button>
                            </div>
                        )}
                    </article>
                )
            })}
        </div>
    )
}

export default MessageList
