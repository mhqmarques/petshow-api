import { Request, Response } from "express";
import { UserRepository } from "../../repositories/UserRepository";
import { DeleteUserService } from "../../services/userServices/DeleteUserService";


export const DeleteUserController = async (request: Request, response: Response) =>{
  const userRepository = new UserRepository();
  const {id} = request.params;

  const service = new DeleteUserService(userRepository);

  const result = await service.execute(+id);

  if(result instanceof Error) {
    return response.status(400).json(result.message)
  };

  return response.status(202).json(result);
}
