import express from 'express'
import './database'
import { authMiddleware } from './middlewares/authMiddleaware'
import { AuthRoutes } from './routes/AuthRoutes'
import { BreedRoutes } from './routes/BreedRoutes'
import { PetRoutes } from './routes/PetRoutes'
import { UserRoutes } from './routes/UserRoutes'

const app = express()

app.use(express.json())

app.use('/breeds', authMiddleware, BreedRoutes)
app.use('/users', authMiddleware, UserRoutes)
app.use('/pets', authMiddleware, PetRoutes)
app.use('/auth', AuthRoutes)

export { app }
