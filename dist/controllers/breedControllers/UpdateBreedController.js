"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateBreedController = void 0;
const BreedRepository_1 = require("../../repositories/BreedRepository");
const UpdateBreedService_1 = require("../../services/breedServices/UpdateBreedService");
const UpdateBreedController = async (request, response) => {
    const breedRepository = new BreedRepository_1.BreedRepositoy();
    const { id } = request.params;
    const { name, description } = request.body;
    const service = new UpdateBreedService_1.UpdateBreedService(breedRepository);
    const result = await service.execute({ id: +id, name, description });
    if (result instanceof Error) {
        return response.status(400).json(result.message);
    }
    return response.status(200).json(result);
};
exports.UpdateBreedController = UpdateBreedController;
