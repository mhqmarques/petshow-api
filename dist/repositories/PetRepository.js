"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PetRepository = void 0;
const typeorm_1 = require("typeorm");
const Pet_1 = require("../entities/Pet");
class PetRepository {
    constructor() {
        this.ormRepository = (0, typeorm_1.getRepository)(Pet_1.Pet);
    }
    async create(petData) {
        const pet = this.ormRepository.create(petData);
        await this.ormRepository.save(pet);
        return pet;
    }
}
exports.PetRepository = PetRepository;
