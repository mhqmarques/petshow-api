import { Request, Response } from "express";
import { PetRepository } from "../../repositories/PetRepository";
import { GetAllPetsService } from "../../services/petServices/GetAllPetsService";


export const GetAllPetsController = async (request: Request, response: Response) => {
  const petRepository = new PetRepository();

  const service = new GetAllPetsService(petRepository);

  const pets = await service.execute();

  return response.status(200).json(pets)
}
