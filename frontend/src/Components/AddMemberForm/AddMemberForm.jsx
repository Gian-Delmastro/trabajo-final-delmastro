import React, { useState } from 'react'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import { addWorkspaceMember } from '../../services/workspaceService'
import { getAssignableRoles, ROLE_LABELS } from '../../utils/members'
import TextField from '../Form/TextField'
import SelectField from '../Form/SelectField'
import FormButton from '../Form/FormButton'
import Alert from '../Alert/Alert'
import './AddMemberForm.css'

/*
Formulario para agregar a un usuario ya registrado al espacio de trabajo (por email).
Solo se muestra a owner y admin. Los roles disponibles replican las reglas del backend:
el owner puede asignar admin o miembro; un admin solo puede asignar miembro.

Props:
- workspace_id
- my_role: rol de quien agrega ('owner' | 'admin')
- onAdded(): se llama cuando se agrego bien, para que la pantalla recargue la lista de miembros
*/
function AddMemberForm({ workspace_id, my_role, onAdded }) {
  const assignable_roles = getAssignableRoles(my_role)
  //El rol por defecto es el menos privilegiado
  const { formState, handleChangeInput } = useForm({ email: '', rol: 'user' })
  const { loading, error, sendRequest, reset } = useRequest()
  const [added_email, setAddedEmail] = useState(null)

  if (assignable_roles.length === 0) {
    return null
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setAddedEmail(null)
    const email = formState.email.trim()
    const result = await sendRequest(() => addWorkspaceMember(workspace_id, email, formState.rol))
    if (result) {
      setAddedEmail(email)
      //Vaciamos el campo para poder agregar a otra persona
      handleChangeInput({ target: { name: 'email', value: '' } })
      onAdded()
    }
  }

  function handleChange(event) {
    //Si habia un mensaje de la consulta anterior, lo ocultamos al volver a escribir
    if (error || added_email) {
      reset()
      setAddedEmail(null)
    }
    handleChangeInput(event)
  }

  return (
    <form className='add-member-form' onSubmit={handleSubmit}>
      <h3 className='add-member-form__title'>Agregar un miembro</h3>
      <p className='add-member-form__help'>
        La persona tiene que estar registrada en la aplicación.
      </p>
      <div className='add-member-form__fields'>
        <TextField
          name='email'
          label='Email:'
          type='email'
          value={formState.email}
          onChange={handleChange}
          autoComplete='off'
          required
        />
        <SelectField
          name='rol'
          label='Rol:'
          value={formState.rol}
          onChange={handleChange}
          options={assignable_roles.map(role => ({ value: role, label: ROLE_LABELS[role] }))}
        />
        <div className='add-member-form__submit'>
          <FormButton loading={loading} loadingText='Agregando…'>Agregar</FormButton>
        </div>
      </div>
      {
        error
        &&
        !loading
        &&
        <Alert type='error'>{error}</Alert>
      }
      {
        added_email
        &&
        !loading
        &&
        <Alert type='success'>{added_email} se agregó al espacio de trabajo.</Alert>
      }
    </form>
  )
}

export default AddMemberForm
