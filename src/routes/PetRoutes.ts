import { Router } from "express";
// import { CreatePetController } from "../controllers/petControllers/CreatePetController";
// import { DeletePetController } from "../controllers/petControllers/DeletePetController";
// import { GetAllPetsController } from "../controllers/petControllers/GetAllPetsController";
// import { GetPetByNameController } from "../controllers/petControllers/GetPetByNameController";
// import { UpdatePetController } from "../controllers/petControllers/UpdatePetController";
import * as PetController from "../controllers/PetController";

// CRUD

const router = Router();

router.get("/", PetController.index);
router.get("/:name", PetController.show);
router.post("/", PetController.store);
router.put("/:id", PetController.update);
router.delete("/:id", PetController.destroy);

export default router
