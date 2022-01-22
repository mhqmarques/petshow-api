import { getRepository, Repository } from "typeorm";
import { BreedRequest } from "../@types/BreedRequest";
import { Breed } from "../entities/Breed";

export class BreedRepositoy {
  public ormRepository: Repository<Breed>;

  constructor() {
    this.ormRepository = getRepository(Breed);

  }

  async create(breedData: BreedRequest): Promise<Breed> {
    const breed = this.ormRepository.create(breedData);

    await this.ormRepository.save(breed);
    
    return breed
  }
}