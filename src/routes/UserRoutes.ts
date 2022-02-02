import { Router } from 'express'
import * as UserController from '../controllers/UserController'
import { validateMiddleware } from '../middlewares/validateMiddleware'
import * as UserSchema from '../validate/UserSchema'

const router = Router()

router.post('/', validateMiddleware(UserSchema.store), UserController.store)
router.get('/', UserController.list)
router.get('/:email', UserController.show)
router.put('/:id', validateMiddleware(UserSchema.update), UserController.update)
router.delete('/:id', UserController.destroy)

export { router as UserRoutes }
