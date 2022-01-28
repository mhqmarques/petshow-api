"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateUserController = void 0;
const UserRepository_1 = require("../../repositories/UserRepository");
const CreateUserService_1 = require("../../services/userServices/CreateUserService");
const CreateUserController = async (request, response) => {
    const userRepository = new UserRepository_1.UserRepository();
    const { name, email, password } = request.body;
    const service = new CreateUserService_1.CreateUserService(userRepository);
    const result = await service.execute({ name, email, password });
    if (result instanceof Error) {
        return response.status(400).json(result.message);
    }
    ;
    return response.status(201).json(result);
};
exports.CreateUserController = CreateUserController;
