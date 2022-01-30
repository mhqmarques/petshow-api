import { EntityRepository, Repository } from 'typeorm'
import { Breed } from '../entities/Breed'
import { BreedRequest } from '../interfaces/requests/BreedRequest'

@EntityRepository(Breed)
export class BreedRepositoy extends Repository<Breed> {
  async push(breedData: BreedRequest): Promise<Breed> {
    const breed = this.create(breedData)

    return await this.save(breed)
  }
}
