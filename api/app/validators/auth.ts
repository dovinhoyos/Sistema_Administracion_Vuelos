import vine from '@vinejs/vine'

export const loginValidator = vine.compile(
  vine.object({
    username: vine.string().minLength(5).maxLength(32),
    password: vine.string().minLength(8).maxLength(32),
  })
)
