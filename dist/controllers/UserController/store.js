"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const UserRepository_1 = require("../../repositories/UserRepository");
const CreateUserService_1 = require("../../services/userServices/CreateUserService");
const store = async (request, response) => {
    try {
        const userRepository = (0, typeorm_1.getCustomRepository)(UserRepository_1.UserRepository);
        const { name, email, password } = request.body;
        const service = new CreateUserService_1.CreateUserService(userRepository);
        const result = await service.execute({ name, email, password });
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
