import { Request, Response } from 'express'
import { getCustomRepository } from 'typeorm'
import { UserRequest } from '../../interfaces/requests/UserRequest'
import { UserRepository } from '../../repositories/UserRepository'
import { CreateUserService } from '../../services/UserServices/CreateUserService'

const store = async (request: Request, response: Response) => {
  try {
    const userRepository = getCustomRepository(UserRepository)
    const { name, email, password }: UserRequest = request.body

    const service = new CreateUserService(userRepository)

    const result = await service.execute({ name, email, password })

    return response.status(201).json(result)
  } catch (error) {
    return response.status(400).json({
      type: error.name,
      message: error.message,
    })
  }
}

export default store
