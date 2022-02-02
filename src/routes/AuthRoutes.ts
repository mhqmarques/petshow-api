import { Router } from 'express'
import * as AuthenticationController from '../controllers/AuthenticationController'
import { validateMiddleware } from '../middlewares/validateMiddleware'
import * as AuthSchema from '../validate/AuthSchema'

const router = Router()

router.post(
  '/',
  validateMiddleware(AuthSchema.auth),
  AuthenticationController.auth
)

export { router as AuthRoutes }
