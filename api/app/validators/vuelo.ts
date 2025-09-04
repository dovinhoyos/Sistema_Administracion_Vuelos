import vine from '@vinejs/vine'

export const vueloValidator = vine.compile(
  vine.object({
    coddestino: vine.number(),
    codaerolinea: vine.number(),
    salaabordaje: vine.string().maxLength(30),
    horasalida: vine.string(), // formato 'HH:mm:ss'
    horallegada: vine.string(), // formato 'HH:mm:ss'
  })
)
