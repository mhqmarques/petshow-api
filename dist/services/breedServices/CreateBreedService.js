"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateBreedService = void 0;
class CreateBreedService {
    constructor(breedRepository) {
        this.breedRepository = breedRepository;
    }
    async execute({ name, description }) {
        if (await this.breedRepository.findOne({ name })) {
            throw new Error('Breed already exists');
        }
        return this.breedRepository.push({
            name,
            description,
        });
    }
}
exports.CreateBreedService = CreateBreedService;
