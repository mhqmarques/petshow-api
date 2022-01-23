import { UserRepository } from "../../repositories/UserRepository";


export class DeleteUserService {
  constructor(private userRepository: UserRepository) {}

  async execute(id: number): Promise<boolean | Error> {
    if(!(await this.userRepository.ormRepository.findOne(id))) {
      return new Error('User does not exists!');
    };

    const result = await this.userRepository.ormRepository.delete(id)

    return !!result

  }
}
