import { Router } from "express";
import { CreateBreedController } from "../controllers/breedsControllers/CreateBreedController";
import { DeleteBreedController } from "../controllers/breedsControllers/DeleteBreedController";
import { GetAllBreedsController } from "../controllers/breedsControllers/GetAllBreedsController";
import { UpdateBreedController } from "../controllers/breedsControllers/UpdateBreedController";


const router = Router();

router.post('/', CreateBreedController)
router.get('/', GetAllBreedsController)
router.put('/:id', UpdateBreedController)
router.delete('/:id', DeleteBreedController)



export { router as BreedRoutes }