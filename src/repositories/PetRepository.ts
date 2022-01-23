import { getRepository, Repository } from "typeorm";
import { PetRequest } from "../@types/PetRequest";
import { Pet } from "../entities/Pet";


export class PetRepository {
  public ormRepository: Repository<Pet>

  constructor() {
    this.ormRepository = getRepository(Pet);
  }

  async create(petData: PetRequest): Promise<Pet> {
    const pet = this.ormRepository.create(petData);

    await this.ormRepository.save(pet)

    return pet
  }
}
