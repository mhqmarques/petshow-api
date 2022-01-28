"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteUserController = void 0;
const UserRepository_1 = require("../../repositories/UserRepository");
const DeleteUserService_1 = require("../../services/userServices/DeleteUserService");
const DeleteUserController = async (request, response) => {
    const userRepository = new UserRepository_1.UserRepository();
    const { id } = request.params;
    const service = new DeleteUserService_1.DeleteUserService(userRepository);
    const result = await service.execute(+id);
    if (result instanceof Error) {
        return response.status(400).json(result.message);
    }
    ;
    return response.status(202).json(result);
};
exports.DeleteUserController = DeleteUserController;
