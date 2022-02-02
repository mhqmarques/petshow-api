import { NextFunction, Request, Response } from 'express'
import 'dotenv/config'
import jwt from 'jsonwebtoken'
import { UserRepository } from '../repositories/UserRepository'
import { TokenPayload } from '../interfaces/TokenPayload'
import { getCustomRepository } from 'typeorm'

export const authMiddleware = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { authorization } = request.headers

  if (!authorization) {
    throw new Error('No token provided')
  }

  const token = authorization.replace('Bearer', '').trim()

  try {
    const data = jwt.verify(token, process.env.SECRET!)

    const { id } = data as TokenPayload

    const userRepository = getCustomRepository(UserRepository)
    const user = await userRepository.findOne(id)

    request.user = user

    return next()
  } catch {
    return response.sendStatus(401)
  }
}
