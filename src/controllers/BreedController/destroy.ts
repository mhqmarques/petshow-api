import { Request, Response } from 'express'
import { getCustomRepository } from 'typeorm'
import { BreedRepositoy } from '../../repositories/BreedRepository'
import { DeleteBreedService } from '../../services/BreedServices/DeleteBreedService'

const destroy = async (request: Request, response: Response) => {
  try {
    const breedRepository = getCustomRepository(BreedRepositoy)
    const { id } = request.params

    const service = new DeleteBreedService(breedRepository)

    const result = service.execute(+id)

    return response.status(202).json(result)
  } catch (error) {
    return response.status(400).json({
      type: error.name,
      message: error.message,
    })
  }
}

export default destroy
