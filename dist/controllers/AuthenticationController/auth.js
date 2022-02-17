"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const UserRepository_1 = require("../../repositories/UserRepository");
const GetOneUserService_1 = require("../../services/UserServices/GetOneUserService");
const typeorm_1 = require("typeorm");
const auth = async (request, response) => {
    try {
        const userRepository = (0, typeorm_1.getCustomRepository)(UserRepository_1.UserRepository);
        const { email, password } = request.body;
        const service = new GetOneUserService_1.GetOneUserService(userRepository);
        const result = await service.execute(email);
        const isValidPassword = await bcryptjs_1.default.compare(password, result.password);
        if (!isValidPassword) {
            return response.status(401).json({
                type: 'Error',
                message: 'Password is not valid',
            });
        }
        const token = jsonwebtoken_1.default.sign({ id: result.id }, process.env.SECRET, {
            expiresIn: '1d',
        });
        return response.status(200).json({
            user: {
                id: result.id,
                name: result.name,
                email: result.email,
            },
            token,
        });
    }
    catch (error) {
        response.status(401).json({
            type: error.name,
            message: error.message,
        });
    }
};
exports.default = auth;
