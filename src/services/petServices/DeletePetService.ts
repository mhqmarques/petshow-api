import { DeleteResult } from 'typeorm'
import { Pet } from '../../entities/Pet'
import { IRepository } from '../../interfaces/IRepository'

export class DeletePetService {
  constructor(private petRepository: IRepository<Pet>) {}

  async execute(id: number): Promise<DeleteResult> {
    if (!(await this.petRepository.findOne(id))) {
      throw new Error('Pet does not exists!')
    }

    return await this.petRepository.delete(id)
  }
}
