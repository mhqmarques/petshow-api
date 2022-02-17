"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const UserRepository_1 = require("../../repositories/UserRepository");
const GetOneUserService_1 = require("../../services/UserServices/GetOneUserService");
const show = async (request, response) => {
    try {
        const userRepository = (0, typeorm_1.getCustomRepository)(UserRepository_1.UserRepository);
        const { email } = request.params;
        const service = new GetOneUserService_1.GetOneUserService(userRepository);
        const result = await service.execute(email);
        return response.status(200).json(result);
    }
    catch (error) {
        return response.status(400).json({
            type: error.name,
            message: error.message,
        });
    }
};
exports.default = show;
