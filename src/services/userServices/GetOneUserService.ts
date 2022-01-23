import { User } from "../../entities/User";
import { UserRepository } from "../../repositories/UserRepository";


export class GetOneUserService {
  constructor(private userRepository: UserRepository) {}

  async execute(email: string): Promise<User | Error> {
    const user = await this.userRepository.ormRepository.findOne({email});

    if(!user) {
      return new Error('User does not exists!')
    }

    return user
  }
}
