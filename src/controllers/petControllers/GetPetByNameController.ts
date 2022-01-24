import { Request, Response } from "express";
import { PetRepository } from "../../repositories/PetRepository";
import { GetPetByNameService } from "../../services/petServices/GetPetByNameService";


export const GetPetByNameController = async (request: Request, response: Response) => {
  const petRepository = new PetRepository();
  const {name} = request.params

  const service = new GetPetByNameService(petRepository);

  const pets = await service.execute(name);

  if(pets.length === 0) {
    return response.sendStatus(204)
  }

  return response.status(200).json(pets)
}
