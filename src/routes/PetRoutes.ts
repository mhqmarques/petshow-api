import { Router } from "express";
import { CreatePetController } from "../controllers/petControllers/CreatePetController";
import { DeletePetController } from "../controllers/petControllers/DeletePetController";
import { GetAllPetsController } from "../controllers/petControllers/GetAllPetsController";
import { GetPetByNameController } from "../controllers/petControllers/GetPetByNameController";
import { UpdatePetController } from "../controllers/petControllers/UpdatePetController";



const router = Router();

router.post('/', CreatePetController)
router.get('/', GetAllPetsController)
router.get('/:name', GetPetByNameController)
router.put('/:id', UpdatePetController)
router.delete('/:id', DeletePetController)



export { router as PetRoutes }