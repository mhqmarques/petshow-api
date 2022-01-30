import { IRepository } from '../../interfaces/IRepository'
import { PetRequest } from '../../interfaces/requests/PetRequest'
import { Pet } from '../../entities/Pet'
import { Breed } from '../../entities/Breed'
import { User } from '../../entities/User'

export class CreatePetService {
  constructor(
    private petRepository: IRepository<Pet>,
    private breedRepository: IRepository<Breed>,
    private userRepository: IRepository<User>
  ) {}

  async execute({
    name,
    genre,
    description,
    breed_id,
    user_id,
  }: PetRequest): Promise<Pet> {
    if (await this.petRepository.findOne({ name, user_id })) {
      throw new Error('Already exist a pet with this name for this owner!')
    }

    if (!(await this.breedRepository.findOne(breed_id))) {
      throw new Error('Breed does not exists!')
    }

    if (!(await this.userRepository.findOne(user_id))) {
      throw new Error('User does not exists!')
    }

    return this.petRepository.push({
      name,
      genre,
      description,
      breed_id,
      user_id,
    })
  }
}
