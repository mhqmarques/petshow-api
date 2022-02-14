"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const PetRepository_1 = require("../../repositories/PetRepository");
const GetPetByNameService_1 = require("../../services/petServices/GetPetByNameService");
const show = async (request, response) => {
    try {
        const petRepository = (0, typeorm_1.getCustomRepository)(PetRepository_1.PetRepository);
        const { name } = request.params;
        const service = new GetPetByNameService_1.GetPetByNameService(petRepository);
        const pets = await service.execute(name);
        return response.status(200).json(pets);
    }
    catch (error) {
        return response.status(400).json({
            type: error.name,
            message: error.message,
        });
    }
};
exports.default = show;
