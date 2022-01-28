"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateUserController = void 0;
const UserRepository_1 = require("../../repositories/UserRepository");
const UpdateUserService_1 = require("../../services/userServices/UpdateUserService");
const UpdateUserController = async (request, response) => {
    const userRepository = new UserRepository_1.UserRepository();
    const { id } = request.params;
    const { name, password } = request.body;
    const service = new UpdateUserService_1.UpdateUserService(userRepository);
    const result = await service.execute({ id: +id, name, password });
    if (result instanceof Error) {
        return response.status(400).json(result.message);
    }
    ;
    return response.status(200).json(result);
};
exports.UpdateUserController = UpdateUserController;
