import { UpdateUserRequest } from "../../@types/UpdateUserRequest";
import { User } from "../../entities/User";
import { UserRepository } from "../../repositories/UserRepository";


export class UpdateUserService {
  constructor(private userRepository: UserRepository) {}

  async execute({ id, name, password }: UpdateUserRequest): Promise<User | Error> {
    const user = await this.userRepository.ormRepository.findOne(id)

    if (!user) {
      return new Error('User does not exists!')
    }

    user.name = name ? name : user.name
    user.password = password ? password : user.password

    await this.userRepository.ormRepository.save(user)

    return user
  }
}
