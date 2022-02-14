import { Request, Response } from 'express'
import { getCustomRepository } from 'typeorm'
import { UserRepository } from '../../repositories/UserRepository'
import { DeleteUserService } from '../../services/userServices/DeleteUserService'

const destroy = async (request: Request, response: Response) => {
  try {
    const userRepository = getCustomRepository(UserRepository)
    const { id } = request.params

    const service = new DeleteUserService(userRepository)

    const result = await service.execute(+id)

    return response.status(202).json(result)
  } catch (error) {
    return response.status(400).json({
      type: error.name,
      message: error.message,
    })
  }
}

export default destroy
