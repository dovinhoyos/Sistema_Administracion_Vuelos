import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'

const AuthController = () => import('#controllers/auth_controller')
const VuelosController = () => import('#controllers/vuelos_controller')
const PasajerosController = () => import('#controllers/pasajeros_controller')
const DestinosController = () => import('#controllers/destinos_controller')
const AerolineasController = () => import('#controllers/aerolineas_controller')

router.post('dorado/login', [AuthController, 'login'])

router
  .group(() => {
    router.post('logout', [AuthController, 'logout'])

    router.post('vuelos/crear', [VuelosController, 'store'])
    router.get('vuelos/consultar', [VuelosController, 'index'])
    router.put('vuelos/editar/:codvuelo', [VuelosController, 'update'])

    router.post('pasajeros/crear', [PasajerosController, 'store'])
    router.get('pasajeros/consultar/:codvuelo', [PasajerosController, 'showByVuelo'])
    router.delete('pasajeros/eliminar/:id', [PasajerosController, 'destroy'])

    router.get('aerolineas/consultar', [AerolineasController, 'index'])
    router.get('destinos/consultar', [DestinosController, 'index'])
  })
  .prefix('dorado')
  .use(middleware.auth())
