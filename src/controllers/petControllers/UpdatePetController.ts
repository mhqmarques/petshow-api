import { Request, Response } from "express";
import { PetRepository } from "../../repositories/PetRepository";
import { UpdatePetService } from "../../services/petServices/UpdatePetService";


export const UpdatePetController = async (request: Request, response: Response) => {
  const petRepository = new PetRepository();
  const {id} = request.params;
  const {name, genre, description, user_id, breed_id} = request.body;

  const service = new UpdatePetService(petRepository);

  const result = await service.execute({
    id: +id, 
    name, 
    genre, 
    description, 
    user_id, 
    breed_id
  })

  if(result instanceof Error) {
    return response.status(400).json(result.message)
  };

  return response.status(200).json(result);
}
