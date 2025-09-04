import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class Pasajero extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare nombres: string

  @column()
  declare apellidos: string

  @column()
  declare email: string

  @column()
  declare telefono: number

  @column()
  declare codvuelo: string

  @column()
  declare foto: string | null
}
