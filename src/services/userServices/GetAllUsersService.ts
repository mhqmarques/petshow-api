import { User } from "../../entities/User";
import { UserRepository } from "../../repositories/UserRepository";


export class GetAllUsersService {
  constructor(private userRepository: UserRepository) {}

  async execute(): Promise<User[]> {
    const users = await this.userRepository.ormRepository.find({
      relations: ['pets']
    });

    return users
  }
}
