"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const BreedRepository_1 = require("../../repositories/BreedRepository");
const UpdateBreedService_1 = require("../../services/BreedServices/UpdateBreedService");
const update = async (request, response) => {
    try {
        const breedRepository = (0, typeorm_1.getCustomRepository)(BreedRepository_1.BreedRepositoy);
        const { id } = request.params;
        const { name, description } = request.body;
        const service = new UpdateBreedService_1.UpdateBreedService(breedRepository);
        const result = await service.execute({ id: +id, name, description });
        return response.status(200).json(result);
    }
    catch (error) {
        return response.status(400).json({
            type: error.name,
            message: error.message,
        });
    }
};
exports.default = update;
