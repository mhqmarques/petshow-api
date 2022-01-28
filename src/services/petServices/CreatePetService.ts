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

  async execute({name, genre, description, breed_id, user_id}: PetRequest): Promise<Pet> {
    if(await this.petRepository.findOne({name, user_id})) {
      throw new Error('Already exist a pet with this name for this owner!')
    }

    if(!await this.breedRepository.findOne(breed_id)) {
      throw new Error('Breed does not exists!')
    }

    if(!await this.userRepository.ormRepository.findOne(user_id)) {
      throw new Error('User does not exists!')
    }

    return this.petRepository.create({
      name,
      genre,
      description,
      breed_id,
      user_id
    })
  }
}
