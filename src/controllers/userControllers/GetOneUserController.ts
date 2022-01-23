import { Request, Response } from "express";
import { UserRepository } from "../../repositories/UserRepository";
import { GetOneUserService } from "../../services/userServices/GetOneUserService";


export const GetOneUserController = async (request: Request, response: Response) => {
  const userRepository = new UserRepository();
  const {email} = request.params

  const service = new GetOneUserService(userRepository);

  const result = await service.execute(email);

  if(result instanceof Error) {
    return response.status(400).json(result.message)
  };

  return response.status(200).json(result)
}
