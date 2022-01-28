"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePetController = void 0;
const PetRepository_1 = require("../../repositories/PetRepository");
const UpdatePetService_1 = require("../../services/petServices/UpdatePetService");
const UpdatePetController = async (request, response) => {
    const petRepository = new PetRepository_1.PetRepository();
    const { id } = request.params;
    const { name, genre, description, user_id, breed_id } = request.body;
    const service = new UpdatePetService_1.UpdatePetService(petRepository);
    const result = await service.execute({
        id: +id,
        name,
        genre,
        description,
        user_id,
        breed_id
    });
    if (result instanceof Error) {
        return response.status(400).json(result.message);
    }
    ;
    return response.status(200).json(result);
};
exports.UpdatePetController = UpdatePetController;
