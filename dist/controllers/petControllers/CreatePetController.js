"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatePetController = void 0;
const BreedRepository_1 = require("../../repositories/BreedRepository");
const PetRepository_1 = require("../../repositories/PetRepository");
const UserRepository_1 = require("../../repositories/UserRepository");
const CreatePetService_1 = require("../../services/petServices/CreatePetService");
const CreatePetController = async (request, response) => {
    const petRepository = new PetRepository_1.PetRepository();
    const breedRepository = new BreedRepository_1.BreedRepositoy();
    const userRepository = new UserRepository_1.UserRepository();
    const { name, genre, description, breed_id, user_id } = request.body;
    const service = new CreatePetService_1.CreatePetService(petRepository, breedRepository, userRepository);
    const result = await service.execute({ name, genre, description, breed_id, user_id });
    if (result instanceof Error) {
        return response.status(400).json(result.message);
    }
    ;
    return response.status(201).json(result);
};
exports.CreatePetController = CreatePetController;
