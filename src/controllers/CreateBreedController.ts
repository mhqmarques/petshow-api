import { Request, Response } from "express";
import { BreedRepositoy } from "../repositories/BreedRepository";
import { CreateBreedService } from "../services/CreateBreedService";


export class CreateBreedController {
  async handle(request: Request, response: Response) {
    const breedRepository = new BreedRepositoy()
    const { description } = request.body

    const service = new CreateBreedService(breedRepository);

    const result = await service.execute(description);

    if(result instanceof Error) {
      return response.status(400).json(result.message)
    }

    return response.json(result)
  }
}