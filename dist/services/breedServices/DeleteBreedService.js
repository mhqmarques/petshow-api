"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteBreedService = void 0;
class DeleteBreedService {
    constructor(breedRepository) {
        this.breedRepository = breedRepository;
    }
    async execute(id) {
        if (!(await this.breedRepository.ormRepository.findOne(id))) {
            return new Error("Breed does not exists!");
        }
        const result = await this.breedRepository.ormRepository.delete(id);
        return !!result;
    }
}
exports.DeleteBreedService = DeleteBreedService;
