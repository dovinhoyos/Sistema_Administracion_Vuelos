import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'pasajeros'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.integer('id').primary()
      table.string('nombres', 191).notNullable()
      table.string('apellidos', 191).notNullable()
      table.string('email', 191).notNullable()
      table.bigInteger('telefono').notNullable()
      table
        .string('codvuelo', 6)
        .notNullable()
        .references('codvuelo')
        .inTable('vuelos')
        .onDelete('CASCADE')
      table.string('foto', 191).nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
