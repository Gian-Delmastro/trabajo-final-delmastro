import React from 'react'
import useForm from '../../hooks/useForm'
import TextField from '../Form/TextField'
import TextArea from '../Form/TextArea'
import FormButton from '../Form/FormButton'
import Alert from '../Alert/Alert'

/* Mismos limites que valida el backend (name: 30, description: 200) */
export const NAME_MAX_LENGTH = 30
export const DESCRIPTION_MAX_LENGTH = 200

/*
Formulario de espacio de trabajo, compartido por la pantalla de crear y la de editar.

Props:
- initialValues: { name, description } para precargar (en editar)
- onSubmit(name, description): se llama con los datos limpios (sin espacios de mas)
- loading / error: estado de la consulta que hace la pantalla que lo usa
- submitLabel / loadingLabel: textos del boton
*/
function WorkspaceForm({
  initialValues = { name: '', description: '' },
  onSubmit,
  loading = false,
  error = null,
  submitLabel,
  loadingLabel
}) {
  const { formState, handleChangeInput } = useForm(initialValues)

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit(formState.name.trim(), formState.description.trim())
  }

  return (
    <form className='form-stack' onSubmit={handleSubmit}>
      <TextField
        name='name'
        label='Nombre del espacio de trabajo:'
        type='text'
        value={formState.name}
        onChange={handleChangeInput}
        autoComplete='off'
        required
        maxLength={NAME_MAX_LENGTH}
      />
      <TextArea
        name='description'
        label='Descripción:'
        value={formState.description}
        onChange={handleChangeInput}
        maxLength={DESCRIPTION_MAX_LENGTH}
        rows={4}
      />
      {
        error
        &&
        !loading
        &&
        <Alert type='error'>{error}</Alert>
      }
      <FormButton loading={loading} loadingText={loadingLabel}>{submitLabel}</FormButton>
    </form>
  )
}

export default WorkspaceForm
