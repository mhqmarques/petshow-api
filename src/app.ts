import express from 'express';
import "./database"
import { BreedRoutes } from './routes/BreedRoutes';
import { UserRoutes } from './routes/UserRoutes';

const app = express();

app.use(express.json())

app.use('/breeds', BreedRoutes)
app.use('/users', UserRoutes)


export { app }
