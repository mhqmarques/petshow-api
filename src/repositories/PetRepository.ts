import { EntityRepository, Repository } from 'typeorm'
import { Pet } from '../entities/Pet'
import { PetRequest } from '../interfaces/requests/PetRequest'

@EntityRepository(Pet)
export class PetRepository extends Repository<Pet> {
  async push(petData: PetRequest): Promise<Pet> {
    const pet = this.create(petData)

    return await this.save(pet)
  }
}
