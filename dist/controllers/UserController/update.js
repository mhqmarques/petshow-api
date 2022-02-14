"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const UserRepository_1 = require("../../repositories/UserRepository");
const UpdateUserService_1 = require("../../services/userServices/UpdateUserService");
const update = async (request, response) => {
    try {
        const userRepository = (0, typeorm_1.getCustomRepository)(UserRepository_1.UserRepository);
        const { id } = request.params;
        const { name, password } = request.body;
        const service = new UpdateUserService_1.UpdateUserService(userRepository);
        const result = await service.execute({ id: +id, name, password });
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
