import express from 'express';
import "./database"
import { AuthMidlewares } from './middlewares/AuthMiddleaware';
import { AuthRoutes } from './routes/AuthRoutes';
import { BreedRoutes } from './routes/BreedRoutes';
import { PetRoutes } from './routes/PetRoutes';
import { UserRoutes } from './routes/UserRoutes';

const app = express();

app.use(express.json())

app.use('/breeds', AuthMidlewares, BreedRoutes)
app.use('/users', AuthMidlewares, UserRoutes)
app.use('/pets', AuthMidlewares, PetRoutes)
app.use('/auth', AuthRoutes)


export { app }
