"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const UserRepository_1 = require("../../repositories/UserRepository");
const GetAllUsersService_1 = require("../../services/UserServices/GetAllUsersService");
const list = async (request, response) => {
    try {
        const userRepository = (0, typeorm_1.getCustomRepository)(UserRepository_1.UserRepository);
        const service = new GetAllUsersService_1.GetAllUsersService(userRepository);
        const users = await service.execute();
        return response.status(200).json(users);
    }
    catch (error) {
        return response.status(400).json({
            type: error.name,
            message: error.message,
        });
    }
};
exports.default = list;
