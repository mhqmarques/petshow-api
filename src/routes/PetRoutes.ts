import { Router } from "express";
import * as PetController from '../controllers/PetController'



const router = Router();

router.post('/', PetController.store)
router.get('/', PetController.list)
router.get('/:name', PetController.show)
router.put('/:id', PetController.update)
router.delete('/:id', PetController.destroy)



export { router as PetRoutes }