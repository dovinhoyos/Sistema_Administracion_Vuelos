import type { HttpContext } from '@adonisjs/core/http'
import { loginValidator, registerValidator } from '#validators/auth'
import Usuario from '#models/usuario'
import jwt from 'jsonwebtoken'
import env from '#start/env'

export default class AuthController {
  async login({ request, response }: HttpContext) {
    const { username, password } = await request.validateUsing(loginValidator)

    // Verificar credenciales con tu método existente
    const user = await Usuario.verifyCredentials(username, password)

    // Generar token JWT
    const token = jwt.sign({ id: user.id, username: user.username }, env.get('JWT_SECRET'), {
      expiresIn: env.get('JWT_EXPIRES_IN'),
    })

    // Guardar token en DB
    user.token = token
    await user.save()

    // Guardar token en cookie segura
    response.cookie('token', token, {
      httpOnly: true,
      sameSite: true,
      maxAge: 60 * 60 * 1000, // 1 hora
    })

    return response.ok({ message: 'Autenticación exitosa', token })
  }

  async register({ request, response }: HttpContext) {
    const payload = await request.validateUsing(registerValidator)
    const user = await Usuario.create(payload)
    return response.created(user)
  }

  async logout({ request, response }: HttpContext) {
    const token = request.cookie('token')

    if (!token) {
      return response.badRequest({ message: 'Token no encontrado' })
    }

    // Buscar usuario por token
    const user = await Usuario.findBy('token', token)
    if (!user) {
      return response.unauthorized({ message: 'Token inválido' })
    }

    // Limpiar token en DB
    user.token = null
    await user.save()

    // Borrar cookie
    response.clearCookie('token')

    return response.ok({ message: 'Cierre de sesión exitoso' })
  }
}
