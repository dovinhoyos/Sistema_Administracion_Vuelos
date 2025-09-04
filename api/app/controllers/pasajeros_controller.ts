import type { HttpContext } from '@adonisjs/core/http'
import Pasajero from '#models/pasajero'
import Vuelo from '#models/vuelo'

export default class PasajerosController {
  // 5. Registro de pasajero
  async store({ request, response }: HttpContext) {
    const { id, nombres, apellidos, email, telefono, codvuelo, foto } = request.only([
      'id',
      'nombres',
      'apellidos',
      'email',
      'telefono',
      'codvuelo',
      'foto',
    ])

    // verificar duplicados
    const exists = await Pasajero.find(id)
    if (exists) {
      return response.badRequest({ message: 'El pasajero con este ID ya existe' })
    }

    // validar vuelo existente
    const vuelo = await Vuelo.find(codvuelo)
    if (!vuelo) {
      return response.badRequest({ message: 'El vuelo asociado no existe' })
    }

    const pasajero = await Pasajero.create({
      id,
      nombres,
      apellidos,
      email,
      telefono,
      codvuelo,
      foto,
    })
    return response.created({ message: 'Registro exitoso del pasajero', data: pasajero })
  }

  // 6. Consulta de pasajeros por vuelo
  async showByVuelo({ params, response }: HttpContext) {
    const { codvuelo } = params
    const pasajeros = await Pasajero.query().where('codvuelo', codvuelo)

    if (pasajeros.length === 0) {
      return response.notFound({ message: 'No se encontraron pasajeros para este vuelo' })
    }

    return response.ok(pasajeros)
  }

  // 7. Eliminación de pasajero
  async destroy({ params, response }: HttpContext) {
    const { id } = params
    const pasajero = await Pasajero.find(id)

    if (!pasajero) {
      return response.notFound({ message: 'Pasajero no encontrado' })
    }

    await pasajero.delete()
    return response.noContent()
  }
}
