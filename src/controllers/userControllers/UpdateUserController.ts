import { Request, Response } from "express";
import { UserRequest } from "../../@types/UserRequest";
import { UserRepository } from "../../repositories/UserRepository";
import { UpdateUserService } from "../../services/userServices/UpdateUserService";


export const UpdateUserController = async (request: Request, response: Response) => {
  const userRepository = new UserRepository();
  const {id} = request.params
  const {name, email, password}: UserRequest = request.body

  const service = new UpdateUserService(userRepository);

  const result = await service.execute({id: +id, name, email, password});

  if(result instanceof Error) {
    return response.status(400).json(result.message);
  };

  return response.status(200).json(result);
}
