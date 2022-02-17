"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const PetRepository_1 = require("../../repositories/PetRepository");
const UpdatePetService_1 = require("../../services/PetServices/UpdatePetService");
const update = async (request, response) => {
    try {
        const petRepository = (0, typeorm_1.getCustomRepository)(PetRepository_1.PetRepository);
        const { id } = request.params;
        const { name, genre, description, user_id, breed_id } = request.body;
        const service = new UpdatePetService_1.UpdatePetService(petRepository);
        const result = await service.execute({
            id: +id,
            name,
            genre,
            description,
            user_id,
            breed_id,
        });
        return response.status(200).json(result);
    }
    catch (error) {
        return response.status(400).json({
            type: error.name,
            message: error.message,
        });
    }
};
exports.default = update;
