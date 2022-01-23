import { Router } from "express";
import { CreateUserController } from "../controllers/userControllers/CreateUserController";
import { DeleteUserController } from "../controllers/userControllers/DeleteUserController";
import { GetAllUsersController } from "../controllers/userControllers/GetAllUsersController";
import { GetOneUserController } from "../controllers/userControllers/GetOneUserController";
import { UpdateUserController } from "../controllers/userControllers/UpdateUserController";


const router = Router();

router.post('/', CreateUserController)
router.get('/', GetAllUsersController)
router.get('/:email', GetOneUserController)
router.put('/:id', UpdateUserController)
router.delete('/:id', DeleteUserController)



export { router as UserRoutes }