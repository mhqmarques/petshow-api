"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const BreedRepository_1 = require("../../repositories/BreedRepository");
const PetRepository_1 = require("../../repositories/PetRepository");
const UserRepository_1 = require("../../repositories/UserRepository");
const CreatePetService_1 = require("../../services/petServices/CreatePetService");
const store = async (request, response) => {
    try {
        const petRepository = (0, typeorm_1.getCustomRepository)(PetRepository_1.PetRepository);
        const breedRepository = (0, typeorm_1.getCustomRepository)(BreedRepository_1.BreedRepositoy);
        const userRepository = (0, typeorm_1.getCustomRepository)(UserRepository_1.UserRepository);
        const { name, genre, description, breed_id, user_id } = request.body;
        const service = new CreatePetService_1.CreatePetService(petRepository, breedRepository, userRepository);
        const result = await service.execute({
            name,
            genre,
            description,
            breed_id,
            user_id,
        });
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
