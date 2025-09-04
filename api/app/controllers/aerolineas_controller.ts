import type { HttpContext } from '@adonisjs/core/http'
import Aerolinea from '#models/aerolinea'

export default class AerolineasController {
  async index({ response }: HttpContext) {
    const aerolineas = await Aerolinea.all()
    if (aerolineas.length === 0) {
      return response.notFound({ message: 'No se encontraron aerolíneas' })
    }
    return response.ok(aerolineas)
  }
}
