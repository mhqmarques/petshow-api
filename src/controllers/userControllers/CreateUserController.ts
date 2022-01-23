import { Request, Response } from "express";
import { UserRequest } from "../../@types/UserRequest";
import { UserRepository } from "../../repositories/UserRepository";
import { CreateUserService } from "../../services/userServices/CreateUserService";


export const CreateUserController = async (request: Request, response: Response) => {
  const userRepository = new UserRepository();
  const {name, email, password}: UserRequest = request.body;

  const service = new CreateUserService(userRepository);

  const result = await service.execute({name, email, password});

  if(result instanceof Error) {
    return response.status(400).json(result.message);
  };

  return response.status(201).json(result)
}
