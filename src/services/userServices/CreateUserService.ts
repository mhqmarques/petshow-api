import { UserRequest } from '../../interfaces/requests/UserRequest'
import { User } from '../../entities/User'
import { IRepository } from '../../interfaces/IRepository'

export class CreateUserService {
  constructor(private userRepository: IRepository<User>) {}

  async execute({ name, email, password }: UserRequest): Promise<User> {
    if (await this.userRepository.findOne({ email })) {
      throw new Error('User already exists')
    }

    return this.userRepository.push({
      name,
      email,
      password,
    })
  }
}
