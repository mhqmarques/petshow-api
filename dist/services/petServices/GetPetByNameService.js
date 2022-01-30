"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetPetByNameService = void 0;
class GetPetByNameService {
    constructor(petRepository) {
        this.petRepository = petRepository;
    }
    async execute(name) {
        const pet = await this.petRepository.find({
            relations: ['user', 'breed'],
            where: { name },
        });
        if (!pet) {
            throw new Error('Pet does not exists!');
        }
        return pet;
    }
}
exports.GetPetByNameService = GetPetByNameService;
