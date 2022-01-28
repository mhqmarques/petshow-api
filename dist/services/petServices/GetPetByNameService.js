"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetPetByNameService = void 0;
class GetPetByNameService {
    constructor(petRepository) {
        this.petRepository = petRepository;
    }
    async execute(name) {
        const pets = await this.petRepository.ormRepository.find({
            relations: ['user', 'breed'],
            where: { name }
        });
        return pets;
    }
}
exports.GetPetByNameService = GetPetByNameService;
