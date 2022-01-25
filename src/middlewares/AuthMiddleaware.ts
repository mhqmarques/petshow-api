import { NextFunction, Request, Response } from "express";
import jwt from  'jsonwebtoken'
import { TokenPayload } from "../@types/TokenPayload";

export const AuthMidlewares = (
  request: Request, response: Response, next: NextFunction
) => {
  const { authorization } = request.headers;

  if(!authorization) {
    return response.status(401).send('No token provided');
  }

  const token = authorization.replace('Bearer', '').trim();

  try {
    const data = jwt.verify(token, process.env.SECRET)
    
    const { id } = data as TokenPayload

    request.userId = id;

    return next();
  } catch {
    return response.sendStatus(401)
  }

}
