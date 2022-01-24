import { PetRequest } from "../../@types/PetRequest";
import { BreedRepositoy } from "../../repositories/BreedRepository";
import { PetRepository } from "../../repositories/PetRepository";
import { UserRepository } from "../../repositories/UserRepository";
import { Pet } from "../../entities/Pet";


export class CreatePetService {
  constructor(
    private petRepository: PetRepository,
    private breedRepository: BreedRepositoy,
    private userRepository: UserRepository
  ) {}

  async execute({name, genre, description, breed_id, user_id}: PetRequest): Promise<Pet | Error> {
    if(await this.petRepository.ormRepository.findOne({name, user_id})) {
      return new Error('Already exist a pet with this name for this owner!')
    }

    if(!await this.breedRepository.ormRepository.findOne(breed_id)) {
      return new Error('Breed does not exists!')
    }

    if(!await this.userRepository.ormRepository.findOne(user_id)) {
      return new Error('User does not exists!')
    }

    const pet = await this.petRepository.create({
      name,
      genre,
      description,
      breed_id,
      user_id
    })

    return pet
  }
}
