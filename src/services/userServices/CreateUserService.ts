import { UserRequest } from "../../@types/UserRequest";
import { UserRepository } from "../../repositories/UserRepository";
import { User } from "../../entities/User";


export class CreateUserService {
  constructor(private userRepository: UserRepository) {}

  async execute({name, email, password}: UserRequest): Promise<User | Error> {
    if(await this.userRepository.ormRepository.findOne({email})) {
      return new Error('User already exists')
    }

    const user = await this.userRepository.create({
      name,
      email,
      password
    })

    return user
  }
}
