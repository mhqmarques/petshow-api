"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateBreedController = void 0;
const BreedRepository_1 = require("../../repositories/BreedRepository");
const CreateBreedService_1 = require("../../services/breedServices/CreateBreedService");
const CreateBreedController = async (request, response) => {
    const breedRepository = new BreedRepository_1.BreedRepositoy();
    const { name, description } = request.body;
    const service = new CreateBreedService_1.CreateBreedService(breedRepository);
    const result = await service.execute({ name, description });
    if (result instanceof Error) {
        return response.status(400).json(result.message);
    }
    return response.status(201).json(result);
};
exports.CreateBreedController = CreateBreedController;
