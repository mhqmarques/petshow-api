"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateBreedService = void 0;
class CreateBreedService {
    constructor(breedRepository) {
        this.breedRepository = breedRepository;
    }
    async execute({ name, description }) {
        if (await this.breedRepository.ormRepository.findOne({ name })) {
            return new Error('Breed already exists');
        }
        const breed = await this.breedRepository.create({
            name,
            description
        });
        return breed;
    }
}
exports.CreateBreedService = CreateBreedService;
