import { BreedRepositoy } from "../../repositories/BreedRepository";


export class DeleteBreedService {
  constructor(private breedRepository: BreedRepositoy) {}

  async execute(id: number): Promise<boolean|Error> {
    if(!(await this.breedRepository.ormRepository.findOne(id))) {
      return new Error("Breed does not exists!")
    }

    const result = await this.breedRepository.ormRepository.delete(id);

    return !!result
  }
}
