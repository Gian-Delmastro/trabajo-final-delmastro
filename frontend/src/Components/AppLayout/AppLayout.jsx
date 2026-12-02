import React from 'react'
import { Link, Outlet, useNavigate } from 'react-router'
import { clearAuthToken, getCurrentUser } from '../../utils/auth'
import { getInitial, getMemberColor } from '../../utils/members'
import './AppLayout.css'

/*
Estructura de las pantallas privadas: barra superior con el logo, el usuario
logueado y el boton para cerrar sesion, y debajo el contenido de la ruta (Outlet).
*/
function AppLayout() {
  const navigate = useNavigate()
  const user = getCurrentUser()

  function handleLogout() {
    clearAuthToken()
    navigate('/login', { replace: true })
  }

  return (
    <div className='app-layout' style={{ '--header-h': '60px' }}>
      <header className='app-header'>
        <Link className='app-header__brand' to='/home' aria-label='Ir a mis espacios de trabajo'>
          <img
            height='22'
            alt='Slack'
            src='https://a.slack-edge.com/bv1-13/slack_logo-97f7334.svg'
          />
        </Link>
        <div className='app-header__user'>
          {
            user
            &&
            <>
              <span
                className='app-header__avatar'
                style={{ backgroundColor: getMemberColor(user.name) }}
                aria-hidden='true'
              >
                {getInitial(user.name)}
              </span>
              <span className='app-header__name'>{user.name}</span>
            </>
          }
          <button type='button' className='btn' onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>
      </header>
      <main className='app-main'>
        <Outlet/>
      </main>
    </div>
  )
}

export default AppLayout
