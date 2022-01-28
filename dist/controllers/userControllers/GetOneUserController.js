"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetOneUserController = void 0;
const UserRepository_1 = require("../../repositories/UserRepository");
const GetOneUserService_1 = require("../../services/userServices/GetOneUserService");
const GetOneUserController = async (request, response) => {
    const userRepository = new UserRepository_1.UserRepository();
    const { email } = request.params;
    const service = new GetOneUserService_1.GetOneUserService(userRepository);
    const result = await service.execute(email);
    if (result instanceof Error) {
        return response.status(400).json(result.message);
    }
    ;
    return response.status(200).json(result);
};
exports.GetOneUserController = GetOneUserController;
