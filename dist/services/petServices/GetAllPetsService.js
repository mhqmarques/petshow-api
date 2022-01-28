"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAllPetsService = void 0;
class GetAllPetsService {
    constructor(petRepository) {
        this.petRepository = petRepository;
    }
    async execute() {
        const pets = await this.petRepository.ormRepository.find({
            relations: ['user', 'breed']
        });
        return pets;
    }
}
exports.GetAllPetsService = GetAllPetsService;
