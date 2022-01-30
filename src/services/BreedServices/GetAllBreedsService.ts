import { Breed } from '../../entities/Breed'
import { IRepository } from '../../interfaces/IRepository'

export class GetallBreedsService {
  constructor(private breedRepository: IRepository<Breed>) {}

  async execute(): Promise<Breed[]> {
    return this.breedRepository.find()
  }
}
