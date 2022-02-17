import { Request, Response } from 'express'
import { getCustomRepository } from 'typeorm'
import { PetRepository } from '../../repositories/PetRepository'
import { GetPetByNameService } from '../../services/PetServices/GetPetByNameService'

const show = async (request: Request, response: Response) => {
  try {
    const petRepository = getCustomRepository(PetRepository)
    const { name } = request.params

    const service = new GetPetByNameService(petRepository)

    const pets = await service.execute(name)

    return response.status(200).json(pets)
  } catch (error) {
    return response.status(400).json({
      type: error.name,
      message: error.message,
    })
  }
}

export default show
