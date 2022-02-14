"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const UserRepository_1 = require("../../repositories/UserRepository");
const DeleteUserService_1 = require("../../services/userServices/DeleteUserService");
const destroy = async (request, response) => {
    try {
        const userRepository = (0, typeorm_1.getCustomRepository)(UserRepository_1.UserRepository);
        const { id } = request.params;
        const service = new DeleteUserService_1.DeleteUserService(userRepository);
        const result = await service.execute(+id);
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
