"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeletePetService = void 0;
class DeletePetService {
    constructor(petRepository) {
        this.petRepository = petRepository;
    }
    async execute(id) {
        if (!(await this.petRepository.findOne(id))) {
            throw new Error('Pet does not exists!');
        }
        return await this.petRepository.delete(id);
    }
}
exports.DeletePetService = DeletePetService;
