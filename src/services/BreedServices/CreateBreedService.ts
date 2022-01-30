import { BreedRequest } from '../../interfaces/requests/BreedRequest'
import { Breed } from '../../entities/Breed'
import { IRepository } from '../../interfaces/IRepository'

export class CreateBreedService {
  constructor(private breedRepository: IRepository<Breed>) {}

  async execute({ name, description }: BreedRequest): Promise<Breed> {
    if (await this.breedRepository.findOne({ name })) {
      throw new Error('Breed already exists')
    }

    return this.breedRepository.push({
      name,
      description,
    })
  }
}
