import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'usuarios'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.string('username').nullable()
      table.string('password').notNullable()
      table.string('token', 191).nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
