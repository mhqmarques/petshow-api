import { User } from '../../entities/User'
import { IRepository } from '../../interfaces/IRepository'

export class GetAllUsersService {
  constructor(private userRepository: IRepository<User>) {}

  async execute(): Promise<User[]> {
    return this.userRepository.find({
      relations: ['pets', 'pets.breed'],
    })
  }
}
