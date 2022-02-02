import { Request, Response } from 'express'
import 'dotenv/config'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { UserRepository } from '../../repositories/UserRepository'
import { GetOneUserService } from '../../services/userServices/GetOneUserService'
import { getCustomRepository } from 'typeorm'
import { string } from 'yup/lib/locale'

const auth = async (request: Request, response: Response) => {
  try {
    const userRepository = getCustomRepository(UserRepository)
    const { email, password } = request.body

    const service = new GetOneUserService(userRepository)

    const result = await service.execute(email)
    const isValidPassword = await bcrypt.compare(password, result.password)
    if (!isValidPassword) {
      return response.status(401).send('Password is not valid')
    }

    const token = jwt.sign({ id: result.id }, process.env.SECRET!, {
      expiresIn: '1d',
    })

    return response.status(200).json({
      user: {
        id: result.id,
        name: result.name,
        email: result.email,
      },
      token,
    })
  } catch (error) {
    response.status(401).json({
      error: error.message,
    })
  }
}

export default auth
