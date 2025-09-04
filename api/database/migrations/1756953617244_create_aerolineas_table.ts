import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'aerolineas'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.integer('codaerolinea').primary()
      table.string('descripcion', 191).notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
