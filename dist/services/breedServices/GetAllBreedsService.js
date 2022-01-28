"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetallBreedsService = void 0;
class GetallBreedsService {
    constructor(breedRepository) {
        this.breedRepository = breedRepository;
    }
    async execute() {
        const breeds = await this.breedRepository.ormRepository.find();
        return breeds;
    }
}
exports.GetallBreedsService = GetallBreedsService;
