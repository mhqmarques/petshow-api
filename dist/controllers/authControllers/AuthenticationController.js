"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthenticationController = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const UserRepository_1 = require("../../repositories/UserRepository");
const GetOneUserService_1 = require("../../services/userServices/GetOneUserService");
const AuthenticationController = async (request, response) => {
    const userRepository = new UserRepository_1.UserRepository();
    const { email, password } = request.body;
    const service = new GetOneUserService_1.GetOneUserService(userRepository);
    const result = await service.execute(email);
    if (result instanceof Error) {
        return response.status(401).json(result.message);
    }
    const isValidPassword = await bcryptjs_1.default.compare(password, result.password);
    if (!isValidPassword) {
        return response.status(401).send('Password is not valid');
    }
    const token = jsonwebtoken_1.default.sign({ id: result.id }, process.env.SECRET, { expiresIn: '1d' });
    return response.status(200).json({
        user: {
            id: result.id,
            name: result.name,
            email: result.email
        },
        token
    });
};
exports.AuthenticationController = AuthenticationController;
