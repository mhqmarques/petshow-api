import { Request, Response } from "express";
import { BreedRepositoy } from "../../repositories/BreedRepository";
import { CreateBreedService } from "../../services/BreedServices/CreateBreedService";


export const CreateBreedController = async (request: Request, response: Response) => {
  const breedRepository = new BreedRepositoy()
  const { name, description } = request.body

  const service = new CreateBreedService(breedRepository);

  const result = await service.execute({name, description});

  if(result instanceof Error) {
    return response.status(400).json(result.message)
  }

  return response.status(201).json(result)
}