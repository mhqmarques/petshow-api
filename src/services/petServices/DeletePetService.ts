import { PetRepository } from "../../repositories/PetRepository";


export class DeletePetService {
  constructor(private petRepository: PetRepository) {}

  async execute(id: number): Promise<boolean | Error> {
    if(!(await this.petRepository.ormRepository.findOne(id))){
      return new Error('Pet does not exists!')
    };

    const result = await this.petRepository.ormRepository.delete(id);

    return !!result
  }
}
