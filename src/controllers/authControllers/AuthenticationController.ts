import { Request, Response } from "express";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { UserRepository } from "../../repositories/UserRepository";
import { GetOneUserService } from "../../services/userServices/GetOneUserService";


export const AuthenticationController = async (request: Request, response: Response) => {
  const userRepository = new UserRepository();
  const {email, password} = request.body;

  const service = new GetOneUserService(userRepository);

  const result = await service.execute(email);

  if(result instanceof Error) {
    return response.status(401).json(result.message);
  }

  const isValidPassword = await bcrypt.compare(password, result.password);

  if(!isValidPassword) {
    return response.status(401).send('Password is not valid');
  }

  const token = jwt.sign({id: result.id}, process.env.SECRET, {expiresIn: '1d'})

  return response.status(200).json({
    user: {
      id: result.id,
      name: result.name,
      email: result.email
    },
    token
  })
}
