import { Pet } from '../../entities/Pet'
import { IRepository } from '../../interfaces/IRepository'

export class GetAllPetsService {
  constructor(private petRepository: IRepository<Pet>) {}

  async execute(): Promise<Pet[]> {
    return this.petRepository.find({
      relations: ['user', 'breed'],
    })
  }
}
