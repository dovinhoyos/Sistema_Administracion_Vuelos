import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'

const AuthController = () => import('#controllers/auth_controller')
const VuelosController = () => import('#controllers/vuelos_controller')

router
  .group(() => {
    // 🔐 Autenticación
    router.post('logout', [AuthController, 'logout']).use(middleware.auth())
    router.post('register', [AuthController, 'register'])
    router.post('login', [AuthController, 'login'])

    // ✈️ Vuelos
    router.post('vuelos/crear', [VuelosController, 'store']).use(middleware.auth())
    router.get('vuelos/consultar', [VuelosController, 'index']).use(middleware.auth())
    router.put('vuelos/editar/:codvuelo', [VuelosController, 'update']).use(middleware.auth())
  })
  .prefix('dorado')
