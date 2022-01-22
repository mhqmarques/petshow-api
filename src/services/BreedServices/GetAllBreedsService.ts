import { Breed } from "../../entities/Breed";
import { BreedRepositoy } from "../../repositories/BreedRepository";


export class GetallBreedsService {
  constructor(private breedRepository: BreedRepositoy) {}

  async execute(): Promise<Breed[]> {
    const breeds = this.breedRepository.ormRepository.find()

    return breeds
  }
}