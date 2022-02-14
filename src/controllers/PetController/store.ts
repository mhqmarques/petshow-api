import { Request, Response } from 'express'
import { getCustomRepository } from 'typeorm'
import { PetRequest } from '../../interfaces//requests/PetRequest'
import { BreedRepositoy } from '../../repositories/BreedRepository'
import { PetRepository } from '../../repositories/PetRepository'
import { UserRepository } from '../../repositories/UserRepository'
import { CreatePetService } from '../../services/petServices/CreatePetService'

const store = async (request: Request, response: Response) => {
  try {
    const petRepository = getCustomRepository(PetRepository)
    const breedRepository = getCustomRepository(BreedRepositoy)
    const userRepository = getCustomRepository(UserRepository)
    const { name, genre, description, breed_id, user_id }: PetRequest =
      request.body

    const service = new CreatePetService(
      petRepository,
      breedRepository,
      userRepository
    )

    const result = await service.execute({
      name,
      genre,
      description,
      breed_id,
      user_id,
    })

    return response.status(201).json(result)
  } catch (error) {
    return response.status(400).json({
      type: error.name,
      message: error.message,
    })
  }
}

export default store
