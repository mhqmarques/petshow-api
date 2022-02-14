import { Request, Response } from 'express'
import { getCustomRepository } from 'typeorm'
import { BreedRepositoy } from '../../repositories/BreedRepository'
import { CreateBreedService } from '../../services/BreedServices/CreateBreedService'

const store = async (request: Request, response: Response) => {
  try {
    const breedRepository = getCustomRepository(BreedRepositoy)
    const { name, description } = request.body

    const service = new CreateBreedService(breedRepository)

    const result = await service.execute({ name, description })

    return response.status(201).json(result)
  } catch (error) {
    return response.status(400).json({
      type: error.name,
      message: error.message,
    })
  }
}

export default store
