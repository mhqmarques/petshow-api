import { Request, Response } from 'express'
import { getCustomRepository } from 'typeorm'
import { BreedRepositoy } from '../../repositories/BreedRepository'
import { GetallBreedsService } from '../../services/breedServices/GetAllBreedsService'

const list = async (request: Request, response: Response) => {
  try {
    const breedRepository = getCustomRepository(BreedRepositoy)

    const service = new GetallBreedsService(breedRepository)

    const breeds = await service.execute()

    return response.status(200).json(breeds)
  } catch (error) {
    return response.status(400).json({
      type: error.name,
      message: error.message,
    })
  }
}

export default list
