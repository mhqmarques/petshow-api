import { Router } from "express";
import { CreateBreedController } from "../controllers/breedControllers/CreateBreedController";
import { DeleteBreedController } from "../controllers/breedControllers/DeleteBreedController";
import { GetAllBreedsController } from "../controllers/breedControllers/GetAllBreedsController";
import { UpdateBreedController } from "../controllers/breedControllers/UpdateBreedController";


const router = Router();

router.post('/', CreateBreedController)
router.get('/', GetAllBreedsController)
router.put('/:id', UpdateBreedController)
router.delete('/:id', DeleteBreedController)



export { router as BreedRoutes }