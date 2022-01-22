import { Breed } from "../../entities/Breed";
import { BreedRepositoy } from "../../repositories/BreedRepository";


export class UpdateBreedService {
  constructor(private breedRepository: BreedRepositoy) {}

  async execute({id, name, description}:Breed): Promise<Breed | Error> {
    const breed = await this.breedRepository.ormRepository.findOne(id)
    
    if (!breed) {
      return new Error("Breed does not exists!")
    }

    breed.name = name ? name : breed.name;
    breed.description = description ? description : breed.description;

    await this.breedRepository.ormRepository.save(breed);
    
    return breed;
  }
}
