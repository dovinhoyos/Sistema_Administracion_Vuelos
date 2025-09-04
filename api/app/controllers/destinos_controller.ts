import type { HttpContext } from '@adonisjs/core/http'
import Destino from '#models/destino'

export default class DestinosController {
  async index({ response }: HttpContext) {
    const destinos = await Destino.all()
    if (destinos.length === 0) {
      return response.notFound({ message: 'No se encontraron destinos' })
    }
    return response.ok(destinos)
  }
}
