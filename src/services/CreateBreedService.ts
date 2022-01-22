import { BreedRequest } from "../@types/BreedRequest";
import { Breed } from "../entities/Breed";
import { BreedRepositoy } from "../repositories/BreedRepository";

export class CreateBreedService {

  constructor(private breedRepository: BreedRepositoy) {}
  
  async execute({ description }: BreedRequest ): Promise<Breed | Error> {
     
    if(await this.breedRepository.ormRepository.findOne({description})) {
      return new Error('Breed already exists')
    }

    const breed = await this.breedRepository.create({
      description
    })

    return breed

  }
}