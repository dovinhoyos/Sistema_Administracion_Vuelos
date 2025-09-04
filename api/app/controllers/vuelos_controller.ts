import Vuelo from '#models/vuelo'
import { vueloValidator } from '#validators/vuelo'
import type { HttpContext } from '@adonisjs/core/http'
import { randomBytes } from 'node:crypto'

export default class VuelosController {
  // Crear vuelo
  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(vueloValidator)

    let codvuelo: string
    do {
      codvuelo = randomBytes(3).toString('hex').toUpperCase()
    } while (await Vuelo.find(codvuelo))

    try {
      const vuelo = await Vuelo.create({ codvuelo, ...payload })
      return response.created({ message: 'Registro exitoso del vuelo', data: vuelo })
    } catch (error) {
      return response.badRequest({ message: 'Error en la solicitud', error })
    }
  }

  // Consultar todos los vuelos
  async index({ response }: HttpContext) {
    const vuelos = await Vuelo.query().preload('aerolinea').preload('destino')
    if (vuelos.length === 0) {
      return response.notFound({ message: 'Recurso no encontrado' })
    }
    return response.ok({ message: 'Consulta exitosa', data: vuelos })
  }

  // Editar horas de salida/llegada
  async update({ request, response, params }: HttpContext) {
    const { codvuelo } = params
    const { horasalida, horallegada } = request.only(['horasalida', 'horallegada'])

    const vuelo = await Vuelo.find(codvuelo)
    if (!vuelo) {
      return response.notFound({ message: 'Vuelo no encontrado' })
    }

    try {
      vuelo.horasalida = horasalida
      vuelo.horallegada = horallegada
      await vuelo.save()

      return response.ok({ message: 'Edición exitosa', data: vuelo })
    } catch (error) {
      return response.badRequest({ message: 'Error en la solicitud', error })
    }
  }
}
