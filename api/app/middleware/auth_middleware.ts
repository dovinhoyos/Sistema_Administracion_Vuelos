import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'
import Usuario from '#models/usuario'
import jwt from 'jsonwebtoken'
import env from '#start/env'

export default class AuthMiddleware {
  async handle(ctx: HttpContext, next: NextFn) {
    const { request, response } = ctx
    const token = request.cookie('token')

    if (!token) {
      return response.unauthorized({ message: 'Token requerido' })
    }

    try {
      // Verificar JWT
      jwt.verify(token, env.get('JWT_SECRET')) as {
        id: number
        username: string
      }

      // Confirmar que el token existe en la DB
      const user = await Usuario.findBy('token', token)
      if (!user) {
        return response.unauthorized({ message: 'Token inválido' })
      }

      // Inyectar usuario en el contexto para los controladores
      ctx.authUser = user

      await next()
    } catch (error) {
      return response.unauthorized({ message: 'Token inválido o expirado' })
    }
  }
}
