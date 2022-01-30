import { Breed } from '../../entities/Breed'
import { IRepository } from '../../interfaces/IRepository'

export class UpdateBreedService {
  constructor(private breedRepository: IRepository<Breed>) {}

  async execute({ id, name, description }: Breed): Promise<Breed> {
    const breed = await this.breedRepository.findOne(id)

    if (!breed) {
      throw new Error('Breed does not exists!')
    }

    breed.name = name ? name : breed.name
    breed.description = description ? description : breed.description

    return this.breedRepository.save(breed)
  }
}
