import { Request, Response } from "express";
import { UserRepository } from "../../repositories/UserRepository";
import { GetAllUsersService } from "../../services/userServices/GetAllUsersService";


export const GetAllUsersController = async (request: Request, response: Response) => {
  const userRepository = new UserRepository();

  const service = new GetAllUsersService(userRepository);

  const users = await service.execute();

  return response.status(200).json(users);
}
