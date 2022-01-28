"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAllUsersController = void 0;
const UserRepository_1 = require("../../repositories/UserRepository");
const GetAllUsersService_1 = require("../../services/userServices/GetAllUsersService");
const GetAllUsersController = async (request, response) => {
    const userRepository = new UserRepository_1.UserRepository();
    const service = new GetAllUsersService_1.GetAllUsersService(userRepository);
    const users = await service.execute();
    return response.status(200).json(users);
};
exports.GetAllUsersController = GetAllUsersController;
