import { UpdateUserRequest } from '../../interfaces/requests/UpdateUserRequest'
import { User } from '../../entities/User'
import { IRepository } from '../../interfaces/IRepository'

export class UpdateUserService {
  constructor(private userRepository: IRepository<User>) {}

  async execute({ id, name, password }: UpdateUserRequest): Promise<User> {
    const user = await this.userRepository.findOne(id)

    if (!user) {
      throw new Error('User does not exists!')
    }

    user.name = name ? name : user.name
    user.password = password ? password : user.password

    return this.userRepository.save(user)
  }
}
