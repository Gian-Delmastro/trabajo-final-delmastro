import React from 'react'
import { Link } from 'react-router'

function NotFoundScreen() {
  return (
    <div className='form-screen'>
      <div className='form-card'>
        <h1 className='form-title form-title--wrap'>No encontramos esa página</h1>
        <p className='form-subtitle'>El link puede estar roto o la página ya no existe.</p>
        <p className='form-footer'>
          <Link to='/home'>Volver al inicio</Link>
        </p>
      </div>
    </div>
  )
}

export default NotFoundScreen
