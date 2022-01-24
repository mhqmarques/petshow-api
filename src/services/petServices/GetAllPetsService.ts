import { Pet } from "../../entities/Pet";
import { PetRepository } from "../../repositories/PetRepository";


export class GetAllPetsService {
  constructor(private petRepository: PetRepository) {}

  async execute(): Promise<Pet[]> {
    const pets = await this.petRepository.ormRepository.find({
      relations: ['user', 'breed']
    })

    return pets
  }
}
