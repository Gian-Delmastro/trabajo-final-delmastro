
import React from 'react'
import { FaPaperPlane, FaSpinner } from 'react-icons/fa6'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import { createMessage } from '../../services/messageService'
import Alert from '../Alert/Alert'
import './SendMessageForm.css'

function SendMessageForm({ workspace_id, channel_id, onSent }) {
  const { formState, handleChangeInput } = useForm({ contenido: '' })
  const { loading, error, sendRequest, reset } = useRequest()

  async function handleSubmit(event) {
    event.preventDefault()

    const result = await sendRequest(() =>
      createMessage(workspace_id, channel_id, formState.contenido.trim())
    )

    if (result) {
      handleChangeInput({ target: { name: 'contenido', value: '' } })
      onSent()
    }
  }

  function handleChange(event) {
    if (error) reset()
    handleChangeInput(event)
  }

  return (
    <form className='send-message-form' onSubmit={handleSubmit}>
      <div className='send-message-form__field'>
        <label className='form-field__label' htmlFor='contenido'>
          Escribí un mensaje
        </label>

        <textarea
          className='form-field__input send-message-form__textarea'
          id='contenido'
          name='contenido'
          value={formState.contenido}
          onChange={handleChange}
          placeholder='Escribí un mensaje...'
          maxLength={5000}
          required
        />
      </div>

      <button
        type='submit'
        className='send-message-form__submit'
        disabled={loading}
        aria-label='Enviar mensaje'
        title='Enviar mensaje'
      >
        {loading ? <FaSpinner className='send-message-form__spinner' /> : <FaPaperPlane />}
      </button>

      {error && !loading && (
        <div className='send-message-form__error'>
          <Alert type='error'>{error}</Alert>
        </div>
      )}
    </form>
  )
}

export default SendMessageForm
