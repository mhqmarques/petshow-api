import { Router } from "express";
import * as BreedController from "../controllers/BreedController"


const router = Router();

router.post('/', BreedController.store)
router.get('/', BreedController.list)
router.put('/:id', BreedController.update)
router.delete('/:id', BreedController.destroy)



export { router as BreedRoutes }