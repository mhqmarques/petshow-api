import { Request, Response } from "express";
import { BreedRepositoy } from "../../repositories/BreedRepository";
import { GetallBreedsService } from "../../services/breedServices/GetAllBreedsService";


export const GetAllBreedsController = async (request: Request, response: Response) => {
  const breedRepository = new BreedRepositoy()

  const service = new GetallBreedsService(breedRepository)

  const breeds = await service.execute()

  return response.status(200).json(breeds)
}