"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteBreedController = void 0;
const BreedRepository_1 = require("../../repositories/BreedRepository");
const DeleteBreedService_1 = require("../../services/breedServices/DeleteBreedService");
const DeleteBreedController = async (request, response) => {
    const breedRepository = new BreedRepository_1.BreedRepositoy();
    const { id } = request.params;
    const service = new DeleteBreedService_1.DeleteBreedService(breedRepository);
    const result = service.execute(+id);
    if (result instanceof Error) {
        return response.status(400).json(result.message);
    }
    return response.status(202).json(result);
};
exports.DeleteBreedController = DeleteBreedController;
