import { Request, Response } from 'express'
import { getCustomRepository } from 'typeorm'
import { UserRepository } from '../../repositories/UserRepository'
import { GetOneUserService } from '../../services/UserServices/GetOneUserService'

const show = async (request: Request, response: Response) => {
  try {
    const userRepository = getCustomRepository(UserRepository)
    const { email } = request.params

    const service = new GetOneUserService(userRepository)

    const result = await service.execute(email)

    return response.status(200).json(result)
  } catch (error) {
    return response.status(400).json({
      type: error.name,
      message: error.message,
    })
  }
}

export default show
