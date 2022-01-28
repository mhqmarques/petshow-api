import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { TokenPayload } from "../@types/TokenPayload";
import { UserRepository } from "../repositories/UserRepository";

export const AuthMidlewares = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { authorization } = request.headers;

  if (!authorization) {
    throw new Error("No token provided");
  }

  const token = authorization.replace("Bearer", "").trim();

  try {
    const data = jwt.verify(token, process.env.SECRET);

    const { id } = data as TokenPayload;

    const userRepository = new UserRepository();
    const user = await userRepository.ormRepository.findOneOrFail(id);

    request.user = user;

    return next();
  } catch (error) {
    return response.status(401).json({ error: error.message });
  }
};
