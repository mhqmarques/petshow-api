"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeletePetService = void 0;
class DeletePetService {
    constructor(petRepository) {
        this.petRepository = petRepository;
    }
    async execute(id) {
        if (!(await this.petRepository.ormRepository.findOne(id))) {
            return new Error('Pet does not exists!');
        }
        ;
        const result = await this.petRepository.ormRepository.delete(id);
        return !!result;
    }
}
exports.DeletePetService = DeletePetService;
