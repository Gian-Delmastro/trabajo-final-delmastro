/*
Genera la coleccion de Postman a partir de la documentacion Swagger (src/docs/openapi.config.js),
asi la coleccion nunca queda desactualizada respecto de los endpoints.

Uso:   npm run postman
Salida: docs/SLACK API.postman_collection.json

Para usarla: importar el archivo en Postman, ejecutar el request "Login" (guarda solo el token
en la variable {{bearerToken}}) y probar el resto de los endpoints protegidos.
*/
import Converter from 'openapi-to-postmanv2'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

//La spec no necesita las variables de entorno reales, pero environment.config las exige
process.env.MONGO_DB_URI ??= 'x'
process.env.MONGO_DB_NAME ??= 'x'
process.env.JWT_SECRET_KEY ??= 'x'

const { default: openapi_spec } = await import('../src/docs/openapi.config.js')

const OUTPUT_PATH = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'SLACK API.postman_collection.json')

Converter.convert(
    { type: 'json', data: openapi_spec },
    { folderStrategy: 'Tags', requestParametersResolution: 'Example', exampleParametersResolution: 'Example' },
    (error, result) => {
        if (error || !result.result) {
            console.error('No se pudo generar la coleccion:', error ?? result.reason)
            process.exit(1)
        }

        const collection = result.output[0].data
        collection.info.name = 'Slack API'

        //Variables de la coleccion
        collection.variable = [
            { key: 'baseUrl', value: 'http://localhost:8080', type: 'string' },
            { key: 'bearerToken', value: '', type: 'string' }
        ]

        //Todas las requests con auth usan el token guardado en {{bearerToken}}
        collection.auth = { type: 'bearer', bearer: [{ key: 'token', value: '{{bearerToken}}', type: 'string' }] }

        /*
        Recorre la coleccion: usa {{baseUrl}} como base, y hace que el request de login
        guarde el auth_token recibido en la variable {{bearerToken}}
        */
        function visit(items) {
            for (const item of items) {
                if (item.item) {
                    visit(item.item)
                    continue
                }
                if (item.request?.url?.host) {
                    item.request.url.host = ['{{baseUrl}}']
                    if (item.request.url.raw) {
                        item.request.url.raw = item.request.url.raw.replace(/^https?:\/\/[^/]+/, '{{baseUrl}}').replace(/^\{\{baseUrl\}\}\{\{baseUrl\}\}/, '{{baseUrl}}')
                    }
                }
                if (item.request?.url?.path?.join('/') === 'api/auth/login') {
                    item.event = [{
                        listen: 'test',
                        script: {
                            type: 'text/javascript',
                            exec: [
                                'const body = pm.response.json()',
                                "if (body.ok && body.data && body.data.auth_token) {",
                                "    pm.collectionVariables.set('bearerToken', body.data.auth_token)",
                                '}'
                            ]
                        }
                    }]
                    //Login es publico: no manda token
                    item.request.auth = { type: 'noauth' }
                }
                //Los endpoints /api/auth/* son publicos
                if (item.request?.url?.path?.[1] === 'auth') {
                    item.request.auth = { type: 'noauth' }
                }
            }
        }
        visit(collection.item)

        fs.writeFileSync(OUTPUT_PATH, JSON.stringify(collection, null, 2) + '\n')
        console.log('Coleccion generada en', OUTPUT_PATH)
    }
)
