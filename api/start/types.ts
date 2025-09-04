declare module '@adonisjs/core/http' {
  interface HttpContext {
    authUser?: import('#models/usuario').default
  }
}
