import { Router } from "express";
import * as UserController from "../controllers/UserController"


const router = Router();

router.post('/', UserController.store)
router.get('/', UserController.list)
router.get('/:email', UserController.show)
router.put('/:id', UserController.update)
router.delete('/:id', UserController.destroy)



export { router as UserRoutes }