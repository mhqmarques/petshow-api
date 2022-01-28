"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BreedRepositoy = void 0;
const typeorm_1 = require("typeorm");
const Breed_1 = require("../entities/Breed");
class BreedRepositoy {
    constructor() {
        this.ormRepository = (0, typeorm_1.getRepository)(Breed_1.Breed);
    }
    async create(breedData) {
        const breed = this.ormRepository.create(breedData);
        await this.ormRepository.save(breed);
        return breed;
    }
}
exports.BreedRepositoy = BreedRepositoy;
