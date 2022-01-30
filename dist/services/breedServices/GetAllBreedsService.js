"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetallBreedsService = void 0;
class GetallBreedsService {
    constructor(breedRepository) {
        this.breedRepository = breedRepository;
    }
    async execute() {
        return this.breedRepository.find();
    }
}
exports.GetallBreedsService = GetallBreedsService;
