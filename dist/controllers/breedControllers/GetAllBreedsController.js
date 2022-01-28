"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAllBreedsController = void 0;
const BreedRepository_1 = require("../../repositories/BreedRepository");
const GetAllBreedsService_1 = require("../../services/breedServices/GetAllBreedsService");
const GetAllBreedsController = async (request, response) => {
    const breedRepository = new BreedRepository_1.BreedRepositoy();
    const service = new GetAllBreedsService_1.GetallBreedsService(breedRepository);
    const breeds = await service.execute();
    return response.status(200).json(breeds);
};
exports.GetAllBreedsController = GetAllBreedsController;
