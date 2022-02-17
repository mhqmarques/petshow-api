import { Request, Response } from 'express'
import { getCustomRepository } from 'typeorm'
import { PetRepository } from '../../repositories/PetRepository'
import { UpdatePetService } from '../../services/PetServices/UpdatePetService'

const update = async (request: Request, response: Response) => {
  try {
    const petRepository = getCustomRepository(PetRepository)
    const { id } = request.params
    const { name, genre, description, user_id, breed_id } = request.body

    const service = new UpdatePetService(petRepository)

    const result = await service.execute({
      id: +id,
      name,
      genre,
      description,
      user_id,
      breed_id,
    })

    return response.status(200).json(result)
  } catch (error) {
    return response.status(400).json({
      type: error.name,
      message: error.message,
    })
  }
}

export default update
