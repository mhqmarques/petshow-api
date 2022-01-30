"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAllPetsService = void 0;
class GetAllPetsService {
    constructor(petRepository) {
        this.petRepository = petRepository;
    }
    async execute() {
        return this.petRepository.find({
            relations: ['user', 'breed'],
        });
    }
}
exports.GetAllPetsService = GetAllPetsService;
