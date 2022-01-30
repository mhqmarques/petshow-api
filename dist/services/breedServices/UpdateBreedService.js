"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateBreedService = void 0;
class UpdateBreedService {
    constructor(breedRepository) {
        this.breedRepository = breedRepository;
    }
    async execute({ id, name, description }) {
        const breed = await this.breedRepository.findOne(id);
        if (!breed) {
            throw new Error('Breed does not exists!');
        }
        breed.name = name ? name : breed.name;
        breed.description = description ? description : breed.description;
        return this.breedRepository.save(breed);
    }
}
exports.UpdateBreedService = UpdateBreedService;
