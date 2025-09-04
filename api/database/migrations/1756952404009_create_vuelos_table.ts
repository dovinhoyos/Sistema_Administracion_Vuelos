import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'vuelos'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.string('codvuelo', 6).primary()
      table
        .integer('coddestino')
        .unsigned()
        .notNullable()
        .references('coddestino')
        .inTable('destinos')
        .onDelete('CASCADE')
      table
        .integer('codaerolinea')
        .unsigned()
        .notNullable()
        .references('codaerolinea')
        .inTable('aerolineas')
        .onDelete('CASCADE')
      table.string('salaabordaje', 30).notNullable()
      table.time('horasalida').notNullable()
      table.time('horallegada').notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
