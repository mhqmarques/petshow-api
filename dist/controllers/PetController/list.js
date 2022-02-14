"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const PetRepository_1 = require("../../repositories/PetRepository");
const GetAllPetsService_1 = require("../../services/petServices/GetAllPetsService");
const list = async (request, response) => {
    try {
        const petRepository = (0, typeorm_1.getCustomRepository)(PetRepository_1.PetRepository);
        const service = new GetAllPetsService_1.GetAllPetsService(petRepository);
        const pets = await service.execute();
        return response.status(200).json(pets);
    }
    catch (error) {
        return response.status(400).json({
            type: error.name,
            message: error.message,
        });
    }
};
exports.default = list;
