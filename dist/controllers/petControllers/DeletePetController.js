"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeletePetController = void 0;
const PetRepository_1 = require("../../repositories/PetRepository");
const DeletePetService_1 = require("../../services/petServices/DeletePetService");
const DeletePetController = async (request, response) => {
    const petRepository = new PetRepository_1.PetRepository();
    const { id } = request.params;
    const service = new DeletePetService_1.DeletePetService(petRepository);
    const result = await service.execute(+id);
    if (result instanceof Error) {
        return response.status(400).json(result.message);
    }
    return response.status(202).json(result);
};
exports.DeletePetController = DeletePetController;
