import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Aerolinea from './aerolinea.js'
import Destino from './destino.js'

export default class Vuelo extends BaseModel {
  @column({ isPrimary: true })
  declare codvuelo: string

  @column()
  declare coddestino: number

  @column()
  declare codaerolinea: number

  @column()
  declare salaabordaje: string

  @column()
  declare horasalida: string

  @column()
  declare horallegada: string

  @belongsTo(() => Aerolinea, { foreignKey: 'codaerolinea' })
  declare aerolinea: BelongsTo<typeof Aerolinea>

  @belongsTo(() => Destino, { foreignKey: 'coddestino' })
  declare destino: BelongsTo<typeof Destino>
}
