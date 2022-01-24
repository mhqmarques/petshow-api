import { Request, Response } from "express";
import { PetRepository } from "../../repositories/PetRepository";
import { DeletePetService } from "../../services/petServices/DeletePetService";


export const DeletePetController = async (request: Request, response: Response) => {
  const petRepository = new PetRepository();
  const {id} = request.params;

  const service = new DeletePetService(petRepository);

  const result = await service.execute(+id);

  if(result instanceof Error) {
    return response.status(400).json(result.message)
  }

  return response.status(202).json(result);
}
