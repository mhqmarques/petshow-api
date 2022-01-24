import { Pet } from "../../entities/Pet";
import { UpdatePetRequest } from "../../@types/UpdatePetRequest";
import { PetRepository } from "../../repositories/PetRepository";


export class UpdatePetService {
  constructor(private petRepository: PetRepository) {}

  async execute({ id, name, genre, description, user_id, breed_id }: UpdatePetRequest): Promise<Pet | Error> {
    const pet = await this.petRepository.ormRepository.findOne(id);

    if(!pet) {
      return new Error('Pet does not exists!')
    };

    pet.name = name ? name : pet.name
    pet.genre = genre ? genre : pet.genre
    pet.description = description ? description : pet.description
    pet.user_id = user_id ? user_id : pet.user_id
    pet.breed_id = breed_id ? breed_id : pet.breed_id

    await this.petRepository.ormRepository.save(pet)

    return pet
  }
}
