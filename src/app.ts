import express from 'express';
import "./database"
import { BreedRoutes } from './routes/BreedRoutes';

const app = express();

app.use(express.json())

app.use('/breeds', BreedRoutes)


export { app }
