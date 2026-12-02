import React, { useEffect, useRef } from 'react'
import Alert from '../Alert/Alert'
import './ConfirmDialog.css'

/*
  Ventana de confirmacion para acciones destructivas (ej: eliminar un espacio de trabajo).
  Usa el elemento nativo <dialog>: el navegador se encarga del foco, de bloquear el
  resto de la pantalla y de cerrar con la tecla Escape.

  Uso:
    <ConfirmDialog
      open={show_confirm}
      title='Eliminar espacio de trabajo'
      confirmLabel='Eliminar'
      loading={loading}
      error={error}
      onConfirm={handleDelete}
      onCancel={() => setShowConfirm(false)}
    >
      Esta accion no se puede deshacer.
    </ConfirmDialog>
*/
function ConfirmDialog({
  open,
  title,
  children,
  confirmLabel = 'Confirmar',
  loadingLabel = 'Procesando…',
  loading = false,
  error = null,
  onConfirm,
  onCancel
}) {
  const dialog_ref = useRef(null)

  //Sincroniza la prop `open` con el estado real del <dialog>
  useEffect(
    () => {
      const dialog = dialog_ref.current
      if (open && !dialog.open) {
        dialog.showModal()
      }
      if (!open && dialog.open) {
        dialog.close()
      }
    },
    [open]
  )

  return (
    <dialog
      ref={dialog_ref}
      className='confirm-dialog'
      aria-labelledby='confirm-dialog-title'
      onCancel={(event) => {
        //Escape: dejamos que la app decida (y no se cierra mientras hay una consulta en curso)
        event.preventDefault()
        if (!loading) {
          onCancel()
        }
      }}
    >
      <h2 className='confirm-dialog__title' id='confirm-dialog-title'>{title}</h2>
      <div className='confirm-dialog__body'>{children}</div>
      {
        error
        &&
        <Alert type='error'>{error}</Alert>
      }
      <div className='confirm-dialog__actions'>
        <button type='button' className='btn' onClick={onCancel} disabled={loading}>
          Cancelar
        </button>
        <button type='button' className='btn btn--danger-solid' onClick={onConfirm} disabled={loading}>
          {loading ? loadingLabel : confirmLabel}
        </button>
      </div>
    </dialog>
  )
}

export default ConfirmDialog
