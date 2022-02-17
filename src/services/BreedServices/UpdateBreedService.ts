import { Breed } from '../../entities/Breed'
import { IRepository } from '../../interfaces/IRepository'
import { UpdateBreedRequest } from '../../interfaces/requests/UpdateBreedRequest'

export class UpdateBreedService {
  constructor(private breedRepository: IRepository<Breed>) {}

  async execute({ id, name, description }: UpdateBreedRequest): Promise<Breed> {
    const breed = await this.breedRepository.findOne(id)

    if (!breed) {
      throw new Error('Breed does not exists!')
    }

    breed.name = name ? name : breed.name
    breed.description = description ? description : breed.description

    return this.breedRepository.save(breed)
  }
}
