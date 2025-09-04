import { DateTime } from 'luxon'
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

  @column.dateTime()
  declare horasalida: DateTime

  @column.dateTime()
  declare horallegada: DateTime

  @belongsTo(() => Aerolinea, { foreignKey: 'codaerolinea' })
  declare aerolinea: BelongsTo<typeof Aerolinea>

  @belongsTo(() => Destino, { foreignKey: 'coddestino' })
  declare destino: BelongsTo<typeof Destino>
}
