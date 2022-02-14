"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const BreedRepository_1 = require("../../repositories/BreedRepository");
const CreateBreedService_1 = require("../../services/breedServices/CreateBreedService");
const store = async (request, response) => {
    try {
        const breedRepository = (0, typeorm_1.getCustomRepository)(BreedRepository_1.BreedRepositoy);
        const { name, description } = request.body;
        const service = new CreateBreedService_1.CreateBreedService(breedRepository);
        const result = await service.execute({ name, description });
        return response.status(201).json(result);
    }
    catch (error) {
        return response.status(400).json({
            type: error.name,
            message: error.message,
        });
    }
};
exports.default = store;
