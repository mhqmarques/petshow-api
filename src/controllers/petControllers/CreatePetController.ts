import { Request, Response } from "express";
import { PetRequest } from "../../@types/PetRequest";
import { BreedRepositoy } from "../../repositories/BreedRepository";
import { PetRepository } from "../../repositories/PetRepository";
import { UserRepository } from "../../repositories/UserRepository";
import { CreatePetService } from "../../services/petServices/CreatePetService";


export const CreatePetController = async (request: Request, response: Response) => {
  const petRepository = new PetRepository();
  const breedRepository = new BreedRepositoy();
  const userRepository = new UserRepository();
  const {
    name, 
    genre, 
    description, 
    breed_id, 
    user_id}: PetRequest = request.body

    const service = new CreatePetService(petRepository, breedRepository, userRepository);

    const result = await service.execute({name, genre, description, breed_id, user_id})

    if(result instanceof Error) {
      return response.status(400).json(result.message)
    };

    return response.status(201).json(result)
}
