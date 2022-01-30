"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteBreedService = void 0;
class DeleteBreedService {
    constructor(breedRepository) {
        this.breedRepository = breedRepository;
    }
    async execute(id) {
        if (!(await this.breedRepository.findOne(id))) {
            throw new Error('Breed does not exists!');
        }
        return this.breedRepository.delete(id);
    }
}
exports.DeleteBreedService = DeleteBreedService;
