import { getRepository, Repository } from "typeorm";
import { UserRequest } from "../@types/UserRequest";
import { User } from "../entities/User";


export class UserRepository {
  public ormRepository: Repository<User>

  constructor() {
    this.ormRepository = getRepository(User);
  }

  async create(userData: UserRequest): Promise<User> {
    const user = this.ormRepository.create(userData);

    await this.ormRepository.save(user);

    return user
  }
}
