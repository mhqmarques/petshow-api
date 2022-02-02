import { Router } from 'express'
import { validateMiddleware } from '../middlewares/validateMiddleware'
import * as BreedSchema from '../validate/BreedSchema'
import * as BreedController from '../controllers/BreedController'

const router = Router()

router.post('/', validateMiddleware(BreedSchema.store), BreedController.store)
router.get('/', BreedController.list)
router.put(
  '/:id',
  validateMiddleware(BreedSchema.update),
  BreedController.update
)
router.delete('/:id', BreedController.destroy)

export { router as BreedRoutes }
