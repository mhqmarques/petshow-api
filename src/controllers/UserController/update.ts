import { Request, Response } from 'express'
import { getCustomRepository } from 'typeorm'
import { UserRequest } from '../../interfaces/requests/UserRequest'
import { UserRepository } from '../../repositories/UserRepository'
import { UpdateUserService } from '../../services/userServices/UpdateUserService'

const update = async (request: Request, response: Response) => {
  try {
    const userRepository = getCustomRepository(UserRepository)
    const { id } = request.params
    const { name, password }: UserRequest = request.body

    const service = new UpdateUserService(userRepository)

    const result = await service.execute({ id: +id, name, password })

    return response.status(200).json(result)
  } catch (error) {
    return response.status(400).json({
      type: error.name,
      message: error.message,
    })
  }
}

export default update
