"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetPetByNameController = void 0;
const PetRepository_1 = require("../../repositories/PetRepository");
const GetPetByNameService_1 = require("../../services/petServices/GetPetByNameService");
const GetPetByNameController = async (request, response) => {
    const petRepository = new PetRepository_1.PetRepository();
    const { name } = request.params;
    const service = new GetPetByNameService_1.GetPetByNameService(petRepository);
    const pets = await service.execute(name);
    if (pets.length === 0) {
        return response.sendStatus(204);
    }
    return response.status(200).json(pets);
};
exports.GetPetByNameController = GetPetByNameController;
