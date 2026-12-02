import React, { useState } from 'react'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import { createChannel } from '../../services/channelService'
import TextField from '../Form/TextField'
import FormButton from '../Form/FormButton'
import Alert from '../Alert/Alert'
import './AddChannelForm.css'

function AddChannelForm({ workspace_id, onAdded }) {
  const { formState, handleChangeInput } = useForm({
    nombre: '',
    descripcion: ''
  })

  const { loading, error, sendRequest, reset } = useRequest()
  const [created_channel, setCreatedChannel] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    setCreatedChannel(null)

    const result = await sendRequest(() =>
      createChannel(
        workspace_id,
        formState.nombre.trim(),
        formState.descripcion.trim()
      )
    )

    if (result) {
      setCreatedChannel(formState.nombre)
      handleChangeInput({ target: { name: 'nombre', value: '' } })
      handleChangeInput({ target: { name: 'descripcion', value: '' } })
      onAdded()
    }
  }

  function handleChange(event) {
    if (error || created_channel) {
      reset()
      setCreatedChannel(null)
    }

    handleChangeInput(event)
  }

  return (
    <form className='add-channel-form' onSubmit={handleSubmit}>
      <h3 className='add-channel-form__title'>Crear un canal</h3>

      <div className='add-channel-form__fields'>
        <TextField
          name='nombre'
          label='Nombre del canal:'
          value={formState.nombre}
          onChange={handleChange}
          autoComplete='off'
          required
        />

        <TextField
          name='descripcion'
          label='Descripción:'
          value={formState.descripcion}
          onChange={handleChange}
          autoComplete='off'
        />

        <div className='add-channel-form__submit'>
          <FormButton loading={loading} loadingText='Creando…'>
            Crear canal
          </FormButton>
        </div>
      </div>

      {error && !loading && (
        <Alert type='error'>{error}</Alert>
      )}

      {created_channel && !loading && (
        <Alert type='success'>
          El canal {created_channel} se creó correctamente.
        </Alert>
      )}
    </form>
  )
}

export default AddChannelForm
