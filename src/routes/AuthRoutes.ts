import { Router } from 'express'
import * as AuthenticationController from '../controllers/AuthenticationController'

const router = Router()

router.post('/', AuthenticationController.auth)

export { router as AuthRoutes }
