"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const PetRepository_1 = require("../../repositories/PetRepository");
const DeletePetService_1 = require("../../services/petServices/DeletePetService");
const destroy = async (request, response) => {
    try {
        const petRepository = (0, typeorm_1.getCustomRepository)(PetRepository_1.PetRepository);
        const { id } = request.params;
        const service = new DeletePetService_1.DeletePetService(petRepository);
        const result = await service.execute(+id);
        return response.status(202).json(result);
    }
    catch (error) {
        return response.status(400).json({
            type: error.name,
            message: error.message,
        });
    }
};
exports.default = destroy;
