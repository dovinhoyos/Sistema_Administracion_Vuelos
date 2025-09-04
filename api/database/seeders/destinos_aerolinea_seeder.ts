import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Destino from '#models/destino'
import Aerolinea from '#models/aerolinea'
import Usuario from '#models/usuario'

export default class DestinosAerolineasSeeder extends BaseSeeder {
  async run() {
    await Destino.createMany([
      { coddestino: 1, descripcion: 'Armenia' },
      { coddestino: 2, descripcion: 'Barranquilla' },
      { coddestino: 3, descripcion: 'Cali' },
      { coddestino: 4, descripcion: 'Cartagena' },
      { coddestino: 5, descripcion: 'Medellín' },
      { coddestino: 6, descripcion: 'Santa Marta' },
      { coddestino: 7, descripcion: 'San Andrés Isla' },
    ])

    await Aerolinea.createMany([
      { codaerolinea: 1, descripcion: 'Avianca' },
      { codaerolinea: 2, descripcion: 'SATENA' },
      { codaerolinea: 3, descripcion: 'Wingo' },
      { codaerolinea: 4, descripcion: 'LATAM' },
      { codaerolinea: 5, descripcion: 'Ultra Air' },
      { codaerolinea: 6, descripcion: 'EASYFLY' },
    ])

    await Usuario.create({ username: 'administrador', password: 'administrador' })
  }
}
