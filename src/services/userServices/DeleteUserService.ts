import { DeleteResult } from 'typeorm'
import { User } from '../../entities/User'
import { IRepository } from '../../interfaces/IRepository'

export class DeleteUserService {
  constructor(private userRepository: IRepository<User>) {}

  async execute(id: number): Promise<DeleteResult> {
    if (!(await this.userRepository.findOne(id))) {
      throw new Error('User does not exists!')
    }

    return this.userRepository.delete(id)
  }
}
