"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const BreedRepository_1 = require("../../repositories/BreedRepository");
const GetAllBreedsService_1 = require("../../services/BreedServices/GetAllBreedsService");
const list = async (request, response) => {
    try {
        const breedRepository = (0, typeorm_1.getCustomRepository)(BreedRepository_1.BreedRepositoy);
        const service = new GetAllBreedsService_1.GetallBreedsService(breedRepository);
        const breeds = await service.execute();
        return response.status(200).json(breeds);
    }
    catch (error) {
        return response.status(400).json({
            type: error.name,
            message: error.message,
        });
    }
};
exports.default = list;
