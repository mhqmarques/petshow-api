"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const BreedRepository_1 = require("../../repositories/BreedRepository");
const DeleteBreedService_1 = require("../../services/BreedServices/DeleteBreedService");
const destroy = async (request, response) => {
    try {
        const breedRepository = (0, typeorm_1.getCustomRepository)(BreedRepository_1.BreedRepositoy);
        const { id } = request.params;
        const service = new DeleteBreedService_1.DeleteBreedService(breedRepository);
        const result = service.execute(+id);
        return response.status(202).json(result);
    }
    catch (error) {
        return response.status(400).json({
            type: error.name,
            message: error.message,
        });
    }
};
exports.default = destroy;
