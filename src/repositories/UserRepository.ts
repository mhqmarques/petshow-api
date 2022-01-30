import { EntityRepository, Repository } from 'typeorm'
import { User } from '../entities/User'
import { UserRequest } from '../interfaces/requests/UserRequest'

@EntityRepository(User)
export class UserRepository extends Repository<User> {
  async push(userData: UserRequest): Promise<User> {
    const user = this.create(userData)

    return await this.save(user)
  }
}
