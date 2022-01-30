import { Pet } from '../../entities/Pet'
import { IRepository } from '../../interfaces/IRepository'
import { UpdatePetRequest } from '../../interfaces/requests/UpdatePetRequest'

export class UpdatePetService {
  constructor(private petRepository: IRepository<Pet>) {}

  async execute({
    id,
    name,
    genre,
    description,
    user_id,
    breed_id,
  }: UpdatePetRequest): Promise<Pet> {
    const pet = await this.petRepository.findOne(id)

    if (!pet) {
      throw new Error('Pet does not exists!')
    }

    pet.name = name ? name : pet.name
    pet.genre = genre ? genre : pet.genre
    pet.description = description ? description : pet.description
    pet.user_id = user_id ? user_id : pet.user_id
    pet.breed_id = breed_id ? breed_id : pet.breed_id

    return this.petRepository.save(pet)
  }
}
