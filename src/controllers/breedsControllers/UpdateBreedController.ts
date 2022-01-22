import { Request, Response } from "express";
import { BreedRepositoy } from "../../repositories/BreedRepository";
import { UpdateBreedService } from "../../services/BreedServices/UpdateBreedService";


export const UpdateBreedController = async (request: Request, response: Response) => {
  const breedRepository = new BreedRepositoy();
  const {id} = request.params
  const {name, description} = request.body

  const service = new UpdateBreedService(breedRepository)

  const result = await service.execute({id: +id, name, description})

  if (result instanceof Error) {
    return response.status(400).json(result.message)
  }

  return response.status(200).json(result);
}
