import React from 'react'
import { Link, useLocation } from 'react-router'
import useForm from '../../hooks/useForm'
import { login } from '../../services/authService'
import useRequest from '../../hooks/useRequest'
import { useNavigate } from 'react-router'
import { setAuthToken } from '../../utils/auth'
import TextField from '../../Components/Form/TextField'
import FormButton from '../../Components/Form/FormButton'
import Alert from '../../Components/Alert/Alert'

function LoginScreen() {

    const initial_state = {email: '', password: ''}
    const {formState, handleChangeInput} = useForm(initial_state)
    const {loading, error, sendRequest} = useRequest()

    const navigate = useNavigate()
    //AuthMiddleware nos manda aca con session_expired cuando el token se vencio
    const location = useLocation()
    const session_expired = Boolean(location.state?.session_expired)

    async function handleSubmit (event){
        event.preventDefault()
        const result = await sendRequest(
            () => login(formState.email, formState.password)
        )

        /*
        Si el login salio bien:
            - Guardamos el auth_token (para que luego podamos seguir usandolo)
            - Redireccionamos a la pantalla de inicio
        */
        if(result){
            setAuthToken(result.data.auth_token)
            navigate('/')
        }
    }

    return (
        <div className='form-screen'>
            <div className='form-card'>
                <img
                    className='form-logo'
                    alt='Slack'
                    height='26'
                    title='Slack'
                    src='https://a.slack-edge.com/bv1-13/slack_logo-97f7334.svg'
                />
                <h1 className='form-title'>Iniciar sesión</h1>
                <p className='form-subtitle'>Ingresá con tu cuenta para volver a trabajar</p>
                <form className='form-stack' onSubmit={handleSubmit}>
                    <TextField
                        name='email'
                        label='Email:'
                        type='email'
                        required
                        value={formState.email}
                        onChange={handleChangeInput}
                        autoComplete='email'
                    />
                    <TextField
                        name='password'
                        label='Password:'
                        type='password'
                        required
                        value={formState.password}
                        onChange={handleChangeInput}
                        autoComplete='current-password'
                    />
                    {
                        session_expired
                        &&
                        !error
                        &&
                        <Alert type='info'>Tu sesión venció. Iniciá sesión de nuevo para continuar.</Alert>
                    }
                    {
                        error
                        &&
                        !loading
                        &&
                        <Alert type='error'>{error}</Alert>
                    }

                    <FormButton loading={loading} loadingText='Iniciando sesión…'>Iniciar sesión</FormButton>

                </form>
                <p className='form-footer'>
                    ¿Olvidaste tu contrasena? <Link to='/forgot-password'>Recuperala aca</Link>
                    <br />
                    ¿No recibiste el mail de verificación? <Link to='/resend-email-verification'>Reenviar verificación</Link>
                    <br />
                    ¿No tenés cuenta? <Link to='/register'>Registrate</Link>
                </p>
            </div>
        </div>
    )
}

export default LoginScreen
