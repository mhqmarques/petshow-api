import { Pet } from '../../entities/Pet'
import { IRepository } from '../../interfaces/IRepository'

export class GetPetByNameService {
  constructor(private petRepository: IRepository<Pet>) {}

  async execute(name: string): Promise<Pet[]> {
    const pet = await this.petRepository.find({
      relations: ['user', 'breed'],
      where: { name },
    })

    if (!pet) {
      throw new Error('Pet does not exists!')
    }

    return pet
  }
}
