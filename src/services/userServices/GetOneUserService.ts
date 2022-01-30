import { User } from '../../entities/User'
import { IRepository } from '../../interfaces/IRepository'

export class GetOneUserService {
  constructor(private userRepository: IRepository<User>) {}

  async execute(email: string): Promise<User> {
    const user = await this.userRepository.findOne({ email })

    if (!user) {
      throw new Error('User does not exists!')
    }

    return user
  }
}
