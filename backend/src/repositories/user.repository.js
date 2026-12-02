/* 
Un repository es donde manejamos la comunicacion con nuestros datos (la DB).
Toda consulta a MongoDB de la entidad Usuario vive aca.

IMPORTANTE: el password (hash) solo se devuelve en getByEmail, que es lo que usa el login
para compararlo. Cualquier otra consulta lo excluye para que nunca viaje en una response.
*/

import User from "../models/user.model.js"

const SIN_PASSWORD = '-password'

/* Escapa los caracteres especiales de regex, para que un termino de busqueda se tome literal */
function escapeRegex(text) {
    return String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

class UserRepository {

    async create(nombre, email, password) {
        await User.create({ nombre: nombre, email: email, password: password })
    }

    async get() {
        return await User.find().select(SIN_PASSWORD)
    }

    async getByCreationDate(min_date, max_date) {
        return await User.find({
            fecha_creacion: {
                $gte: new Date(min_date), //Establece una fecha minima
                $lt: new Date(max_date) //Establece una fecha maxima
            }
        }).select(SIN_PASSWORD)
    }

    async getByName(name) {
        return await User.find({
            nombre: name,
            activo: true
        }).select(SIN_PASSWORD)
    }

    async getBySearchTerm(term) {
        return await User.find({
            nombre: {
                $regex: escapeRegex(term),
                $options: 'i' //Permite buscar de forma 'no case sensitive' (Sin diferenciar entre mayus y minus)
            },
            activo: true
        })
            .select(SIN_PASSWORD)
            .limit(5)
    }

    async getById(user_id) {
        return await User.findById(user_id).select(SIN_PASSWORD)
    }

    //Te devuelve null (si no encuentra) o el usuario CON password (lo necesita el login)
    async getByEmail(email) {
        return await User.findOne({ email: email })
    }

    async updateById(user_id, update_data) {
        return await User.findByIdAndUpdate(user_id, update_data)
    }

    async softDeleteById(user_id) {
        return await User.findByIdAndUpdate(user_id, { activo: false })
    }

    async deleteById(user_id) {
        return await User.findByIdAndDelete(user_id)
    }
}

//El UserRepository es un singleton, solo tiene una instancia
const user_repository = new UserRepository()

export default user_repository
