import { DeleteResult } from 'typeorm'
import { Breed } from '../../entities/Breed'
import { IRepository } from '../../interfaces/IRepository'

export class DeleteBreedService {
  constructor(private breedRepository: IRepository<Breed>) {}

  async execute(id: number): Promise<DeleteResult> {
    if (!(await this.breedRepository.findOne(id))) {
      throw new Error('Breed does not exists!')
    }

    return this.breedRepository.delete(id)
  }
}
