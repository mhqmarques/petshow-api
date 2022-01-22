import { Request, Response } from "express";
import { BreedRepositoy } from "../../repositories/BreedRepository";
import { DeleteBreedService } from "../../services/BreedServices/DeleteBreedService";


export const DeleteBreedController = async (request: Request, response: Response) => {
  const breedRepository = new BreedRepositoy();
  const {id} = request.params;

  const service = new DeleteBreedService(breedRepository);
  
  const result = service.execute(+id)

  if (result instanceof Error) {
    return response.status(400).json(result.message)
  }

  return response.status(202).json(result)
}
