import { Request, Response } from 'express'
import { getCustomRepository } from 'typeorm'
import { UserRepository } from '../../repositories/UserRepository'
import { GetAllUsersService } from '../../services/userServices/GetAllUsersService'

const list = async (request: Request, response: Response) => {
  try {
    const userRepository = getCustomRepository(UserRepository)

    const service = new GetAllUsersService(userRepository)

    const users = await service.execute()

    return response.status(200).json(users)
  } catch (error) {
    return response.status(400).json({
      type: error.name,
      message: error.message,
    })
  }
}

export default list
