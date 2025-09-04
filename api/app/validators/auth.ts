import vine from '@vinejs/vine'

// new validator
export const loginValidator = vine.compile(
  vine.object({
    username: vine.string().minLength(5).maxLength(32),
    password: vine.string().minLength(8).maxLength(32),
  })
)

export const registerValidator = vine.compile(
  vine.object({
    username: vine.string().unique(async (db, value) => {
      const usuario = await db.from('usuarios').where('username', value).first()
      return !usuario
    }),
    password: vine.string().minLength(12).maxLength(512),
  })
)
