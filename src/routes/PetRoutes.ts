import { Router } from 'express'
import * as PetController from '../controllers/PetController'
import { validateMiddleware } from '../middlewares/validateMiddleware'
import * as PetSchema from '../validate/PetSchema'

const router = Router()

router.post('/', validateMiddleware(PetSchema.store), PetController.store)
router.get('/', PetController.list)
router.get('/:name', PetController.show)
router.put('/:id', validateMiddleware(PetSchema.store), PetController.update)
router.delete('/:id', PetController.destroy)

export { router as PetRoutes }
