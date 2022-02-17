import { Request, Response } from 'express'
import { getCustomRepository } from 'typeorm'
import { BreedRepositoy } from '../../repositories/BreedRepository'
import { UpdateBreedService } from '../../services/BreedServices/UpdateBreedService'

const update = async (request: Request, response: Response) => {
  try {
    const breedRepository = getCustomRepository(BreedRepositoy)
    const { id } = request.params
    const { name, description } = request.body

    const service = new UpdateBreedService(breedRepository)

    const result = await service.execute({ id: +id, name, description })

    return response.status(200).json(result)
  } catch (error) {
    return response.status(400).json({
      type: error.name,
      message: error.message,
    })
  }
}

export default update
