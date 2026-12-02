/*
Tests de la API (sin base de datos): validan lo que ocurre ANTES de llegar a MongoDB:
validacion de input, autenticacion JWT, 404 y manejo de errores.
Se corren con:  npm test   (usa el test runner nativo de Node, no hay que instalar nada)
*/
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import jwt from 'jsonwebtoken'

process.env.MONGO_DB_URI = 'mongodb://localhost:27017'
process.env.MONGO_DB_NAME = 'test'
process.env.JWT_SECRET_KEY = 'secreto-de-test'
process.env.JWT_EXPIRES_IN = '1h'
process.env.URL_FRONTEND = 'http://localhost:5173'

let server
let base_url

before(async () => {
    const { default: express } = await import('express')
    const { default: auth_router } = await import('../src/routes/auth.router.js')
    const { default: user_router } = await import('../src/routes/user.router.js')
    const { default: workspace_router } = await import('../src/routes/workspace.router.js')
    const { default: errorHandlerMiddleware } = await import('../src/middlewares/error.middleware.js')
    const { default: notFoundMiddleware } = await import('../src/middlewares/not-found.middleware.js')

    const app = express()
    app.use(express.json())
    app.use('/api/auth', auth_router)
    app.use('/api/users', user_router)
    app.use('/api/workspaces', workspace_router)
    app.use(notFoundMiddleware)
    app.use(errorHandlerMiddleware)

    await new Promise(resolve => { server = app.listen(0, resolve) })
    base_url = `http://localhost:${server.address().port}`
})

after(() => server.close())

const post = (path, body, headers = {}) => fetch(base_url + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: body === undefined ? undefined : JSON.stringify(body)
})

const OBJECT_ID = '6aabff9a190ff6061955c889'

test('register: sin body responde 400 con detalle de campos', async () => {
    const response = await post('/api/auth/register', undefined)
    const json = await response.json()
    assert.equal(response.status, 400)
    assert.equal(json.ok, false)
    const campos = json.errors.map(e => e.campo)
    assert.deepEqual(campos.sort(), ['email', 'password', 'username'])
})

test('register: email invalido y contrasena corta', async () => {
    const response = await post('/api/auth/register', { username: 'ana', email: 'no-es-un-mail', password: '123' })
    const json = await response.json()
    assert.equal(response.status, 400)
    const campos = json.errors.map(e => e.campo)
    assert.ok(campos.includes('email'))
    assert.ok(campos.includes('password'))
})

test('register: contrasena de mas de 72 caracteres se rechaza (limite de bcrypt)', async () => {
    const response = await post('/api/auth/register', { username: 'ana', email: 'ana@mail.com', password: 'a'.repeat(73) })
    assert.equal(response.status, 400)
})

test('login: sin contrasena responde 400', async () => {
    const response = await post('/api/auth/login', { email: 'ana@mail.com' })
    const json = await response.json()
    assert.equal(response.status, 400)
    assert.equal(json.errors[0].campo, 'password')
})

test('JSON mal formado responde 400 (no 500)', async () => {
    const response = await fetch(base_url + '/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{ esto no es json'
    })
    assert.equal(response.status, 400)
})

test('verify-email: sin token responde 400', async () => {
    const response = await fetch(base_url + '/api/auth/verify-email')
    assert.equal(response.status, 400)
})

test('users: sin token no se puede listar (antes era publico)', async () => {
    const response = await fetch(base_url + '/api/users')
    assert.equal(response.status, 400) //Falta el header Authorization
})

test('users: token invalido responde 401', async () => {
    const response = await fetch(base_url + '/api/users', { headers: { Authorization: 'Bearer token-falso' } })
    assert.equal(response.status, 401)
})

test('users: un token de verificacion de email NO sirve como token de sesion', async () => {
    const token = jwt.sign({ email: 'ana@mail.com', purpose: 'email_verification' }, process.env.JWT_SECRET_KEY)
    const response = await fetch(base_url + '/api/users', { headers: { Authorization: `Bearer ${token}` } })
    assert.equal(response.status, 401)
})

test('users: un token de sesion vencido responde 401', async () => {
    const token = jwt.sign({ id: OBJECT_ID, name: 'ana', email: 'ana@mail.com' }, process.env.JWT_SECRET_KEY, { expiresIn: -10 })
    const response = await fetch(base_url + '/api/users', { headers: { Authorization: `Bearer ${token}` } })
    assert.equal(response.status, 401)
})

test('users/:id con id invalido responde 400 (antes era 500 por CastError)', async () => {
    const token = jwt.sign({ id: OBJECT_ID, name: 'ana', email: 'ana@mail.com' }, process.env.JWT_SECRET_KEY, { expiresIn: '1h' })
    const response = await fetch(base_url + '/api/users/123', { headers: { Authorization: `Bearer ${token}` } })
    const json = await response.json()
    assert.equal(response.status, 400)
    assert.equal(json.errors[0].campo, 'user_id')
})

test('workspaces: crear sin name responde 400', async () => {
    const token = jwt.sign({ id: OBJECT_ID, name: 'ana', email: 'ana@mail.com' }, process.env.JWT_SECRET_KEY, { expiresIn: '1h' })
    const response = await post('/api/workspaces', { description: 'sin nombre' }, { Authorization: `Bearer ${token}` })
    const json = await response.json()
    assert.equal(response.status, 400)
    assert.equal(json.errors[0].campo, 'name')
})

test('workspaces/:id con id invalido responde 400', async () => {
    const token = jwt.sign({ id: OBJECT_ID, name: 'ana', email: 'ana@mail.com' }, process.env.JWT_SECRET_KEY, { expiresIn: '1h' })
    const response = await fetch(base_url + '/api/workspaces/abc', { headers: { Authorization: `Bearer ${token}` } })
    assert.equal(response.status, 400)
})

test('workspaces: crear miembro con rol invalido responde 400', async () => {
    const token = jwt.sign({ id: OBJECT_ID, name: 'ana', email: 'ana@mail.com' }, process.env.JWT_SECRET_KEY, { expiresIn: '1h' })
    const response = await post(`/api/workspaces/${OBJECT_ID}/members`, { email: 'bob@mail.com', rol: 'owner' }, { Authorization: `Bearer ${token}` })
    const json = await response.json()
    assert.equal(response.status, 400)
    assert.equal(json.errors[0].campo, 'rol')
})

test('ruta inexistente responde 404 en JSON', async () => {
    const response = await fetch(base_url + '/api/no-existe')
    const json = await response.json()
    assert.equal(response.status, 404)
    assert.equal(json.ok, false)
})

test('loginUser: devuelve un token de sesion con expiracion', async () => {
    const { default: user_repository } = await import('../src/repositories/user.repository.js')
    const { generateHash } = await import('../src/utils/bcrypt.util.js')
    const { loginUser } = await import('../src/services/auth.services.js')

    //Simulamos la DB: el repository es un singleton, le reemplazamos el metodo
    const original = user_repository.getByEmail
    user_repository.getByEmail = async () => ({
        _id: OBJECT_ID,
        nombre: 'ana',
        email: 'ana@mail.com',
        password: await generateHash('clave-segura-1'),
        email_verificado: true
    })

    try {
        const auth_token = await loginUser('ana@mail.com', 'clave-segura-1')
        const payload = jwt.verify(auth_token, process.env.JWT_SECRET_KEY)
        assert.equal(payload.email, 'ana@mail.com')
        assert.ok(payload.exp, 'el token de sesion debe tener expiracion')
        assert.equal(payload.exp - payload.iat, 3600) //JWT_EXPIRES_IN=1h en este test
    } finally {
        user_repository.getByEmail = original
    }
})

test('verifyUserEmail: rechaza un token de reseteo de password', async () => {
    const { verifyUserEmail } = await import('../src/services/auth.services.js')
    const reset_token = jwt.sign({ email: 'ana@mail.com', purpose: 'password_reset' }, process.env.JWT_SECRET_KEY, { expiresIn: '1h' })
    await assert.rejects(() => verifyUserEmail(reset_token), { status: 400 })
})
