import { Pet } from "../../entities/Pet";
import { PetRepository } from "../../repositories/PetRepository";
import { BreedRoutes } from "../../routes/BreedRoutes";


export class GetPetByNameService {
  constructor(private petRepository: PetRepository) {}

  async execute(name: string): Promise<Pet[]> {
    const pets = await this.petRepository.ormRepository.find({
      relations: ['user', 'breed'],
      where: {name}
    })

    return pets
  }
}
