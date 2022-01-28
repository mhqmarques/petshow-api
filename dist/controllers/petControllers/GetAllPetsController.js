"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAllPetsController = void 0;
const PetRepository_1 = require("../../repositories/PetRepository");
const GetAllPetsService_1 = require("../../services/petServices/GetAllPetsService");
const GetAllPetsController = async (request, response) => {
    const petRepository = new PetRepository_1.PetRepository();
    const service = new GetAllPetsService_1.GetAllPetsService(petRepository);
    const pets = await service.execute();
    return response.status(200).json(pets);
};
exports.GetAllPetsController = GetAllPetsController;
