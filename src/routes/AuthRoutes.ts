import { Router } from "express";
import { AuthenticationController } from "../controllers/authControllers/AuthenticationController";

const router = Router();

router.post('/', AuthenticationController)



export { router as AuthRoutes }