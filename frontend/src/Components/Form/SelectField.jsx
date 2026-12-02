import React from 'react'
import './Form.css'

/*
  Campo de formulario reutilizable (label + select).

  Uso:
    <SelectField
      name="rol"
      label="Rol:"
      value={formState.rol}
      onChange={handleChangeInput}
      options={[{ value: 'user', label: 'Miembro' }, { value: 'admin', label: 'Administrador' }]}
    />
*/
function SelectField({
  name,
  label,
  value,
  onChange,
  options,
  ...props
}) {
  return (
    <div className='form-field'>
      <label className='form-field__label' htmlFor={name}>
        {label}
      </label>
      <select
        className='form-field__select'
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        {...props}
      >
        {
          options.map(
            (option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            )
          )
        }
      </select>
    </div>
  )
}

export default SelectField
